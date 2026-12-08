// Versão: 1.2 | Data: 08/12/2026
// v1.2 (08/12/2026): INTEGRADA ao catálogo de indicadores — a meta de vários
//   meses segue a regra de totalização do indicador da chave (soma/último/
//   média/nenhum, `rollupMonths` — a mesma da Tabela Livre e da Tree) e
//   "menor é melhor" inverte as cores por padrão (`goalComparisonDisplay`).
// v1.1 (08/12/2026): a comparação com meta DESENHA a meta em Barra/Linha
//   (`drawsGoalLine` — série `__goal`, a mesma da antiga goalLine, que foi
//   absorvida por esta base no construtor); "pace" com o alinhamento por dia
//   útil ativo usa o MESMO N em todos os meses (paridade com a goalLine).
// "Comparar com meta" (settings.comparison.base = "goal"): o valor comparado
// de cada linha é a META cadastrada (goals) da métrica escolhida — não há
// segunda consulta de registros. Resolvido no ENGINE (RPCs intocados) por
// `applyGoalComparison`, depois do merge de buckets e ANTES da rotulagem (as
// dims ainda carregam o bucket ISO e os ids crus de responsável/operação).
//
// Como cada linha escolhe a meta:
//  - TEMPO: dimensão de data mensal (Mês/ano, Nome do mês, Mês) ⇒ a meta do
//    mês do bucket; Trimestre/Ano ⇒ a soma dos meses do bucket; sem dimensão de
//    tempo ⇒ a soma dos meses do período ativo (sem período = mês corrente).
//    Dimensão de data em outra granularidade (dia, semana, dia da semana…) não
//    tem meta equivalente ⇒ "—".
//  - ESCOPO: dimensão de Responsável ⇒ meta do responsável (id CANÔNICO — o
//    merge de buckets já fundiu apelidos); de Operação ⇒ meta da operação
//    (roll-up dos responsáveis na falta); sem elas ⇒ `goalScope` (padrão: a
//    meta TOTAL — global com roll-up operação → responsável).
//  - Qualquer OUTRA dimensão (Fonte, Fase…) não tem meta própria ⇒ "—"
//    (repetir a meta total em cada barra induziria leitura errada).
//  - Mês sem meta conta como ausente; período inteiro sem meta ⇒ null ("—"),
//    nunca 0 fabricado (regra das metas: ausência ≠ zero).
// Modo "pace": no mês em curso a meta é rateada por dia útil (meta ÷ dias
// úteis × N decorridos); meses futuros não contam; passados contam cheios.
import type { SupabaseClient } from "@supabase/supabase-js";

import {
  businessDayIndexInMonth,
  businessDaysInMonth,
} from "@/lib/date/business-days";
import { resolveGoal, type GoalScope } from "@/lib/metas/resolve";
import {
  rollupMonths,
  type IndicatorDirection,
  type IndicatorRollup,
} from "@/lib/indicators/model";

import type { DashboardPeriod } from "./period";
import type {
  ComparisonSettings,
  Dimension,
  Transform,
  WidgetRow,
} from "./types";

export interface YearMonth {
  y: number;
  m: number; // 1..12
}

export function isGoalComparison(
  cmp: ComparisonSettings | undefined | null
): cmp is ComparisonSettings {
  return Boolean(cmp?.enabled && cmp.base === "goal");
}

/** Meses de calendário tocados por [from, to] (ISO "YYYY-MM-DD…"). */
export function monthsBetween(from: string, to: string): YearMonth[] {
  const a = from.match(/^(\d{4})-(\d{2})/);
  const b = to.match(/^(\d{4})-(\d{2})/);
  if (!a || !b) return [];
  let y = Number(a[1]);
  let m = Number(a[2]);
  const ey = Number(b[1]);
  const em = Number(b[2]);
  const out: YearMonth[] = [];
  while (y < ey || (y === ey && m <= em)) {
    out.push({ y, m });
    if (out.length > 240) break; // trava de sanidade (20 anos)
    m += 1;
    if (m > 12) {
      m = 1;
      y += 1;
    }
  }
  return out;
}

/** Meses do período ativo; sem período = mês corrente; `to` aberto = hoje. */
export function periodGoalMonths(
  period: Pick<DashboardPeriod, "from" | "to"> | null | undefined,
  todayIso: string
): YearMonth[] {
  if (!period?.from) {
    return monthsBetween(todayIso, todayIso);
  }
  const to = period.to ?? (period.from > todayIso ? period.from : todayIso);
  return monthsBetween(period.from, to);
}

const MONTH_TRANSFORMS = new Set<Transform>(["month", "month_name", "month_year"]);
const SPAN_TRANSFORMS = new Set<Transform>(["quarter", "year"]);
// Transforms de data sem meta equivalente (granularidade abaixo do mês ou
// cíclica).
const UNSUPPORTED_TIME = new Set<Transform>([
  "day",
  "week",
  "weekday",
  "week_year",
  "week_month",
]);

/** Meses cobertos pelo bucket ISO de uma dim de tempo; null = sem meta. */
export function bucketGoalMonths(
  transform: Transform,
  bucket: unknown
): YearMonth[] | null {
  const bm = String(bucket ?? "").match(/^(\d{4})-(\d{2})/);
  if (!bm) return null;
  const y = Number(bm[1]);
  const m = Number(bm[2]);
  if (MONTH_TRANSFORMS.has(transform)) return [{ y, m }];
  if (transform === "quarter") {
    const start = Math.floor((m - 1) / 3) * 3 + 1;
    return [0, 1, 2].map((k) => ({ y, m: start + k }));
  }
  if (transform === "year") {
    return Array.from({ length: 12 }, (_, k) => ({ y, m: k + 1 }));
  }
  return null;
}

export interface GoalComparisonPlan {
  /** Índice da dim de tempo (mês/trimestre/ano) ou -1. */
  timeIdx: number;
  respIdx: number;
  opIdx: number;
  /** Alguma dim sem meta equivalente ⇒ todas as linhas ficam "—". */
  unsupported: boolean;
}

/** Classifica as dimensões do widget para a comparação com meta. */
export function planGoalComparison(dims: Dimension[]): GoalComparisonPlan {
  let timeIdx = -1;
  let respIdx = -1;
  let opIdx = -1;
  let unsupported = false;
  dims.forEach((d, i) => {
    const t = d.transform ?? "none";
    if (MONTH_TRANSFORMS.has(t) || SPAN_TRANSFORMS.has(t)) {
      if (timeIdx >= 0) unsupported = true;
      else timeIdx = i;
      return;
    }
    if (UNSUPPORTED_TIME.has(t)) {
      unsupported = true;
      return;
    }
    if (d.field === "responsible_id" && respIdx < 0) {
      respIdx = i;
      return;
    }
    if (d.field === "operation_id" && opIdx < 0) {
      opIdx = i;
      return;
    }
    unsupported = true;
  });
  // Responsável E operação na mesma linha: a meta é a do responsável (a
  // operação só agrupa) — mantém respIdx e ignora a de operação.
  return { timeIdx, respIdx, opIdx, unsupported };
}

/**
 * Fração da meta do mês que conta no modo "pace": passado = 1, corrente =
 * N/total de dias úteis, futuro = 0.
 */
export function paceFraction(
  ym: YearMonth,
  todayIso: string,
  holidays: Set<string>
): number {
  const key = `${ym.y}-${String(ym.m).padStart(2, "0")}`;
  const todayYm = todayIso.slice(0, 7);
  if (key < todayYm) return 1;
  if (key > todayYm) return 0;
  const total = businessDaysInMonth(ym.y, ym.m, holidays);
  if (total <= 0) return 1;
  const n = businessDayIndexInMonth(todayIso, holidays);
  return Math.min(1, Math.max(0, n / total));
}

/** Soma das metas dos meses (null se NENHUM mês tem meta). */
export function sumMonthGoals(
  values: (number | null)[],
  fractions?: number[]
): number | null {
  let total = 0;
  let any = false;
  values.forEach((v, i) => {
    if (v == null || !Number.isFinite(v)) return;
    any = true;
    total += v * (fractions ? (fractions[i] ?? 1) : 1);
  });
  return any ? total : null;
}

type ScopeRef = Pick<GoalScope, "scope" | "operationId" | "responsibleId">;

/** Escopo fixo das linhas sem dim de responsável/operação. */
export function fixedGoalScope(cmp: ComparisonSettings): ScopeRef {
  if (cmp.goalScope === "responsible" && cmp.goalResponsibleId)
    return { scope: "responsible", responsibleId: cmp.goalResponsibleId };
  if (cmp.goalScope === "operation" && cmp.goalOperationId)
    return { scope: "operation", operationId: cmp.goalOperationId };
  return { scope: "global" };
}

export interface GoalComparisonCtx {
  todayIso: string;
  /** Feriados — só exigidos no modo "pace" (o chamador carrega). */
  holidays?: Set<string> | null;
  /**
   * N do alinhamento "mesmo dia útil" quando ATIVO: no modo "pace" TODO mês
   * conta até o N-ésimo dia útil (mesmo estágio do gráfico) — paridade com a
   * goalLine "pace".
   */
  alignN?: number | null;
  /**
   * v1.2: regra de totalização do INDICADOR da chave (0149 — a MESMA da
   * Tabela Livre/Tree): "soma" (padrão, fluxo), "ultimo" (saldo — MRR final),
   * "media", "nenhum" (premissa: só mês único). Pace só vale em "soma".
   */
  rollup?: IndicatorRollup | null;
}

/** Fração "pace" com o N do alinhamento: min(1, N / dias úteis do mês). */
export function alignedPaceFraction(
  ym: YearMonth,
  n: number,
  holidays: Set<string>
): number {
  const total = businessDaysInMonth(ym.y, ym.m, holidays);
  if (total <= 0) return 1;
  return Math.min(1, Math.max(0, n / total));
}

/** Resolvedor memoizado de (escopo, mês) → meta. Falha degrada para null. */
function goalResolver(supabase: SupabaseClient, metric: string) {
  const cache = new Map<string, Promise<number | null>>();
  return (scope: ScopeRef, ym: YearMonth): Promise<number | null> => {
    const k = `${scope.scope}|${scope.operationId ?? ""}|${scope.responsibleId ?? ""}|${ym.y}-${ym.m}`;
    let p = cache.get(k);
    if (!p) {
      p = resolveGoal(supabase, {
        ...scope,
        year: ym.y,
        month: ym.m,
        metric,
      })
        .then((g) => g.target)
        .catch(() => null);
      cache.set(k, p);
    }
    return p;
  };
}

async function goalForMonths(
  resolve: ReturnType<typeof goalResolver>,
  scope: ScopeRef,
  months: YearMonth[],
  cmp: ComparisonSettings,
  ctx: GoalComparisonCtx
): Promise<number | null> {
  if (months.length === 0) return null;
  const values = await Promise.all(months.map((ym) => resolve(scope, ym)));
  return combineMonthGoals(months, values, cmp, ctx);
}

/**
 * v1.2: total das metas dos meses pela regra do indicador. Mês único vale a
 * própria meta em qualquer regra; "soma" aplica o pace (fluxo rateável); as
 * demais NÃO ratearam (saldo/média não acumulam por dia útil).
 */
export function combineMonthGoals(
  months: YearMonth[],
  values: (number | null)[],
  cmp: ComparisonSettings,
  ctx: GoalComparisonCtx
): number | null {
  const rollup = ctx.rollup ?? "soma";
  const pace = cmp.goalMode === "pace" && ctx.holidays && rollup === "soma";
  const fractions = pace
    ? months.map((ym) =>
        ctx.alignN != null
          ? alignedPaceFraction(ym, ctx.alignN, ctx.holidays!)
          : paceFraction(ym, ctx.todayIso, ctx.holidays!)
      )
    : undefined;
  if (rollup === "soma") return sumMonthGoals(values, fractions);
  if (months.length === 1) {
    const v = values[0];
    return v != null && Number.isFinite(v) ? v : null;
  }
  return rollupMonths(values, rollup);
}

/** v1.2: "menor é melhor" (CAC) inverte as cores, salvo escolha explícita. */
export function goalComparisonDisplay(
  cmp: ComparisonSettings,
  direction: IndicatorDirection | null | undefined
): ComparisonSettings {
  if (cmp.invertColors != null || direction !== "menor_melhor") return cmp;
  return { ...cmp, invertColors: true };
}

/**
 * Anexa `row.__cmp[metric_<k>]` = meta de cada linha. Devolve a chave da
 * métrica comparada, ou null quando a comparação não se aplica (sem chave de
 * meta) — o chamador não anexa o metadado de comparação.
 */
export async function applyGoalComparison(
  supabase: SupabaseClient,
  rows: WidgetRow[],
  dims: Dimension[],
  metricCount: number,
  cmp: ComparisonSettings,
  period: Pick<DashboardPeriod, "from" | "to"> | null | undefined,
  ctx: GoalComparisonCtx
): Promise<string | null> {
  const metric = cmp.goalMetric?.trim();
  if (!metric || metricCount <= 0) return null;
  const idx = Math.min(
    Math.max(0, Math.floor(cmp.goalMetricIndex ?? 0)),
    metricCount - 1
  );
  const key = `metric_${idx + 1}`;
  const plan = planGoalComparison(dims);
  const resolve = goalResolver(supabase, metric);
  const periodMonths = periodGoalMonths(period, ctx.todayIso);
  const fixed = fixedGoalScope(cmp);
  await Promise.all(
    rows.map(async (r) => {
      let value: number | null = null;
      if (!plan.unsupported) {
        const months =
          plan.timeIdx >= 0
            ? bucketGoalMonths(
                dims[plan.timeIdx]!.transform ?? "none",
                r[`dim_${plan.timeIdx + 1}`]
              )
            : periodMonths;
        let scope: ScopeRef | null = fixed;
        if (plan.respIdx >= 0) {
          const id = r[`dim_${plan.respIdx + 1}`];
          scope = id ? { scope: "responsible", responsibleId: String(id) } : null;
        } else if (plan.opIdx >= 0) {
          const id = r[`dim_${plan.opIdx + 1}`];
          scope = id ? { scope: "operation", operationId: String(id) } : null;
        }
        if (months && scope) {
          value = await goalForMonths(resolve, scope, months, cmp, ctx);
        }
      }
      r.__cmp = { ...(r.__cmp ?? {}), [key]: value };
    })
  );
  return key;
}

/** Gráficos que desenham a linha de meta (`__goal`). */
export function drawsGoalLine(
  visualType: string,
  cmp: ComparisonSettings
): boolean {
  return (
    cmp.goalLine !== false &&
    (visualType === "barra" ||
      visualType === "barra_horizontal" ||
      visualType === "linha")
  );
}

/** Meta de um escalar (Card de fórmula): escopo fixo × meses do período. */
export async function resolveGoalComparisonTotal(
  supabase: SupabaseClient,
  cmp: ComparisonSettings,
  period: Pick<DashboardPeriod, "from" | "to"> | null | undefined,
  ctx: GoalComparisonCtx
): Promise<number | null | undefined> {
  const metric = cmp.goalMetric?.trim();
  if (!metric) return undefined;
  const resolve = goalResolver(supabase, metric);
  return goalForMonths(
    resolve,
    fixedGoalScope(cmp),
    periodGoalMonths(period, ctx.todayIso),
    cmp,
    ctx
  );
}

/**
 * v1.2: regra do INDICADOR da chave (rollup/direção) — `indicators` pela RLS
 * do cliente. Chave sem indicador (métrica só do registry) ⇒ padrões (soma,
 * maior é melhor). Falha degrada para os padrões, nunca derruba o widget.
 */
export async function loadGoalIndicatorRule(
  supabase: SupabaseClient,
  key: string
): Promise<{ rollup: IndicatorRollup | null; direction: IndicatorDirection | null }> {
  try {
    const { data, error } = await supabase
      .from("indicators")
      .select("rollup, direction")
      .eq("key", key)
      .limit(1)
      .maybeSingle();
    if (error || !data) return { rollup: null, direction: null };
    const rollup = ["soma", "ultimo", "media", "nenhum"].includes(String(data.rollup))
      ? (data.rollup as IndicatorRollup)
      : null;
    const direction =
      data.direction === "menor_melhor" || data.direction === "maior_melhor"
        ? (data.direction as IndicatorDirection)
        : null;
    return { rollup, direction };
  } catch {
    return { rollup: null, direction: null };
  }
}
