// Versão: 2.0 | Data: 22/12/2026
// v2.0 (22/12/2026): vira a tela "REGISTROS QUE CONTAM" — além de conferir, é
// aqui que se diz se um registro conta neste mês, não conta ou CONTA EM OUTRO
// MÊS. O caminho tem de se explicar sozinho:
//  - a abertura diz o que conta por padrão (e, no plano que apura o mês
//    anterior, que a remuneração de dezembro paga os registros de novembro);
//  - "Conta em" substitui a caixa de marcar, com as três saídas à vista
//    (record-route-menu);
//  - dá para trocar de indicador e de mês sem fechar, e "Trazer registro de
//    outro mês" abre o mês anterior já oferecendo o mês em que se estava;
//  - em plano com mais de um indicador, aplicar PERGUNTA se a escolha vale para
//    todos ou só para este: as duas respostas existem na prática e mudam o que
//    a pessoa recebe, então nenhuma é assumida;
//  - depois de aplicar, diz mês a mês o que foi recalculado, o que falta
//    recalcular e o que precisa ser publicado de novo.
// A escolha segue sendo RASCUNHO até "Aplicar e recalcular", e viaja como delta
// (só o que mudou): o que está fora da janela listada não corre risco.
// Versão: 1.2 | Data: 27/11/2026
// v1.2: DESMARCAR registros do cálculo.
// Versão: 1.1 | Data: 16/08/2026
// v1.1: um bloco por OPERANDO da fórmula (o cálculo consulta assim — ver
// lib/comp/detail.ts): cada bloco tem sua tabela, sua paginação e seu
// subtotal. O confronto com o realizado só aparece quando existe um número
// único a comparar (fórmula de um operando puro).
// Casca de UI sobre a action loadCompFactorDetail, que roda o núcleo ÚNICO
// lib/comp/detail.ts — o mesmo das abas Det-<Nome> do export p/ Google
// Planilhas (tela e planilha nunca divergem).
//
// A listagem é EVIDÊNCIA: o painel mostra lado a lado o REALIZADO OFICIAL (do
// cálculo) e a SOMA dos registros que contam, e as frases de conferência/avisos
// saem todas de lib/comp/commission-label.ts (dono único da prosa).
//
// O "Aplicar" NÃO é save otimista (useBackgroundSave): ele recalcula o
// realizado no servidor, e a tela só pode mostrar o número novo depois disso —
// por isso é um botão explícito, com pending próprio.
"use client";

import {
  AlertTriangle,
  CalendarPlus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Undo2,
} from "lucide-react";
import { useEffect, useState } from "react";

import { saveRecordRoutes } from "@/app/(app)/operacao/remuneracao/actions";
import { loadCompFactorDetail } from "@/app/(app)/operacao/remuneracao/detail-actions";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ResizableSheetContent } from "@/components/ui/resizable-sheet-content";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DETAIL_EMPTY_NOTE,
  detailExcludedNote,
  detailManualNote,
  detailMonthText,
  detailMovedFromTag,
  detailMovedInNote,
  detailMovedOutNote,
  detailTierLabel,
  detailTierMark,
  detailTierValue,
  fmtMoneyBRL,
  fmtNumBR,
  detailRowPartsNote,
  detailSumPartsNote,
  detailTargetNote,
  joinPt,
  routeDraftNote,
  routeIntroNote,
  routeSavedNotes,
} from "@/lib/comp/commission-label";
import type {
  CompDetailCommission,
  CompDetailFactor,
  CompDetailOperand,
  CompDetailRecordRow,
  FactorDetailResult,
} from "@/lib/comp/detail";
import { planCoversMonth, vigenciaLabel, ymKey } from "@/lib/comp/model";
import { rowCounts, type RouteTarget } from "@/lib/comp/record-routing";
import { addMonths, monthKeyLabel } from "@/lib/date/month-labels";
import { notifyActionError } from "@/lib/feedback/notify";
import { cn } from "@/lib/utils";

import { RecordRouteMenu } from "./record-route-menu";

const PAGE_SIZE = 50;
/** Lista curta não precisa de busca. */
const SEARCH_FROM = 10;

export interface CompDetailTarget {
  planId: string;
  memberId: string;
  memberLabel: string;
  factorId: string;
}

export interface CompDetailPanelProps {
  target: CompDetailTarget | null;
  year: number;
  month: number;
  onClose: () => void;
}

type LoadedDetail = Extract<FactorDetailResult, { ok: true }>;

/** Escolhas ainda não aplicadas: registro → onde passa a contar. */
type RouteDraft = ReadonlyMap<string, RouteTarget>;
const NO_DRAFT: RouteDraft = new Map();

/** O que está em tela: um indicador num mês. */
interface PanelView {
  factorId: string;
  year: number;
  month: number;
}

interface PanelData {
  view: PanelView;
  res: FactorDetailResult;
  /** Última resposta boa: indicadores, vigência e nome do plano. */
  meta: LoadedDetail | null;
}

const withResult =
  (view: PanelView, res: FactorDetailResult) =>
  (prev: PanelData | null): PanelData => ({
    view,
    res,
    meta: res.ok ? res : (prev?.meta ?? null),
  });

function fmtValue(v: number | null, money: boolean): string {
  if (v == null) return "—";
  return money ? fmtMoneyBRL(v) : fmtNumBR(v);
}

/** Onde o registro conta hoje (gravado), visto do mês em tela. */
function savedTarget(r: CompDetailRecordRow): RouteTarget {
  return r.excluded ? "none" : (r.movedTo ?? "here");
}

const fold = (s: string) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

function Note(props: { children: React.ReactNode }) {
  return (
    <p className="text-muted-foreground flex items-start gap-2 text-xs">
      <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
      <span>{props.children}</span>
    </p>
  );
}

function Summary(props: { detail: CompDetailFactor }) {
  const { detail } = props;
  const rows = detail.operands.flatMap((o) => o.rows);
  const listed = new Set(rows.map((r) => r.id)).size;
  const counted = new Set(rows.filter(rowCounts).map((r) => r.id)).size;
  // Lista cortada: o que se vê não é tudo, e a contagem viria menor.
  const truncated = detail.operands.some((o) => o.truncated);
  const diverge =
    detail.listedForCompare != null &&
    detail.realized != null &&
    Math.abs(detail.realized - detail.listedForCompare) >= 0.01;
  return (
    <div className="bg-muted/40 flex flex-col gap-2 rounded-md border p-3">
      <div className="flex flex-wrap gap-x-8 gap-y-2">
        <div>
          <div className="text-muted-foreground text-xs">Realizado</div>
          <div className="text-base font-semibold">
            {fmtValue(detail.realized, detail.money)}
          </div>
        </div>
        {/* Confronto NUMÉRICO — só existe com um número único a comparar. */}
        {detail.listedForCompare != null ? (
          <div>
            <div className="text-muted-foreground text-xs">
              Soma dos que contam
            </div>
            <div
              className={`text-base font-semibold${diverge ? " text-destructive" : ""}`}
            >
              {fmtValue(detail.listedForCompare, detail.money)}
            </div>
          </div>
        ) : null}
        {truncated ? null : (
          <div>
            <div className="text-muted-foreground text-xs">
              Registros que contam
            </div>
            <div className="text-base font-semibold">
              {counted === listed
                ? fmtNumBR(counted)
                : `${fmtNumBR(counted)} de ${fmtNumBR(listed)}`}
            </div>
          </div>
        )}
      </div>
      {/* Memória: a conta do valor e quanto cada unidade vale. */}
      {detail.payoutFormula ? (
        <p className="text-xs tabular-nums">{detail.payoutFormula}</p>
      ) : null}
      {/* Recolhida: a lista de registros é o assunto da tela, e a escada de
          faixas a empurrava para fora da vista. O valor fica no título. */}
      {detail.commissions.length > 0 ? (
        <details className="text-sm">
          <summary className="cursor-pointer text-xs font-medium">
            Como a comissão foi calculada (
            {fmtMoneyBRL(detail.commissions.reduce((a, c) => a + c.value, 0))})
          </summary>
          <div className="mt-2 flex flex-col gap-2">
            {detail.commissions.map((c) => (
              <CommissionBlock key={c.blockId} commission={c} />
            ))}
          </div>
        </details>
      ) : null}
    </div>
  );
}

/** Escada de faixas de um bloco de comissão, com a aplicada destacada. */
function CommissionBlock(props: { commission: CompDetailCommission }) {
  const c = props.commission;
  // Faixa por atingimento sem a meta declarada é percentual de coisa nenhuma.
  const meta =
    c.tierBy === "attainment"
      ? detailTargetNote(
          c.triggerLabel,
          c.triggerTarget,
          c.triggerRealized,
          c.triggerMoney,
        )
      : null;
  return (
    <div className="bg-background flex flex-col gap-2 rounded-md border p-3">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-sm font-semibold">{c.label}</h3>
        <span className="font-semibold">{fmtMoneyBRL(c.value)}</span>
      </div>
      {c.formula ? <p className="text-xs tabular-nums">{c.formula}</p> : null}
      <p className="text-muted-foreground text-xs">{c.tierNote}</p>
      {meta ? <p className="text-xs font-medium">{meta}</p> : null}
      <div className="overflow-x-auto rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Faixa</TableHead>
              <TableHead className="text-right">
                {c.kind === "pct" ? "Taxa" : "Valor"}
              </TableHead>
              <TableHead>Situação</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {c.tiers.map((t, i) => (
              <TableRow
                key={`${i}-${t.fromPct}`}
                className={t.applied ? "font-semibold" : undefined}
              >
                <TableCell>
                  {detailTierLabel(
                    t.fromPct,
                    c.tierBy,
                    c.triggerMoney,
                    c.triggerTarget,
                  )}
                </TableCell>
                <TableCell className="text-right whitespace-nowrap">
                  {detailTierValue(t, c.kind)}
                </TableCell>
                <TableCell
                  className={
                    t.applied ? undefined : "text-muted-foreground text-xs"
                  }
                >
                  {detailTierMark(t.applied, t.reached)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

/** Opções comuns a todo "Conta em" do painel. */
interface RouteMenuContext {
  ym: string;
  bringTo: string | null;
  blockedReason: (year: number, month: number) => string | null;
  limitNote: string | null;
  disabled: boolean;
}

/** Bloco de UM operando: cabeçalho, avisos, tabela paginada e subtotal. */
function OperandBlock(props: {
  operand: CompDetailOperand;
  money: boolean;
  showLabel: boolean;
  /** Texto buscado, já sem acento e em minúsculas ("" = tudo). */
  query: string;
  draft: RouteDraft;
  menu: RouteMenuContext;
  /** Escolhe (no rascunho) onde estes registros contam. */
  onRoute: (rows: CompDetailRecordRow[], to: RouteTarget) => void;
}) {
  const { operand, money, draft, menu, onRoute } = props;
  const rows = props.query
    ? operand.rows.filter((r) => fold(r.title).includes(props.query))
    : operand.rows;
  // Bloco fundido: a coluna do responsável dá lugar à composição da linha.
  const merged = operand.mergedFrom.length > 0;
  // Indicador que só define a faixa (ou só tem atingimento) não diz quanto cada
  // registro rende: uma coluna inteira de "—" seria lida como dado faltando.
  const paysPerRecord = operand.rows.some((r) => r.contribution != null);
  const [pageRaw, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const page = Math.min(pageRaw, pages - 1);
  const slice = rows.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="flex flex-col gap-1">
          {props.showLabel ? (
            <h3 className="text-sm font-semibold">{operand.label}</h3>
          ) : null}
          <p className="text-muted-foreground text-xs">{operand.aggNote}</p>
        </div>
        {rows.length > 1 ? (
          <RecordRouteMenu
            ariaLabel={`Mudar onde contam os ${rows.length} registros da lista`}
            value={null}
            label={`Mudar todos (${fmtNumBR(rows.length)})`}
            {...menu}
            onChange={(to) => onRoute(rows, to)}
          />
        ) : null}
      </div>
      {operand.warnings.map((w, i) => (
        <Note key={`${i}-${w}`}>{w}</Note>
      ))}
      {rows.length === 0 ? (
        <p className="text-muted-foreground text-sm">
          {operand.rows.length === 0
            ? DETAIL_EMPTY_NOTE
            : "Nenhum registro com esse nome nesta lista."}
        </p>
      ) : (
        <>
          <div className="overflow-x-auto rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Conta em</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Registro</TableHead>
                  <TableHead>Base</TableHead>
                  <TableHead>{merged ? "Descrição" : "Responsável"}</TableHead>
                  <TableHead>Etapa</TableHead>
                  <TableHead className="text-right">
                    {operand.valueLabel}
                  </TableHead>
                  {paysPerRecord ? (
                    <TableHead className="text-right">Vale</TableHead>
                  ) : null}
                </TableRow>
              </TableHeader>
              <TableBody>
                {slice.map((r) => {
                  const to = draft.get(r.id) ?? savedTarget(r);
                  const counts = to === "here";
                  return (
                    <TableRow
                      key={r.id}
                      className={counts ? undefined : "text-muted-foreground"}
                    >
                      <TableCell>
                        <RecordRouteMenu
                          ariaLabel={`Onde ${r.title} conta`}
                          value={to}
                          changed={draft.has(r.id)}
                          returnTo={r.movedFrom}
                          {...menu}
                          onChange={(next) => onRoute([r], next)}
                        />
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        {r.date}
                      </TableCell>
                      <TableCell>
                        {r.title}
                        {r.movedFrom ? (
                          <span className="block text-xs font-medium text-amber-700 dark:text-amber-400">
                            {detailMovedFromTag(r.movedFrom)}
                          </span>
                        ) : null}
                      </TableCell>
                      <TableCell>{r.sourceLabel}</TableCell>
                      <TableCell>
                        {merged && r.parts.length > 0
                          ? detailRowPartsNote(r.parts, money)
                          : r.responsibleLabel}
                      </TableCell>
                      <TableCell>{r.stage}</TableCell>
                      <TableCell className="text-right whitespace-nowrap">
                        {r.value != null
                          ? fmtValue(r.value, money)
                          : r.valueText}
                      </TableCell>
                      {paysPerRecord ? (
                        <TableCell className="text-right whitespace-nowrap">
                          {counts && r.contribution != null
                            ? fmtMoneyBRL(r.contribution)
                            : "—"}
                        </TableCell>
                      ) : null}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm">
              <span className="text-muted-foreground">Subtotal: </span>
              {/* Partes de unidades diferentes não somam num número só — as
                  parcelas ficam à vista em vez de um total sem significado. */}
              <span className="font-semibold">
                {operand.sumParts.length > 0
                  ? detailSumPartsNote(operand.sumParts)
                  : fmtValue(operand.listedSum, money)}
              </span>
            </span>
            {pages > 1 ? (
              <span className="flex items-center gap-2">
                <span className="text-muted-foreground text-xs">
                  Página {page + 1} de {pages}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={page === 0}
                  onClick={() => setPage(page - 1)}
                >
                  Anterior
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={page >= pages - 1}
                  onClick={() => setPage(page + 1)}
                >
                  Próxima
                </Button>
              </span>
            ) : null}
          </div>
        </>
      )}
    </div>
  );
}

/** O que já foge do padrão neste mês, em frases (as mesmas da planilha). */
function AdjustmentNotes(props: { detail: CompDetailFactor }) {
  const byId = new Map(
    props.detail.operands.flatMap((o) => o.rows).map((r) => [r.id, r]),
  );
  const rows = [...byId.values()];
  const excluded = rows.filter((r) => r.excluded).length;
  const out = rows.flatMap((r) => (r.movedTo && !r.excluded ? [r.movedTo] : []));
  const brought = rows.flatMap((r) =>
    r.movedFrom && rowCounts(r) ? [r.movedFrom] : [],
  );
  const notes = [
    ...(excluded > 0 ? [detailExcludedNote(excluded)] : []),
    ...(out.length > 0 ? [detailMovedOutNote(out)] : []),
    ...(brought.length > 0 ? [detailMovedInNote(brought)] : []),
  ];
  return notes.map((n) => (
    <p key={n} className="text-muted-foreground text-xs">
      {n}
    </p>
  ));
}

/** Rodapé fixo: o que mudou, onde vale e o botão que faz valer. */
function ApplyBar(props: {
  draft: RouteDraft;
  ym: string;
  factorLabel: string;
  /** Todos os indicadores do plano (a pergunta só existe com mais de um). */
  factorLabels: string[];
  scope: "all" | "one" | null;
  onScope: (scope: "all" | "one") => void;
  applying: boolean;
  onDiscard: () => void;
  onApply: () => void;
}) {
  const { scope, applying } = props;
  const asks = props.factorLabels.length > 1;
  const missing = asks && scope == null;
  const option = (key: "all" | "one", label: React.ReactNode) => (
    <label className="flex cursor-pointer items-start gap-2">
      <input
        type="radio"
        name="comp-route-scope"
        className="accent-primary mt-1"
        checked={scope === key}
        disabled={applying}
        onChange={() => props.onScope(key)}
      />
      <span>{label}</span>
    </label>
  );
  return (
    <div className="bg-background sticky bottom-0 flex flex-col gap-3 border-t py-3 text-sm">
      <p className="font-medium">
        {routeDraftNote([...props.draft.values()], props.ym)}
      </p>
      {asks ? (
        <fieldset className="flex flex-col gap-1">
          <legend className="mb-1 font-medium">Isso vale para:</legend>
          {option(
            "all",
            <>
              Todos os indicadores{" "}
              <span className="text-muted-foreground">
                ({joinPt(props.factorLabels)})
              </span>
            </>,
          )}
          {option("one", `Só ${props.factorLabel}`)}
        </fieldset>
      ) : null}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-muted-foreground text-xs">
          {missing
            ? "Escolha para quais indicadores vale e aplique."
            : "O cálculo só muda quando você aplicar. Para trocar de indicador ou de mês, aplique ou descarte antes."}
        </span>
        <span className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={applying}
            onClick={props.onDiscard}
          >
            Descartar
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={applying || missing}
            onClick={props.onApply}
          >
            {applying ? "Recalculando…" : "Aplicar e recalcular"}
          </Button>
        </span>
      </div>
    </div>
  );
}

async function loadView(
  target: CompDetailTarget,
  view: PanelView,
): Promise<FactorDetailResult> {
  try {
    return await loadCompFactorDetail({
      planId: target.planId,
      memberId: target.memberId,
      memberLabel: target.memberLabel,
      ...view,
    });
  } catch {
    return {
      ok: false,
      message: "Não deu para carregar os registros. Tente abrir de novo.",
    };
  }
}

/**
 * Corpo do painel — montado com `key` do alvo, então o estado nasce limpo a
 * cada abertura. Trocar de indicador ou de mês muda `view`: o resultado que
 * chegou para OUTRA view não é exibido (`current` nulo = carregando), mas o que
 * ele sabe do plano (indicadores, vigência) continua na tela.
 */
function PanelBody(props: {
  target: CompDetailTarget;
  year: number;
  month: number;
  draft: RouteDraft;
  setDraft: (draft: RouteDraft) => void;
}) {
  const { target, draft, setDraft } = props;
  const pageYm = ymKey(props.year, props.month);
  const [view, setView] = useState<PanelView>({
    factorId: target.factorId,
    year: props.year,
    month: props.month,
  });
  const [loaded, setLoaded] = useState<PanelData | null>(null);
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<"all" | "one" | null>(null);
  const [applying, setApplying] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => {
    let alive = true;
    void loadView(target, view).then((res) => {
      if (alive) setLoaded(withResult(view, res));
    });
    return () => {
      alive = false;
    };
  }, [target, view]);

  const current = loaded?.view === view ? loaded.res : null;
  const detail = current?.ok ? current.detail : null;
  const meta = loaded?.meta ?? null;
  const ym = ymKey(view.year, view.month);
  const away = ym !== pageYm;
  const dirty = draft.size > 0;

  const vigencia = { vigencia: meta?.vigencia ?? undefined };
  const limit = vigenciaLabel(vigencia);
  const blockedReason = (y: number, m: number) =>
    planCoversMonth(vigencia, y, m) ? null : `O plano não vale neste mês (${limit}).`;

  // Trocar de indicador ou de mês com escolhas pendentes as perderia — os
  // controles ficam travados e o rodapé diz o que fazer.
  const locked = dirty || applying;
  const goTo = (next: Partial<PanelView>) => {
    setSaved([]);
    setView({ ...view, ...next });
  };
  const shift = (delta: number) => addMonths(view.year, view.month, delta);
  const monthButton = (delta: number, label: string, Icon: typeof ChevronLeft) => {
    const next = shift(delta);
    const blocked = blockedReason(next.year, next.month);
    return (
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="size-7"
        aria-label={label}
        title={blocked ?? undefined}
        disabled={locked || blocked != null}
        onClick={() => goTo(next)}
      >
        <Icon className="size-4" />
      </Button>
    );
  };

  // O alcance vale para UMA leva: sem limpar, a próxima mudança já viria com a
  // resposta da anterior marcada e valeria para o que ninguém escolheu.
  const clearDraft = () => {
    setDraft(NO_DRAFT);
    setScope(null);
  };

  const route = (rows: CompDetailRecordRow[], to: RouteTarget) => {
    const next = new Map(draft);
    for (const r of rows) {
      if (savedTarget(r) === to) next.delete(r.id);
      else next.set(r.id, to);
    }
    setSaved([]);
    if (next.size === 0) clearDraft();
    else setDraft(next);
  };

  const apply = async () => {
    setApplying(true);
    try {
      const res = await saveRecordRoutes({
        planId: target.planId,
        responsibleId: target.memberId,
        year: view.year,
        month: view.month,
        factorId: view.factorId,
        allFactors: scope === "all",
        changes: [...draft].map(([recordId, to]) => ({ recordId, to })),
      });
      if (!res.ok) notifyActionError("Aplicar registros", res.message);
      if (!res.ok && !res.saved) return;
      // Recarrega aqui (no handler, não num efeito): o realizado, a comissão e
      // a soma voltam do servidor já com as escolhas valendo.
      setLoaded(withResult(view, await loadView(target, view)));
      clearDraft();
      if (res.ok) setSaved(routeSavedNotes(res));
    } catch {
      notifyActionError("Aplicar registros", "Não foi possível gravar.");
    } finally {
      setApplying(false);
    }
  };

  const factors = meta?.factors ?? [];
  const totalRows = (detail?.operands ?? []).reduce(
    (a, o) => a + o.rows.length,
    0,
  );
  const menu: RouteMenuContext = {
    ym,
    bringTo: away ? pageYm : null,
    blockedReason,
    limitNote: limit ? `Este plano vale ${limit}.` : null,
    disabled: applying,
  };
  const previous = shift(-1);
  const previousBlocked = blockedReason(previous.year, previous.month);

  return (
    <>
      <SheetHeader className="pb-0">
        <SheetTitle>Registros que contam — {target.memberLabel}</SheetTitle>
        <SheetDescription>
          {meta ? `${meta.planName} · ` : ""}
          remuneração de {detailMonthText(ym)}
        </SheetDescription>
      </SheetHeader>

      <div className="flex flex-col gap-4 px-4 pb-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <div className="flex items-center gap-1">
            {monthButton(-1, "Mês anterior", ChevronLeft)}
            <span className="min-w-32 text-center text-sm font-medium">
              {monthKeyLabel(ym)}
            </span>
            {monthButton(1, "Próximo mês", ChevronRight)}
          </div>
          {away ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={locked}
              onClick={() => goTo({ year: props.year, month: props.month })}
            >
              <Undo2 className="size-4" /> Voltar para {detailMonthText(pageYm)}
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={locked || previousBlocked != null}
              onClick={() => goTo(previous)}
            >
              <CalendarPlus className="size-4" /> Trazer registro de outro mês
            </Button>
          )}
          {/* Botão desabilitado não mostra dica: o motivo fica escrito. */}
          {!away && previousBlocked != null ? (
            <span className="text-muted-foreground text-xs">
              {menu.limitNote}
            </span>
          ) : null}
        </div>

        {factors.length > 1 ? (
          <div
            role="group"
            aria-label="Indicador"
            className="flex flex-wrap items-center gap-1.5"
          >
            {factors.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={f.id === view.factorId}
                disabled={locked && f.id !== view.factorId}
                className={cn(
                  "flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors disabled:opacity-50",
                  f.id === view.factorId
                    ? "border-primary bg-primary/10 font-medium"
                    : "text-muted-foreground hover:bg-accent",
                )}
                onClick={() => {
                  if (f.id !== view.factorId) goTo({ factorId: f.id });
                }}
              >
                {f.label}
                {f.adjusted > 0 ? (
                  <span
                    className="rounded-full bg-amber-500/15 px-1.5 text-xs text-amber-700 dark:text-amber-400"
                    title="Registros que não contam ou contam em outro mês"
                  >
                    {f.adjusted}
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        ) : null}

        {away ? (
          <p className="bg-primary/10 rounded-md p-3 text-sm">
            Você está em {detailMonthText(ym)}. Para levar um registro daqui,
            abra &quot;Conta em&quot; na linha dele e escolha &quot;Contar em{" "}
            {detailMonthText(pageYm)}&quot;.
          </p>
        ) : null}

        {current == null ? (
          <p className="text-muted-foreground text-sm">Carregando registros…</p>
        ) : null}
        {current && !current.ok ? (
          <p className="text-destructive text-sm">{current.message}</p>
        ) : null}

        {detail && meta ? (
          <>
            <p className="text-sm">{routeIntroNote(ym, meta.apurado)}</p>
            <Summary detail={detail} />
            {detail.manual.length > 0 ? (
              <p className="flex items-start gap-2 rounded-md border border-amber-500/50 bg-amber-500/10 p-3 text-sm">
                <AlertTriangle className="mt-0.5 size-4 shrink-0" />
                <span>{detailManualNote(detail.manual)}</span>
              </p>
            ) : null}
            <AdjustmentNotes detail={detail} />
            {detail.warnings.map((w, i) => (
              <Note key={`${i}-${w}`}>{w}</Note>
            ))}
            {totalRows > SEARCH_FROM ? (
              <Input
                type="search"
                aria-label="Buscar registro"
                placeholder="Buscar registro pelo nome"
                className="max-w-sm"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            ) : null}
            {detail.operands.length === 0 ? (
              <p className="text-muted-foreground text-sm">
                {DETAIL_EMPTY_NOTE}
              </p>
            ) : (
              detail.operands.map((op, i) => (
                <OperandBlock
                  key={`${view.factorId}-${ym}-${i}-${op.label}`}
                  operand={op}
                  money={detail.money}
                  showLabel={detail.operands.length > 1}
                  query={totalRows > SEARCH_FROM ? fold(query.trim()) : ""}
                  draft={draft}
                  menu={menu}
                  onRoute={route}
                />
              ))
            )}
            {dirty ? (
              <ApplyBar
                draft={draft}
                ym={ym}
                factorLabel={detail.label}
                factorLabels={factors.map((f) => f.label)}
                scope={scope}
                onScope={setScope}
                applying={applying}
                onDiscard={clearDraft}
                onApply={() => void apply()}
              />
            ) : null}
            {/* No lugar da barra que acabou de ser usada: no topo, quem rolou a
                lista até o registro não veria que há mês por recalcular. */}
            {saved.length > 0 ? (
              <div className="bg-background sticky bottom-0 border-t py-3">
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-md border border-emerald-600/40 bg-emerald-500/10 p-3 text-sm"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                  <div className="flex flex-col gap-1">
                    {saved.map((n) => (
                      <p key={n}>{n}</p>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </>
        ) : null}
      </div>
    </>
  );
}

export function CompDetailPanel(props: CompDetailPanelProps) {
  const { target } = props;
  // O rascunho mora aqui porque fechar precisa saber dele: sem a pergunta, um
  // clique fora do painel jogaria as escolhas fora sem aviso.
  const [draft, setDraft] = useState<RouteDraft>(NO_DRAFT);
  const [confirming, setConfirming] = useState(false);
  const close = () => {
    setConfirming(false);
    setDraft(NO_DRAFT);
    props.onClose();
  };
  return (
    <Sheet
      open={target != null}
      onOpenChange={(open) => {
        if (open) return;
        if (draft.size > 0) setConfirming(true);
        else close();
      }}
    >
      <ResizableSheetContent
        storageKey="comp-detail-panel"
        defaultWidth={960}
        className="flex flex-col gap-4 overflow-y-auto"
      >
        {target ? (
          <PanelBody
            key={`${target.planId}:${target.factorId}:${target.memberId}:${props.year}-${props.month}`}
            target={target}
            year={props.year}
            month={props.month}
            draft={draft}
            setDraft={setDraft}
          />
        ) : null}
        {/* DENTRO do painel de propósito: fora da árvore dele, o clique em
            "Voltar para a lista" também contava como clique fora do painel —
            que reabria esta mesma pergunta, sem saída. */}
        <ConfirmDialog
          open={confirming}
          onOpenChange={setConfirming}
          title="Fechar sem aplicar?"
          description="As escolhas que você fez nesta lista ainda não foram gravadas."
          cancelLabel="Voltar para a lista"
          actionLabel="Fechar sem aplicar"
          onConfirm={close}
        />
      </ResizableSheetContent>
    </Sheet>
  );
}
