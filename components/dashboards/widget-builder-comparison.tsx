"use client";
// Versão: 1.4 | Data: 08/12/2026
// v1.4 (08/12/2026): "Posição da meta" (ghostPlacement) — ao lado ou atrás
//   da barra, com o realizado preenchendo a meta.
// v1.3 (08/12/2026): seção virou "Comparação e meta" — interruptor no
//   cabeçalho (sai o checkbox "Comparar com um período de comparação"), a
//   meta é DESENHADA em Barra/Linha (linha tracejada; absorveu a antiga
//   "Linha de meta") e o bloco "Meses e dia útil" (janela + alinhamento) vive
//   dentro desta seção (children).
// v1.2 (08/12/2026): base "Meta" (Comparar com meta) — escolhe a métrica de
//   meta (cria na hora), a métrica do widget comparada, meta cheia × ritmo do
//   dia útil, o escopo fixo e abre a grade de cadastro mês a mês (Total / por
//   operação / por responsável — GoalValuesSheet).
// Versão: 1.1 | Data: 26/07/2026
// v1.1 (26/07/2026): select tri-state do texto "vs. período…" no Card
//   (comparison.hideLabel — herda o padrão do dashboard / oculta / mostra).
// Seção "Comparação" do builder (settings.comparison): compara o resultado do
// widget com um período de comparação — período anterior, mesmo período do ano
// passado, ou média/mediana por bucket de uma janela maior. Config de DADOS
// (dispara a segunda consulta no engine); a exibição (formato/cores/setinha)
// vive no mesmo objeto p/ a edição ficar num lugar só. Arquivo próprio para
// não inflar o widget-builder.
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarRange, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useGoalMetrics } from "@/components/goal-metrics-context";
import { notifyActionError } from "@/lib/feedback/notify";
import type { GoalMetricDef } from "@/lib/metas/metrics";
import {
  INDICATOR_DIRECTION_LABELS,
  INDICATOR_ROLLUP_LABELS,
  INDICATOR_UNIT_LABELS,
  type IndicatorDirection,
  type IndicatorRollup,
  type IndicatorUnit,
} from "@/lib/indicators/model";
import {
  createGoalMetricQuick,
  loadGoalScopeOptions,
} from "@/app/(app)/dashboards/goal-grid-actions";
import { GoalValuesSheet } from "./goal-values-sheet";
import { Label } from "@/components/ui/label";
import { HelpHint } from "@/components/ui/help-hint";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  COMPARISON_BASE_LABELS,
  COMPARISON_WINDOW_LABELS,
  type ComparisonBase,
  type ComparisonSettings,
  type ComparisonWindow,
  type VisualType,
} from "@/lib/widgets/types";
import { BuilderSection } from "./widget-builder-rows";

const BASES = Object.keys(COMPARISON_BASE_LABELS) as ComparisonBase[];
const WINDOWS = Object.keys(COMPARISON_WINDOW_LABELS) as ComparisonWindow[];

export function ComparisonSection({
  value,
  onChange,
  visualType,
  excludeWindowBases,
  metricLabels,
  bdAlignOn,
  children,
}: {
  value: ComparisonSettings;
  onChange: (v: ComparisonSettings) => void;
  visualType: VisualType;
  /** Rótulos das métricas do widget (escolha da comparada com a meta). */
  metricLabels?: string[];
  /** Card de fórmula: escalar único não comporta média/mediana por bucket. */
  excludeWindowBases?: boolean;
  /** "Alinhar meses pelo mesmo dia útil" ligado (anula as bases de período). */
  bdAlignOn?: boolean;
  /** Bloco "Meses e dia útil" (independente do interruptor). */
  children?: React.ReactNode;
}) {
  const patch = (p: Partial<ComparisonSettings>) => onChange({ ...value, ...p });
  const bases = excludeWindowBases
    ? BASES.filter((b) => b !== "window_avg" && b !== "window_median")
    : BASES;
  const savedBase = value.base ?? "previous_period";
  // Base de janela salva num contexto que não a suporta: exibe (e regrava ao
  // tocar) como período anterior.
  const base =
    excludeWindowBases &&
    (savedBase === "window_avg" || savedBase === "window_median")
      ? "previous_period"
      : savedBase;
  const isWindow = base === "window_avg" || base === "window_median";
  const isGoal = base === "goal";
  const isTable = visualType === "tabela";
  const isChart =
    visualType === "barra" ||
    visualType === "barra_horizontal" ||
    visualType === "linha" ||
    visualType === "pizza" ||
    visualType === "funil";
  const isBarLine =
    visualType === "barra" ||
    visualType === "barra_horizontal" ||
    visualType === "linha";
  return (
    <BuilderSection
      value="comparacao"
      title="Comparação e meta"
      badge={value.enabled ? COMPARISON_BASE_LABELS[base] : null}
      toggle={{
        checked: value.enabled ?? false,
        onChange: (v) => patch({ enabled: v }),
        label: value.enabled ? "Desligar a comparação" : "Ligar a comparação",
      }}
    >
      {!value.enabled ? (
        <p className="text-muted-foreground text-xs">
          Ligue no interruptor acima para comparar com um período anterior ou
          com a meta cadastrada.
        </p>
      ) : null}
      {value.enabled ? (
        <>
          {isGoal ? null : (
            <p className="text-muted-foreground text-xs">
              A variação usa o período ativo do dashboard. Em &quot;todo o
              período&quot; não há base de comparação e ela fica indisponível.
            </p>
          )}
          {bdAlignOn && !isGoal ? (
            <p className="text-destructive text-xs">
              Com &quot;Alinhar meses pelo mesmo dia útil&quot; ligado, a
              comparação com período é ignorada (o próprio gráfico já compara
              os meses). A comparação com meta continua valendo.
            </p>
          ) : null}
          <div className="flex flex-col gap-1.5">
            <Label>Comparar com</Label>
            <Select
              value={base}
              onValueChange={(v) => patch({ base: v as ComparisonBase })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {bases.map((b) => (
                  <SelectItem key={b} value={b}>
                    {COMPARISON_BASE_LABELS[b]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {isGoal ? (
            <GoalComparisonFields
              value={value}
              patch={patch}
              metricLabels={metricLabels ?? []}
              drawsLine={isBarLine}
            />
          ) : null}
          {isWindow ? (
            <div className="flex flex-col gap-1.5">
              <Label>Janela</Label>
              <Select
                value={value.window ?? "last_12m"}
                onValueChange={(v) => patch({ window: v as ComparisonWindow })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {WINDOWS.map((w) => (
                    <SelectItem key={w} value={w}>
                      {COMPARISON_WINDOW_LABELS[w]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                <span>A janela segue a granularidade do período atual.</span>
                <HelpHint ariaLabel="Como a janela de comparação funciona">
                  <p>
                    A janela é bucketizada na granularidade equivalente ao
                    período atual (ex.: vendo um mês, compara com a
                    média/mediana MENSAL da janela).
                  </p>
                </HelpHint>
              </p>
            </div>
          ) : null}
          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col gap-1.5">
              <Label>Formato</Label>
              <Select
                value={value.format ?? "pct"}
                onValueChange={(v) =>
                  patch({ format: v as ComparisonSettings["format"] })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pct">Percentual</SelectItem>
                  <SelectItem value="abs">Absoluto</SelectItem>
                  <SelectItem value="both">Percentual + absoluto</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Estilo</Label>
              <Select
                value={value.style ?? "both"}
                onValueChange={(v) =>
                  patch({ style: v as ComparisonSettings["style"] })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="color">Número colorido</SelectItem>
                  <SelectItem value="arrow">Setinha</SelectItem>
                  <SelectItem value="both">Cor + setinha</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <Checkbox
              checked={value.showBaseValue ?? false}
              onCheckedChange={(v) => patch({ showBaseValue: v === true })}
            />
            {isGoal
              ? "Exibir o valor da meta"
              : "Exibir o valor do período de comparação"}
          </label>
          <label className="flex items-center gap-2 text-sm">
            <Checkbox
              checked={value.invertColors ?? false}
              onCheckedChange={(v) => patch({ invertColors: v === true })}
            />
            Inverter cores (queda é bom — ex.: churn)
          </label>
          {visualType === "kpi" ? (
            <label className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={value.onlyVariation ?? false}
                onCheckedChange={(v) => patch({ onlyVariation: v === true })}
              />
              Mostrar só a variação (no lugar do valor)
            </label>
          ) : null}
          {visualType === "kpi" ? (
            <div className="flex flex-col gap-1.5">
              <Label>
                Texto &quot;{isGoal ? "vs. meta" : "vs. período anterior…"}&quot;
              </Label>
              <Select
                value={
                  value.hideLabel == null
                    ? "inherit"
                    : value.hideLabel
                      ? "hide"
                      : "show"
                }
                onValueChange={(v) =>
                  patch({
                    hideLabel: v === "inherit" ? undefined : v === "hide",
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="inherit">Padrão do dashboard</SelectItem>
                  <SelectItem value="hide">
                    Ocultar (o badge de variação fica)
                  </SelectItem>
                  <SelectItem value="show">Sempre mostrar</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-muted-foreground text-xs">
                O padrão do dashboard fica em ⋮ ▸ Aparência do dashboard.
              </p>
            </div>
          ) : null}
          {isTable ? (
            <div className="flex flex-col gap-1.5">
              <Label>Posição na tabela</Label>
              <Select
                value={value.tablePlacement ?? "inline"}
                onValueChange={(v) =>
                  patch({
                    tablePlacement: v as ComparisonSettings["tablePlacement"],
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="inline">
                    Na mesma célula do valor
                  </SelectItem>
                  <SelectItem value="column">
                    Coluna exclusiva de variação
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          ) : null}
          {isChart ? (
            <label className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={value.ghostSeries ?? value.showBaseValue ?? false}
                onCheckedChange={(v) => patch({ ghostSeries: v === true })}
              />
              {isGoal
                ? "Série da meta no gráfico (fantasma)"
                : "Série do período de comparação no gráfico (fantasma)"}
            </label>
          ) : null}
          {(visualType === "barra" || visualType === "barra_horizontal") &&
          (value.ghostSeries ?? value.showBaseValue ?? false) ? (
            <div className="space-y-1">
              <Label className="text-xs">
                {isGoal ? "Posição da meta" : "Posição da série de comparação"}
              </Label>
              <Select
                value={value.ghostPlacement ?? "side"}
                onValueChange={(v) =>
                  patch({
                    ghostPlacement: v === "behind" ? "behind" : undefined,
                  })
                }
              >
                <SelectTrigger className="h-8">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="side">Ao lado da barra</SelectItem>
                  <SelectItem value="behind">
                    {isGoal
                      ? "Atrás da barra — o realizado preenche a meta"
                      : "Atrás da barra — o atual preenche a comparação"}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          ) : null}
          {isBarLine && visualType !== "linha" ? (
            <label className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={value.chartLabels ?? false}
                onCheckedChange={(v) => patch({ chartLabels: v === true })}
              />
              Rótulo de variação nas barras
            </label>
          ) : null}
        </>
      ) : null}
      {children}
    </BuilderSection>
  );
}

// ---------------------------------------------------------------------------
// Campos da base "Meta" (08/12/2026).
// ---------------------------------------------------------------------------
const NEW_METRIC = "__new__";

function GoalComparisonFields({
  value,
  patch,
  metricLabels,
  drawsLine,
}: {
  value: ComparisonSettings;
  patch: (p: Partial<ComparisonSettings>) => void;
  metricLabels: string[];
  /** Barra/Linha: oferece desenhar a meta como linha tracejada. */
  drawsLine: boolean;
}) {
  const registry = useGoalMetrics();
  // Métricas criadas aqui nesta sessão (o registry do layout só atualiza no
  // próximo carregamento).
  const [created, setCreated] = useState<GoalMetricDef[]>([]);
  const metrics = [
    ...registry,
    ...created.filter((c) => !registry.some((r) => r.key === c.key)),
  ];
  const metricKey = value.goalMetric ?? "";
  const known = metrics.find((m) => m.key === metricKey);
  const [creating, setCreating] = useState(false);
  const [newLabel, setNewLabel] = useState("");
  const [newUnit, setNewUnit] = useState<IndicatorUnit>("quantidade");
  const [newRollup, setNewRollup] = useState<IndicatorRollup>("soma");
  const [newDirection, setNewDirection] =
    useState<IndicatorDirection>("maior_melhor");
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [gridOpen, setGridOpen] = useState(false);
  const [scopeOpts, setScopeOpts] = useState<Awaited<
    ReturnType<typeof loadGoalScopeOptions>
  > | null>(null);
  const scope = value.goalScope ?? "auto";
  const needsOpts = scope !== "auto";

  useEffect(() => {
    if (!needsOpts || scopeOpts) return;
    let alive = true;
    loadGoalScopeOptions()
      .then((o) => {
        if (alive) setScopeOpts(o);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [needsOpts, scopeOpts]);

  const createMetric = async () => {
    const label = newLabel.trim();
    if (!label) return;
    setBusy(true);
    try {
      const res = await createGoalMetricQuick({
        label,
        unit: newUnit,
        rollup: newRollup,
        direction: newDirection,
      });
      if (!res.ok || !res.key) {
        notifyActionError("Não foi possível criar a meta", res.message);
        return;
      }
      setCreated((c) => [
        ...c,
        { key: res.key!, label: res.label ?? label, money: res.money },
      ]);
      patch({ goalMetric: res.key });
      setCreating(false);
      setNewLabel("");
      // O indicador novo passa a valer para TODO o app (Tabela Livre, Tree,
      // Configurações → Metas): recarrega o registry do layout.
      router.refresh();
    } catch {
      notifyActionError("Não foi possível criar a métrica", "Falha de conexão.");
    } finally {
      setBusy(false);
    }
  };

  const entityList =
    scope === "operation"
      ? (scopeOpts?.operations ?? [])
      : scope === "responsible"
        ? (scopeOpts?.responsibles ?? [])
        : [];
  const entityValue =
    scope === "operation"
      ? (value.goalOperationId ?? "")
      : scope === "responsible"
        ? (value.goalResponsibleId ?? "")
        : "";

  return (
    <div className="flex flex-col gap-3 rounded-md border p-3">
      <div className="flex flex-col gap-1.5">
        <Label>Meta</Label>
        <Select
          value={creating ? NEW_METRIC : metricKey || undefined}
          onValueChange={(v) => {
            if (v === NEW_METRIC) {
              setCreating(true);
              return;
            }
            setCreating(false);
            patch({ goalMetric: v });
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Escolha a métrica da meta" />
          </SelectTrigger>
          <SelectContent>
            {metrics.map((m) => (
              <SelectItem key={m.key} value={m.key}>
                {m.label}
              </SelectItem>
            ))}
            {metricKey && !known ? (
              <SelectItem value={metricKey}>{metricKey}</SelectItem>
            ) : null}
            <SelectItem value={NEW_METRIC}>+ Nova meta…</SelectItem>
          </SelectContent>
        </Select>
        {creating ? (
          <div className="flex flex-col gap-2 rounded-md bg-muted/40 p-2">
            <Input
              autoFocus
              value={newLabel}
              placeholder="Ex.: Vendas novas"
              onChange={(e) => setNewLabel(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  void createMetric();
                }
              }}
            />
            <div className="grid grid-cols-3 gap-2">
              <div className="flex flex-col gap-1">
                <Label className="text-xs">Unidade</Label>
                <Select
                  value={newUnit}
                  onValueChange={(v) => setNewUnit(v as IndicatorUnit)}
                >
                  <SelectTrigger className="h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.keys(INDICATOR_UNIT_LABELS) as IndicatorUnit[]).map(
                      (u) => (
                        <SelectItem key={u} value={u}>
                          {INDICATOR_UNIT_LABELS[u]}
                        </SelectItem>
                      )
                    )}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1">
                <Label className="text-xs">Vários meses</Label>
                <Select
                  value={newRollup}
                  onValueChange={(v) => setNewRollup(v as IndicatorRollup)}
                >
                  <SelectTrigger className="h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(
                      Object.keys(INDICATOR_ROLLUP_LABELS) as IndicatorRollup[]
                    ).map((r) => (
                      <SelectItem key={r} value={r}>
                        {INDICATOR_ROLLUP_LABELS[r]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1">
                <Label className="text-xs">Sentido</Label>
                <Select
                  value={newDirection}
                  onValueChange={(v) =>
                    setNewDirection(v as IndicatorDirection)
                  }
                >
                  <SelectTrigger className="h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(
                      Object.keys(
                        INDICATOR_DIRECTION_LABELS
                      ) as IndicatorDirection[]
                    ).map((d) => (
                      <SelectItem key={d} value={d}>
                        {INDICATOR_DIRECTION_LABELS[d]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <p className="text-muted-foreground text-xs">
              Vira um indicador: aparece também em Configurações → Metas, nas
              colunas de meta da Tabela Livre e nos nós da Tree.
            </p>
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setCreating(false)}
              >
                Cancelar
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={busy || !newLabel.trim()}
                onClick={createMetric}
              >
                <Plus className="size-3.5" />
                Criar
              </Button>
            </div>
          </div>
        ) : null}
      </div>

      <Button
        type="button"
        variant="outline"
        disabled={!metricKey}
        onClick={() => setGridOpen(true)}
      >
        <CalendarRange className="size-4" />
        Cadastrar valores mês a mês
      </Button>
      <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
        <span>Total, por operação e por responsável — numa grade de 12 meses.</span>
        <HelpHint ariaLabel="Como a comparação com meta funciona">
          <p>
            Com dimensão de mês, cada barra/linha compara com a meta daquele
            mês; com dimensão de Responsável ou Operação, com a meta de cada
            um. Sem essas dimensões, compara com a soma das metas dos meses do
            período. O Total vazio usa a soma das operações (ou dos
            responsáveis). Outras dimensões (Fonte, Fase…) não têm meta e
            mostram &quot;—&quot;.
          </p>
        </HelpHint>
      </p>

      {drawsLine ? (
        <>
          <label className="flex items-center gap-2 text-sm">
            <Checkbox
              checked={value.goalLine !== false}
              onCheckedChange={(v) => patch({ goalLine: v === true })}
            />
            Desenhar a meta como linha no gráfico
          </label>
          {value.goalLine !== false ? (
            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col gap-1.5">
                <Label>Rótulo da linha</Label>
                <Input
                  value={value.goalLineLabel ?? ""}
                  placeholder="Meta"
                  onChange={(e) =>
                    patch({ goalLineLabel: e.target.value || undefined })
                  }
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Cor (opcional)</Label>
                <Input
                  value={value.goalLineColor ?? ""}
                  placeholder="#94a3b8"
                  onChange={(e) =>
                    patch({
                      goalLineColor: e.target.value.trim() || undefined,
                    })
                  }
                />
              </div>
            </div>
          ) : null}
        </>
      ) : null}

      {metricLabels.length > 1 ? (
        <div className="flex flex-col gap-1.5">
          <Label>Métrica comparada</Label>
          <Select
            value={String(
              Math.min(value.goalMetricIndex ?? 0, metricLabels.length - 1)
            )}
            onValueChange={(v) => patch({ goalMetricIndex: Number(v) })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {metricLabels.map((l, i) => (
                <SelectItem key={i} value={String(i)}>
                  {l || `Métrica ${i + 1}`}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      ) : null}

      <div className="flex flex-col gap-1.5">
        <Label>Meta do mês corrente</Label>
        <Select
          value={value.goalMode ?? "full"}
          onValueChange={(v) =>
            patch({ goalMode: v as ComparisonSettings["goalMode"] })
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="full">Meta cheia</SelectItem>
            <SelectItem value="pace">
              Proporcional aos dias úteis já passados
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label>Meta usada sem dimensão de responsável/operação</Label>
        <Select
          value={scope}
          onValueChange={(v) =>
            patch({
              goalScope: v as ComparisonSettings["goalScope"],
              goalOperationId: null,
              goalResponsibleId: null,
            })
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="auto">Total da empresa</SelectItem>
            <SelectItem value="operation">De uma operação</SelectItem>
            <SelectItem value="responsible">De um responsável</SelectItem>
          </SelectContent>
        </Select>
        {needsOpts ? (
          <Select
            value={entityValue || undefined}
            onValueChange={(v) =>
              patch(
                scope === "operation"
                  ? { goalOperationId: v }
                  : { goalResponsibleId: v }
              )
            }
          >
            <SelectTrigger>
              <SelectValue
                placeholder={
                  scopeOpts
                    ? scope === "operation"
                      ? "Escolha a operação"
                      : "Escolha o responsável"
                    : "Carregando…"
                }
              />
            </SelectTrigger>
            <SelectContent>
              {entityList.map((e) => (
                <SelectItem key={e.id} value={e.id}>
                  {e.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : null}
      </div>

      {gridOpen && metricKey ? (
        <GoalValuesSheet
          key={metricKey}
          onOpenChange={setGridOpen}
          metricKey={metricKey}
          metricLabel={known?.label ?? metricKey}
          money={known?.money}
        />
      ) : null}
    </div>
  );
}
