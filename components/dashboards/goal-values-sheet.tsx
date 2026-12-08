"use client";
// Versão: 1.0 | Data: 08/12/2026
// Grade de cadastro de METAS mês a mês (aberta pela seção Comparação do
// construtor, base "Meta"). Três abas — Total, Por operação, Por responsável —
// cada uma com 12 colunas de mês + total do ano. Prático de propósito:
// colar um bloco do Excel/Sheets espalha pelas células (linhas × meses),
// "Repetir" copia o 1º valor da linha para os 12 meses, e só as células
// ALTERADAS vão ao servidor. Célula vazia EXCLUI a meta (ausência ≠ zero).
// Escrita SÓ por `saveGoalGrid` (app/(app)/dashboards/goal-grid-actions.ts →
// lib/metas/upsert.ts); os valores são as MESMAS linhas de Configurações →
// Metas. O pai monta o componente só quando aberto (`key` = métrica).
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Copy, Eraser, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { coerceNumber } from "@/lib/import/csv";
import { INDICATOR_ROLLUP_LABELS, rollupMonths } from "@/lib/indicators/model";
import { notifyActionError } from "@/lib/feedback/notify";
import { emitDataChanged } from "@/lib/tasks/events";
import {
  loadGoalGrid,
  saveGoalGrid,
  type GoalGridChange,
  type GoalGridData,
  type GoalGridScope,
} from "@/app/(app)/dashboards/goal-grid-actions";

const MONTHS = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

const TABS: { key: GoalGridScope; label: string }[] = [
  { key: "global", label: "Total" },
  { key: "operation", label: "Por operação" },
  { key: "responsible", label: "Por responsável" },
];

const cellKey = (scope: GoalGridScope, entityId: string | null, month: number) =>
  `${scope}|${entityId ?? ""}|${month}`;

function fmtInput(n: number): string {
  return n.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
}

/** "" ⇒ null (limpa); texto inválido ⇒ NaN. */
function parseCell(raw: string): number | null {
  const s = raw.trim();
  if (s === "") return null;
  const n = coerceNumber(s);
  return n == null ? Number.NaN : n;
}

export function GoalValuesSheet({
  onOpenChange,
  metricKey,
  metricLabel,
  money,
}: {
  onOpenChange: (v: boolean) => void;
  metricKey: string;
  metricLabel: string;
  money?: boolean;
}) {
  const router = useRouter();
  const [initialYear] = useState(() => new Date().getFullYear());
  const [year, setYear] = useState(initialYear);
  const [tab, setTab] = useState<GoalGridScope>("global");
  const [data, setData] = useState<GoalGridData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [search, setSearch] = useState("");

  const original = useMemo(() => {
    const m = new Map<string, number>();
    for (const c of data?.cells ?? [])
      m.set(cellKey(c.scope, c.entityId, c.month), c.target);
    return m;
  }, [data]);

  const fetchGrid = useCallback(
    (y: number) =>
      loadGoalGrid(metricKey, y)
        .then((res) => {
          setData(res);
          setDrafts({});
          if (!res.ok)
            notifyActionError("Não foi possível carregar as metas", res.message);
        })
        .catch(() =>
          notifyActionError("Não foi possível carregar as metas", "Falha de conexão.")
        )
        .finally(() => setLoading(false)),
    [metricKey]
  );
  // Recarga por EVENTO (troca de ano, pós-salvar).
  const reload = (y: number) => {
    setLoading(true);
    void fetchGrid(y);
  };
  // Carga inicial: o componente só é montado aberto (o pai o monta sob
  // demanda, com key pela métrica) — setState só nas callbacks assíncronas.
  useEffect(() => {
    void fetchGrid(initialYear);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const valueText = (k: string): string => {
    if (k in drafts) return drafts[k]!;
    const o = original.get(k);
    return o == null ? "" : fmtInput(o);
  };
  const numberAt = (k: string): number | null => {
    if (k in drafts) {
      const n = parseCell(drafts[k]!);
      return n == null || Number.isNaN(n) ? null : n;
    }
    return original.get(k) ?? null;
  };

  const dirty = useMemo(() => {
    const out: GoalGridChange[] = [];
    let invalid = 0;
    for (const [k, raw] of Object.entries(drafts)) {
      const n = parseCell(raw);
      if (n != null && Number.isNaN(n)) {
        invalid += 1;
        continue;
      }
      const prev = original.get(k) ?? null;
      if (n === prev) continue;
      const [scope, entityId, month] = k.split("|");
      out.push({
        scope: scope as GoalGridScope,
        entityId: entityId || null,
        month: Number(month),
        target: n,
      });
    }
    return { changes: out, invalid };
  }, [drafts, original]);

  const canEdit = data?.canEdit === true;

  const rows = useMemo(() => {
    if (tab === "global") return [{ id: null as string | null, label: "Total da empresa" }];
    const list = tab === "operation" ? data?.operations : data?.responsibles;
    const q = search.trim().toLowerCase();
    return (list ?? [])
      .filter((r) => !q || r.label.toLowerCase().includes(q))
      .map((r) => ({ id: r.id as string | null, label: r.label }));
  }, [tab, data, search]);

  const setCell = (k: string, raw: string) =>
    setDrafts((d) => ({ ...d, [k]: raw }));

  // Colar um bloco (Excel/Sheets: \t entre colunas, \n entre linhas) a partir
  // da célula focada — espalha por meses (→) e pelas linhas visíveis (↓).
  const onPaste = (
    e: React.ClipboardEvent<HTMLInputElement>,
    rowIdx: number,
    month: number
  ) => {
    const text = e.clipboardData.getData("text");
    if (!/[\t\n]/.test(text.trim())) return;
    e.preventDefault();
    const lines = text.replace(/\r/g, "").replace(/\n+$/, "").split("\n");
    setDrafts((d) => {
      const next = { ...d };
      lines.forEach((line, li) => {
        const row = rows[rowIdx + li];
        if (!row) return;
        line.split("\t").forEach((val, ci) => {
          const m = month + ci;
          if (m > 12) return;
          next[cellKey(tab, row.id, m)] = val.trim();
        });
      });
      return next;
    });
  };

  const repeatRow = (id: string | null) => {
    let first = "";
    for (let m = 1; m <= 12; m++) {
      const t = valueText(cellKey(tab, id, m)).trim();
      if (t) {
        first = t;
        break;
      }
    }
    if (!first) return;
    setDrafts((d) => {
      const next = { ...d };
      for (let m = 1; m <= 12; m++) next[cellKey(tab, id, m)] = first;
      return next;
    });
  };
  const clearRow = (id: string | null) =>
    setDrafts((d) => {
      const next = { ...d };
      for (let m = 1; m <= 12; m++) next[cellKey(tab, id, m)] = "";
      return next;
    });

  // Unidade/regra do INDICADOR da chave (a mesma da Tabela Livre e da Tree).
  const isMoney = data?.unit ? data.unit === "moeda" : money;
  const rollup = data?.rollup ?? "soma";
  const fmtTotal = (n: number | null) =>
    n == null
      ? "—"
      : n.toLocaleString("pt-BR", {
          maximumFractionDigits: 2,
          ...(isMoney ? { style: "currency", currency: "BRL" } : {}),
        });

  // "Ano" pela regra do indicador (soma, último mês, média; premissa não
  // totaliza) — `rollupMonths`, a mesma da Tabela Livre/Tree.
  const rowTotal = (id: string | null): number | null =>
    rollupMonths(
      Array.from({ length: 12 }, (_, i) => numberAt(cellKey(tab, id, i + 1))),
      rollup
    );
  const monthSum = (m: number): number | null => {
    let sum = 0;
    let any = false;
    for (const r of rows) {
      const n = numberAt(cellKey(tab, r.id, m));
      if (n != null) {
        sum += n;
        any = true;
      }
    }
    return any ? sum : null;
  };
  // Conferência por nível: quanto cada aba soma no mês (ajuda a ver se as
  // operações/responsáveis fecham o total).
  const levelHasValues = (scope: GoalGridScope) =>
    (data?.cells ?? []).some((c) => c.scope === scope) ||
    Object.keys(drafts).some((k) => k.startsWith(`${scope}|`) && drafts[k]!.trim());

  const save = async () => {
    if (dirty.invalid > 0 || dirty.changes.length === 0) return;
    setSaving(true);
    try {
      const res = await saveGoalGrid(metricKey, year, dirty.changes);
      if (!res.ok) {
        notifyActionError(
          res.saved > 0
            ? `${res.saved} meta(s) salva(s); ${res.failed} falharam`
            : "Não foi possível salvar as metas",
          res.message
        );
      } else {
        toast.success(`${res.saved} meta(s) salva(s).`);
      }
      reload(year);
      // Gráficos, Tabelas Livres e Trees abertas re-buscam as metas.
      if (res.saved > 0) emitDataChanged({ kind: "goal" });
      router.refresh();
    } catch {
      notifyActionError("Não foi possível salvar as metas", "Falha de conexão.");
    } finally {
      setSaving(false);
    }
  };

  const hasDirty = dirty.changes.length > 0 || dirty.invalid > 0;

  return (
    <Sheet open onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="max-h-[88vh] gap-3 p-4">
        <SheetHeader className="p-0">
          <SheetTitle>Metas — {metricLabel}</SheetTitle>
          <SheetDescription>
            Valores mês a mês. Deixe o Total vazio para que ele seja a soma das
            operações (ou dos responsáveis). Cole um bloco do Excel/Sheets
            direto nas células.
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Ano anterior"
              disabled={hasDirty || loading}
              title={hasDirty ? "Salve ou descarte as alterações antes" : undefined}
              onClick={() => {
                setYear(year - 1);
                reload(year - 1);
              }}
            >
              <ChevronLeft className="size-4" />
            </Button>
            <span className="w-12 text-center text-sm font-semibold tabular-nums">
              {year}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Próximo ano"
              disabled={hasDirty || loading}
              title={hasDirty ? "Salve ou descarte as alterações antes" : undefined}
              onClick={() => {
                setYear(year + 1);
                reload(year + 1);
              }}
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
          <div className="bg-muted flex rounded-md p-0.5" role="tablist">
            {TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={tab === t.key}
                onClick={() => {
                  setTab(t.key);
                  setSearch("");
                }}
                className={cn(
                  "rounded px-3 py-1 text-sm",
                  tab === t.key
                    ? "bg-background font-medium shadow-sm"
                    : "text-muted-foreground"
                )}
              >
                {t.label}
                {levelHasValues(t.key) ? (
                  <span className="bg-primary ml-1.5 inline-block size-1.5 rounded-full align-middle" />
                ) : null}
              </button>
            ))}
          </div>
          {tab !== "global" ? (
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar…"
              className="h-8 w-48"
            />
          ) : null}
          {loading ? (
            <Loader2 className="text-muted-foreground size-4 animate-spin" />
          ) : null}
        </div>

        {data && !canEdit ? (
          <p className="text-muted-foreground text-xs">
            Somente leitura — apenas administradores cadastram metas.
          </p>
        ) : null}

        <div className="overflow-auto rounded-md border">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-muted/60 sticky top-0 z-10">
              <tr>
                <th className="bg-muted/60 sticky left-0 min-w-44 px-2 py-1.5 text-left font-medium">
                  {tab === "global"
                    ? ""
                    : tab === "operation"
                      ? "Operação"
                      : "Responsável"}
                </th>
                {MONTHS.map((m) => (
                  <th key={m} className="px-1 py-1.5 text-center font-medium">
                    {m}
                  </th>
                ))}
                <th
                  className="px-2 py-1.5 text-right font-medium"
                  title={INDICATOR_ROLLUP_LABELS[rollup]}
                >
                  Ano
                </th>
                {canEdit ? <th className="w-16" /> : null}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 && !loading ? (
                <tr>
                  <td colSpan={15} className="text-muted-foreground px-2 py-4 text-center">
                    {tab === "operation"
                      ? "Nenhuma operação ativa."
                      : "Nenhum responsável ativo."}
                  </td>
                </tr>
              ) : null}
              {rows.map((r, ri) => (
                <tr key={r.id ?? "__total__"} className="border-t">
                  <td className="bg-background sticky left-0 truncate px-2 py-1">
                    {r.label}
                  </td>
                  {MONTHS.map((_, mi) => {
                    const k = cellKey(tab, r.id, mi + 1);
                    const text = valueText(k);
                    const parsed = parseCell(text);
                    const bad = parsed != null && Number.isNaN(parsed);
                    const changed =
                      k in drafts &&
                      (bad || parsed !== (original.get(k) ?? null));
                    return (
                      <td key={mi} className="px-0.5 py-0.5">
                        <Input
                          value={text}
                          readOnly={!canEdit}
                          inputMode="decimal"
                          aria-label={`${r.label} — ${MONTHS[mi]}/${year}`}
                          onChange={(e) => setCell(k, e.target.value)}
                          onPaste={(e) => canEdit && onPaste(e, ri, mi + 1)}
                          className={cn(
                            "h-8 min-w-20 px-1.5 text-right tabular-nums",
                            changed && "border-primary bg-primary/5",
                            bad && "border-destructive bg-destructive/5"
                          )}
                        />
                      </td>
                    );
                  })}
                  <td className="px-2 py-1 text-right whitespace-nowrap tabular-nums">
                    {fmtTotal(rowTotal(r.id))}
                  </td>
                  {canEdit ? (
                    <td className="px-1 py-1 whitespace-nowrap">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-7"
                        title="Repetir o 1º valor em todos os meses"
                        aria-label={`Repetir valor em todos os meses — ${r.label}`}
                        onClick={() => repeatRow(r.id)}
                      >
                        <Copy className="size-3.5" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-7"
                        title="Limpar a linha"
                        aria-label={`Limpar a linha — ${r.label}`}
                        onClick={() => clearRow(r.id)}
                      >
                        <Eraser className="size-3.5" />
                      </Button>
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
            {tab !== "global" && rows.length > 1 ? (
              <tfoot>
                <tr className="bg-muted/40 border-t font-medium">
                  <td className="bg-muted/40 sticky left-0 px-2 py-1.5">Soma</td>
                  {MONTHS.map((_, mi) => (
                    <td key={mi} className="px-1.5 py-1.5 text-right text-xs tabular-nums">
                      {fmtTotal(monthSum(mi + 1))}
                    </td>
                  ))}
                  <td className="px-2 py-1.5 text-right tabular-nums">
                    {fmtTotal(
                      rows.reduce<number | null>((acc, r) => {
                        const t = rowTotal(r.id);
                        return t == null ? acc : (acc ?? 0) + t;
                      }, null)
                    )}
                  </td>
                  {canEdit ? <td /> : null}
                </tr>
              </tfoot>
            ) : null}
          </table>
        </div>

        {canEdit ? (
          <div className="flex items-center justify-end gap-2">
            {dirty.invalid > 0 ? (
              <span className="text-destructive mr-auto text-xs">
                {dirty.invalid} célula(s) com número inválido.
              </span>
            ) : dirty.changes.length > 0 ? (
              <span className="text-muted-foreground mr-auto text-xs">
                {dirty.changes.length} alteração(ões) não salva(s).
              </span>
            ) : null}
            <Button
              type="button"
              variant="ghost"
              disabled={!hasDirty || saving}
              onClick={() => setDrafts({})}
            >
              Descartar
            </Button>
            <Button
              type="button"
              disabled={dirty.changes.length === 0 || dirty.invalid > 0 || saving}
              onClick={save}
            >
              {saving ? <Loader2 className="size-4 animate-spin" /> : null}
              Salvar metas
            </Button>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
