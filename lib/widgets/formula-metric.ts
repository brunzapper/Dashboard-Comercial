// Versão: 4.0 | Data: 22/12/2026
// v4.0 (22/12/2026): `extraLegs` — PARCELAS com filtros e período PRÓPRIOS,
//   somadas à basis da consulta. É como a Remuneração faz um registro de outro
//   mês contar neste (lib/comp/record-routing.ts): a parcela o busca pelo id,
//   sem recorte de mês, e a basis é dobrada pelo mesmo foldAlternativeBases das
//   alternativas (tudo soma/contagem, então até razão sai exata). Metas, base
//   manual e períodos de comparação seguem sendo os da INVOCAÇÃO — a parcela só
//   traz registros. Sem parcelas, o caminho é o de antes. RPCs intocados.
// Versão: 3.9 | Data: 10/10/2026
// v3.9 (10/10/2026): filtro "Tem tarefa" (`task:`) resolvido no choke point da
//   basis (resolveTaskFilters), como no runWidget.
// v3.8 (28/09/2026): `filterAlternatives` — recorte como UNIÃO de conjuntos
//   DISJUNTOS de filtros (o filtro do RPC só faz E). A basis é resolvida uma vez
//   por alternativa (cada uma em E com `filters`) e DOBRADA por
//   foldAlternativeBases: as chaves são sum:/count:/aggif: (a média vira
//   sum+count), todas aditivas — por isso até fórmula com divisão sai exata
//   (Σnum/Σden). Chave nula em QUALQUER perna ⇒ nula (nunca soma parcial).
//   Base manual segue preenchida uma vez, depois do fold. Sem alternativas, o
//   caminho é o de antes. Primeiro consumidor: o crédito por membro da
//   Remuneração (lib/comp/engine.ts memberScopeFor). RPCs intocados.
// Versão: 3.7 | Data: 17/09/2026
// v3.7 (17/09/2026): operandos da BASE MANUAL (`manual:<chave>`, 0142) — soma
//   dos lançamentos DIGITADOS que caem no período DESTA invocação, escrita
//   direto na basis (a chave é o próprio ref). Aqui não há dimensão, então a
//   janela é o período inteiro — a MESMA função de lib/manual-base/spread.ts
//   que o engine usa por bucket. Fórmula só de operandos manuais resolve com
//   ZERO RPCs, como a de meta. `manual:` nunca vira métrica de RPC: as chaves
//   saem das listas que descem ao banco.
// Versão: 3.6 | Data: 31/07/2026
// v3.6 (31/07/2026): operando de META (`meta:<chave>`) — resolvido com o
//   período DESTA invocação (goalPeriodScope + resolveGoalOperandValues,
//   escopo global) e abaixado para const logo após o lowering de escopo;
//   fórmula só de meta vira const puro (0 RPCs). Meta ausente ⇒ "—".
// v3.5 (26/07/2026): agrupamento de responsáveis (0101) — filtros
//   responsible_id do dashboard e condições de SOMASE (pós
//   resolveFkFilterNames) expandem p/ o grupo (apelidos ∪ principal), com o
//   mesmo gate do engine (sem referência → byte-idêntico, sem consulta extra).
// v3.4 (20/07/2026): unificados por PERNA — o input troca o mapa pronto
//   (`correspondencesMap`) pelas correspondências CRUAS; o mapa passa a ser
//   montado aqui via correspondenceMapForSources(fontes efetivas da consulta,
//   catálogo). O mapa global levava o membro da sub-fonte pro coalesce da pai
//   (mesmo record_type) e alterava cálculos de widget só-pai. Os filtros
//   (segmentação/@period/sourceFilters) também passam a receber o catálogo
//   (sub-fonte resolvia sem predicado/data próprios no caminho calc).
// v3.3 (19/07/2026): aninhamento de agregados — a fórmula de entrada é
//   expandida (expandAggFormula: ref custom:<calculado_agg> → fórmula do campo
//   entre parênteses) antes de qualquer resolução. Cobre widget calculado
//   apontando p/ campo salvo, calculadora, nota, células da tabela rápida,
//   cards e o viewer público de snapshot — todos passam por aqui.
// v3.2 (15/07/2026): resultado TEXTUAL opcional — quando a fórmula usa funções
//   (SE etc.) e o valor numérico sai null, reavalia sobre a basis numérica
//   crua (rawBasis, sem MoneyBreakdown) e devolve string em `text` (booleano →
//   "Verdadeiro"/"Falso"). Usado pelo widget Nota p/ condicionais textuais.
// v3.1 (15/07/2026): filtros segmentados por fonte (applyFilterSourceTargets,
//   mesma normalização do engine) antes do @period/sourceFilters.
// Fase 3: métrica calculada no nível do DASHBOARD. O avaliador de fórmula
// (evaluateFormula) é agnóstico de contexto — aqui montamos a BASIS
// (somas/contagens canônicas; ver lib/widgets/calc-metrics.ts) resolvendo
// referências de agregação de registros:
//   - agg:<sum|avg|count>:<field> → agregação dos registros via run_widget_query
//     (field pode ser 'value'|'mrr'|'custom:<k>'|'*'; '*' com count = contagem).
// Depois chamamos evalCalcMoney(formula, basis, meta) sem tocar no avaliador.
// v2.0 (11/07/2026): removido o suporte a refs table:* (a "Tabela editável"/matriz
//   foi descontinuada). Refs table:* remanescentes de fórmulas antigas resolvem
//   para null (operando ausente → resultado null).
// v3.0 (14/07/2026): moeda preservada — operandos monetários viram MoneyBreakdown
//   (consulta auxiliar por moeda); o resultado sai com a moeda dos operandos
//   (única → preservada; misturou → BRL) ou convertido p/ a moeda fixa. Retorna
//   { value, currency }.
import type { SupabaseClient } from "@supabase/supabase-js";

import {
  goalPeriodScope,
  resolveGoalOperandValues,
} from "@/lib/metas/resolve";

import {
  evaluateFormula,
  formulaComparisonBases,
  formulaUsesFunctions,
  type AggCondition,
  type ComparisonFuncBase,
  type Formula,
} from "@/lib/records/formulas";
import { expandAggFormula } from "@/lib/records/formula-deps";
import type { FieldDefinition } from "@/lib/records/types";
import { isCoreDef } from "@/lib/records/core-defs";
import {
  correspondenceMapForSources,
  type Correspondence,
} from "@/lib/correspondences";
import {
  EMPTY_CANON,
  expandResponsibleFilters,
  filtersReferenceResponsible,
  loadResponsibleCanon,
} from "@/lib/config/responsible-canon";
import {
  BUILTIN_SOURCES,
  ignoresPeriod,
  planSourceLegs,
  recordTypeOf,
  rootSources,
  type SourceDef,
  type SourceKey,
} from "@/lib/sources";
import { loadManualBase } from "@/lib/manual-base/load";
import { splitManualCoordFilters } from "@/lib/manual-base/coord-filters";
import { resolveTaskFilters } from "@/lib/tasks/task-filter-resolve";
import { resolveManualLevel } from "@/lib/manual-base/levels";
import type { ManualEntry } from "@/lib/manual-base/types";
import { sumManualEntries } from "@/lib/manual-base/spread";
import { manualRef, parseManualRef } from "@/lib/manual-base/types";
import {
  basisKeysFor,
  basisMetric,
  condFilters,
  evalCalcMoney,
  foldBasis,
  isManualBasisKey,
  isCondBasisKey,
  isMoneyOperandField,
  goalOperandKeys,
  lowerGoalOperands,
  lowerSourceScopedOperands,
  parseCondBasisKey,
  type BasisKey,
  type BasisValues,
  type CalcMoneyMeta,
} from "./calc-metrics";
import {
  aggregate,
  aggregateMoneyBreakdowns,
  resolveFilters,
  resolveFkFilterNames,
  sourceFilters,
} from "./engine";
import { applyFilterSourceTargets } from "./filter-sources";
import { formulaScopedSources } from "./metric-sources";
import { comparisonSpec } from "./comparison";
import { resolveRate, yearQuarterOf, type CurrencyRates } from "./currency";
import {
  applyPeriodToFilters,
  patchAuxPeriodByType,
  PERIOD_FIELD_SENTINEL,
  scopedAuxPeriod,
  type DashboardPeriod,
} from "./period";
import type { Metric, WidgetFilter } from "./types";

export interface CalcInput {
  formula?: Formula | null;
  sources?: SourceKey[];
  // Catálogo de fontes (SourceDef[]) p/ abaixar operandos com escopo de fonte
  // (`agg:…@<fonte>` → aggif:). Ausente = builtins — suficiente p/ fontes raiz;
  // sub-fontes precisam do catálogo vivo (predicado da sub).
  sourceDefs?: SourceDef[];
  filters?: WidgetFilter[];
  // v3.8: recorte como UNIÃO de alternativas DISJUNTAS (cada uma em E com
  // `filters`). Contrato do caller: nenhuma linha casa duas alternativas —
  // senão ela seria contada duas vezes. Ausente/vazio = só `filters`.
  filterAlternatives?: WidgetFilter[][];
  // v4.0: parcelas somadas à consulta, cada uma com filtros e período PRÓPRIOS
  // (não herdam `filters`/`period`). Mesmo contrato das alternativas: nenhuma
  // linha pode casar a consulta E uma parcela, senão contaria duas vezes.
  extraLegs?: { filters: WidgetFilter[]; period: DashboardPeriod | null }[];
  period?: DashboardPeriod | null;
  // Correspondências CRUAS (não o mapa global): o mapa do RPC é montado aqui,
  // escopado às fontes efetivas da consulta (correspondenceMapForSources) —
  // senão o membro de uma sub-fonte entraria no coalesce da pai.
  correspondences?: Correspondence[];
  // Moeda do resultado: 'auto' preserva a moeda dos operandos (misturou → BRL);
  // 'fixed' converte p/ `code`; ausente/'none' = número puro (soma crua, v1).
  currencyMode?: "none" | "auto" | "fixed";
  currencyCode?: string | null;
  allowNegative?: boolean;
  // Insumos p/ resolver a moeda dos operandos (campos + taxas + período da taxa
  // fixa). Sem eles, tudo degrada p/ números crus.
  fields?: FieldDefinition[];
  rates?: CurrencyRates;
  conversionPeriod?: { year: number; quarter: number };
}

type ResolvedBases = {
  basis: BasisValues;
  rawBasis: Record<string, number | null>;
  cmpBasis: Partial<Record<ComparisonFuncBase, BasisValues>>;
  cmpRawBasis: Partial<Record<ComparisonFuncBase, Record<string, number | null>>>;
};

// Dobra aditiva de basis de alternativas DISJUNTAS (foldBasis soma números e
// detalhamentos por moeda). Diferente do foldBasis, chave nula (consulta que
// falhou) em QUALQUER alternativa zera a chave inteira: meia soma seria um
// realizado errado com cara de certo.
function foldAlternativeBasis<T extends BasisValues>(list: T[]): T {
  const out = foldBasis(list) as T;
  for (const b of list) {
    for (const [k, v] of Object.entries(b)) {
      if (v == null || (typeof v === "number" && !Number.isFinite(v)))
        (out as BasisValues)[k] = null;
    }
  }
  return out;
}

export function foldAlternativeBases(list: ResolvedBases[]): ResolvedBases {
  const cmpBasis: ResolvedBases["cmpBasis"] = {};
  const cmpRawBasis: ResolvedBases["cmpRawBasis"] = {};
  for (const b of Object.keys(list[0]?.cmpBasis ?? {}) as ComparisonFuncBase[]) {
    cmpBasis[b] = foldAlternativeBasis(list.map((x) => x.cmpBasis[b] ?? {}));
    cmpRawBasis[b] = foldAlternativeBasis(
      list.map((x) => x.cmpRawBasis[b] ?? {})
    ) as Record<string, number | null>;
  }
  return {
    basis: foldAlternativeBasis(list.map((x) => x.basis)),
    rawBasis: foldAlternativeBasis(list.map((x) => x.rawBasis)) as Record<
      string,
      number | null
    >,
    cmpBasis,
    cmpRawBasis,
  };
}

/**
 * Avalia a fórmula de uma métrica calculada com o contexto do dashboard.
 * Retorna { value, currency, text? }: value null se algum operando faltar /
 * divisão por zero; currency null = número puro (sem moeda); text presente
 * quando a fórmula produz string/booleano (ex.: SE(...) textual da Nota).
 */
export async function runCalculatedWidget(
  supabase: SupabaseClient,
  input: CalcInput
): Promise<{ value: number | null; currency: string | null; text?: string }> {
  if (!input.formula || input.formula.tokens.length === 0)
    return { value: null, currency: null };

  const mode = input.currencyMode ?? "none";
  // Linhas core (0086) fora do mapa por chave: refs custom:<key> nunca apontam
  // p/ coluna núcleo (blindagem no choke point — cobre todos os callers).
  const fieldByKey = new Map(
    (input.fields ?? [])
      .filter((f) => !isCoreDef(f))
      .map((f) => [f.field_key, f])
  );
  // Aninhamento de agregados (19/07/2026): expande refs custom:<calculado_agg>
  // para a fórmula do campo entre parênteses ANTES de resolver bases de
  // comparação e basis — daqui para baixo tudo opera na fórmula expandida
  // (fast path sem aninhamento devolve o mesmo objeto). Em seguida, abaixa os
  // operandos com escopo de fonte (`agg:…@<fonte>` → chave aggif:) — v2.3.
  const expanded = expandAggFormula(input.formula, (k) => fieldByKey.get(k));
  const lowered = lowerSourceScopedOperands(expanded, input.sourceDefs);
  // Operandos de META (31/07/2026): resolvidos com o período DESTA invocação
  // (o card fórmula com comparação e o comp engine chamam runCalculatedWidget
  // uma vez por período — a meta re-resolve certa de graça) e abaixados para
  // const. Meta ausente/falha ⇒ ref mantido → "—" (nunca 0). Fast path sem
  // meta: zero await extra.
  const goalKeys = goalOperandKeys(lowered);
  const formula =
    goalKeys.length === 0
      ? lowered
      : lowerGoalOperands(
          lowered,
          await resolveGoalOperandValues(
            supabase,
            goalKeys,
            goalPeriodScope(input.period, new Date())
          )
        );
  const rates = input.rates ?? {};
  const conversionPeriod = input.conversionPeriod ?? yearQuarterOf(null);

  // Fontes da CONSULTA: as do widget ∪ as dos operandos com escopo (invariante
  // 9) — sem a união, o `record_type in (...)`/@period do universo do widget
  // zeraria em silêncio um operando @fonte de fora. Widget "todas as fontes"
  // ([]) permanece sem restrição.
  const scopedSources = formulaScopedSources(expanded);
  const querySources =
    input.sources && input.sources.length > 0
      ? [...new Set([...input.sources, ...scopedSources])]
      : input.sources;

  // Fontes EFETIVAS da consulta (mesma resolução do engine): subs absorvidas
  // somem, sub avulsa é a fonte efetiva do seu record_type; "todas as fontes"
  // = raízes do catálogo. O mapa de unificados sai escopado a elas — o membro
  // da sub NÃO entra no coalesce da pai (bug do widget só-pai, v3.4).
  const catalog = input.sourceDefs ?? BUILTIN_SOURCES;
  const plan = planSourceLegs(querySources, undefined, catalog);
  const effKeys = plan.allMain
    ? rootSources(catalog).map((s) => s.key)
    : plan.mainSources;
  const correspondencesMap = correspondenceMapForSources(
    input.correspondences ?? [],
    effKeys,
    catalog
  );

  // Agrupamento de responsáveis (0101): mesmo choke point do engine — filtros
  // responsible_id expandem p/ o grupo antes de qualquer consulta. v3.8: as
  // ALTERNATIVAS (filterAlternatives) também contam; v4.0: e as parcelas.
  const respCanon =
    filtersReferenceResponsible(input.filters) ||
    (input.filterAlternatives ?? []).some((a) => filtersReferenceResponsible(a)) ||
    (input.extraLegs ?? []).some((l) => filtersReferenceResponsible(l.filters))
      ? await loadResponsibleCanon(supabase)
      : EMPTY_CANON;

  // 0143: filtro de COORDENADA (manualdim:) é da consulta INTEIRA — as
  // alternativas de membro (v3.8) nunca o carregam; ele sai de input.filters.
  const coordFilters = splitManualCoordFilters(input.filters ?? []).coords;

  // Funções ANTERIOR/VARPCT/VARABS: a MESMA basis é resolvida também sob os
  // filtros do período de comparação (bases "anterior"/"ano"; janelas ficam de
  // fora do v1 das fórmulas) e vira contexto alternativo do avaliador. Sem
  // período ativo (todo o período) → base indisponível → null ("—").
  // Período de cada base (mesmo objeto passado ao withPeriod) — insumo das
  // auxes de operandos ESCOPADOS (período pela data da fonte do escopo).
  const cmpPeriodByBase: Partial<Record<ComparisonFuncBase, DashboardPeriod>> =
    {};
  for (const b of formulaComparisonBases(formula)) {
    const spec = comparisonSpec(input.period, {
      enabled: true,
      base: b === "ano" ? "previous_year" : "previous_period",
    });
    if (!spec || !input.period) continue;
    const cmpPeriod: DashboardPeriod = {
      field: input.period.field,
      from: spec.from,
      to: spec.to,
      fieldBySource: input.period.fieldBySource,
    };
    cmpPeriodByBase[b] = cmpPeriod;
  }

  // Basis numérica via RPC agregado — é o valor final das contagens/campos
  // numéricos e o fallback cru dos monetários. Chaves condicionais (aggif: de
  // SOMASE/CONT.SE/MÉDIASE) NÃO entram na consulta principal: filtro é da
  // consulta inteira, então cada conjunto de condições vira uma consulta extra
  // com os filtros da condição anexados aos do dashboard.
  const allKeys = basisKeysFor(formula);
  // Base manual (0142): resolvida SEM banco, fora das listas que viram
  // consulta. `manual:` não é coluna de run_widget_query.
  const manualKeys = allKeys.filter(isManualBasisKey);
  const plainKeys = allKeys.filter(
    (k) => !isCondBasisKey(k) && !isManualBasisKey(k)
  );
  const condKeys = allKeys.filter(isCondBasisKey);

  // Resolve a basis (principal + bases de comparação) sob UM conjunto de
  // filtros. v3.8: com filterAlternatives roda uma vez por alternativa e as
  // basis são DOBRADAS (foldAlternativeBases) — sem alternativas, uma rodada
  // só com input.filters, exatamente como antes. v4.0: `leg` = parcela extra,
  // que roda no período DELA e fica fora das bases de comparação.
  const resolveBasisFor = async (
    filterList: WidgetFilter[],
    leg?: { period: DashboardPeriod | null }
  ) => {
    const mainPeriod = leg ? leg.period : input.period;
    // Filtro por NOME em relação (31/07/2026): resolve UMA vez, ANTES do canon
    // (nome → id principal → grupo); scopedAuxInputs é síncrona — o resolve
    // fica aqui fora e o resultado serve às pernas auxiliares também.
    // 0143: filtro de COORDENADA sai do caminho de registros ANTES de tudo —
    // mesmo split do `runWidget`. Ele é o que faz um card mostrar "500 ligações":
    // sem dimensão nenhuma na tela, o recorte por membro é a única forma de pedir
    // um número de dentro do total.
    // v3.9 (10/10/2026): filtro "Tem tarefa" → `id in (...)` (mesmo choke point
    // do runWidget; lib/tasks/task-filter-resolve.ts).
    const recordFilters = splitManualCoordFilters(
      await resolveTaskFilters(supabase, filterList)
    ).record;
    const namedFilters = await resolveFkFilterNames(
      supabase,
      resolveFilters(recordFilters)
    );
    // Segmentação por fonte antes dos filtros sintéticos (mesma ordem do engine).
    const baseFilters = applyFilterSourceTargets(
      expandResponsibleFilters(namedFilters, respCanon),
      querySources,
      catalog
    );
    const withPeriod = (p: DashboardPeriod | null | undefined): WidgetFilter[] => {
      let f = baseFilters;
      if (p) f = applyPeriodToFilters(f, p, querySources, catalog);
      return [...sourceFilters(querySources, catalog), ...f];
    };
    const filters = withPeriod(mainPeriod);

    const basis: BasisValues = {};
    // Basis numérica CRUA (antes da substituição por MoneyBreakdown): contexto
    // da reavaliação textual (evaluateFormula não entende MoneyBreakdown).
    const rawBasis: Record<string, number | null> = {};
    // Basis do período de comparação, por base (mesmas chaves da principal).
    const cmpBasis: Partial<Record<ComparisonFuncBase, BasisValues>> = {};
    const cmpRawBasis: Partial<
      Record<ComparisonFuncBase, Record<string, number | null>>
    > = {};

    // Aux de operando ESCOPADO (20/07/2026): perna SÓ da fonte do escopo —
    // período pela coluna de data DELA (scopedAuxPeriod + patch do sentinel
    // pré-sintetizado) e correspondências com o membro DELA. Mesma regra do
    // engine (computeRows.scopedAuxInputs).
    const scopedAuxInputs = (
      scope: SourceKey,
      runPeriod: DashboardPeriod | null | undefined
    ): { filters: WidgetFilter[]; corr: Record<string, string[]> } => {
      const rt = recordTypeOf(scope, catalog);
      const scopeField =
        runPeriod?.fieldBySource?.[scope] ??
        catalog.find((s) => s.key === scope)?.defaultPeriodField ??
        runPeriod?.field ??
        "source_created_at";
      let f = applyFilterSourceTargets(
        expandResponsibleFilters(namedFilters, respCanon),
        [scope],
        catalog
      );
      const p = scopedAuxPeriod(runPeriod, scope, catalog);
      if (p) f = applyPeriodToFilters(f, p, [scope], catalog);
      f = [...sourceFilters([scope], catalog), ...f];
      // Escopo que ignora o período (0116): remove o sentinela pré-sintetizado em
      // vez de patchear (mesma guarda do engine.scopedAuxInputs).
      return {
        filters: ignoresPeriod(scope, catalog)
          ? f.filter((x) => x.field !== PERIOD_FIELD_SENTINEL)
          : patchAuxPeriodByType(f, rt, scopeField),
        corr: correspondenceMapForSources(
          input.correspondences ?? [],
          [scope],
          catalog
        ),
      };
    };

    // Resolve `keys` sob `keyFilters` escrevendo nos alvos dados — a mesma rodada
    // serve a basis principal e as de comparação. `corrOverride` = mapa de
    // correspondências da aux escopada (default: o da consulta principal).
    const makeResolver =
      (target: BasisValues, rawTarget: Record<string, number | null>) =>
      async (
        keys: BasisKey[],
        keyFilters: WidgetFilter[],
        corrOverride?: Record<string, string[]>
      ) => {
        const corr = corrOverride ?? correspondencesMap;
        const metrics: Metric[] = keys.map(basisMetric);
        const values = await aggregate(supabase, metrics, keyFilters, corr);
        keys.forEach((key, i) => {
          target[key] = Number.isFinite(values[i]) ? values[i] : null;
          rawTarget[key] = Number.isFinite(values[i]) ? values[i] : null;
        });

        // Operandos monetários: detalhamento por moeda (preserva a moeda única do
        // recorte / converte p/ Real quando misturar). Aux indisponível → mantém o
        // número cru (degradação = comportamento v1).
        if (mode !== "none") {
          const moneyKeys = keys.filter(
            (key) =>
              basisMetric(key).agg === "sum" &&
              isMoneyOperandField(basisMetric(key).field, fieldByKey)
          );
          if (moneyKeys.length > 0) {
            const bds = await aggregateMoneyBreakdowns(
              supabase,
              moneyKeys.map(basisMetric),
              keyFilters,
              corr,
              fieldByKey,
              rates,
              conversionPeriod
            );
            if (bds) moneyKeys.forEach((key, i) => {
              target[key] = bds[i];
            });
          }
        }
      };

    // Enfileira as consultas (plain + condicionais) de UMA basis num conjunto de
    // filtros; usada p/ a principal e p/ cada base de comparação presente.
    const enqueueBasis = (
      jobs: Promise<void>[],
      target: BasisValues,
      rawTarget: Record<string, number | null>,
      baseFiltersFor: WidgetFilter[],
      // Período DESTA rodada (principal ou base de comparação) — insumo das
      // auxes de operandos escopados.
      runPeriod: DashboardPeriod | null | undefined,
      // Basis de comparação degrada TUDO para null em falha (widget segue sem
      // variação); a principal preserva o comportamento original (plain propaga).
      lenient: boolean
    ) => {
      const resolveKeys = makeResolver(target, rawTarget);
      if (plainKeys.length > 0) {
        const p = resolveKeys(plainKeys, baseFiltersFor);
        jobs.push(
          lenient
            ? p.catch(() => {
                for (const key of plainKeys) target[key] = null;
              })
            : p
        );
      }
      if (condKeys.length > 0) {
        // Uma consulta por conjunto distinto de condições (+ escopo — specs
        // idênticos com escopos diferentes têm auxes diferentes).
        const groups = new Map<
          string,
          { conds: AggCondition[]; keys: BasisKey[]; scope?: string }
        >();
        for (const key of condKeys) {
          const parsed = parseCondBasisKey(key);
          if (!parsed) {
            target[key] = null;
            continue;
          }
          const gk = JSON.stringify([parsed.conds, parsed.scope ?? null]);
          const g =
            groups.get(gk) ??
            ({ conds: parsed.conds, keys: [], scope: parsed.scope } as {
              conds: AggCondition[];
              keys: BasisKey[];
              scope?: string;
            });
          g.keys.push(key);
          groups.set(gk, g);
        }
        for (const g of groups.values()) {
          // Falha da consulta condicional (ex.: migração 0050 dos operadores
          // normalizados ainda não aplicada) degrada a chave para null (operando
          // ausente → "—") em vez de derrubar a página do dashboard.
          jobs.push(
            (async () => {
              // Condição sobre relação por NOME → resolve p/ UUID antes do RPC;
              // com apelidos (0101), o UUID expande para o grupo do responsável.
              let extra = await resolveFkFilterNames(
                supabase,
                condFilters(g.conds)
              );
              if (filtersReferenceResponsible(extra))
                extra = expandResponsibleFilters(
                  extra,
                  await loadResponsibleCanon(supabase)
                );
              const scoped = g.scope
                ? scopedAuxInputs(g.scope, runPeriod)
                : null;
              await resolveKeys(
                g.keys,
                [...(scoped ? scoped.filters : baseFiltersFor), ...extra],
                scoped?.corr
              );
            })().catch(() => {
              for (const key of g.keys) target[key] = null;
            })
          );
        }
      }
    };

    const jobs: Promise<void>[] = [];
    enqueueBasis(jobs, basis, rawBasis, filters, mainPeriod, false);
    for (const [b, cmpPeriod] of Object.entries(leg ? {} : cmpPeriodByBase) as [
      ComparisonFuncBase,
      DashboardPeriod,
    ][]) {
      const target: BasisValues = {};
      const rawTarget: Record<string, number | null> = {};
      cmpBasis[b] = target;
      cmpRawBasis[b] = rawTarget;
      enqueueBasis(jobs, target, rawTarget, withPeriod(cmpPeriod), cmpPeriod, true);
    }
    await Promise.all(jobs);
    return { basis, rawBasis, cmpBasis, cmpRawBasis };
  };

  const alternatives =
    input.filterAlternatives && input.filterAlternatives.length > 0
      ? input.filterAlternatives.map((alt) => [...(input.filters ?? []), ...alt])
      : null;
  const [main, legs] = await Promise.all([
    alternatives
      ? Promise.all(alternatives.map((f) => resolveBasisFor(f))).then(
          foldAlternativeBases
        )
      : resolveBasisFor(input.filters ?? []),
    Promise.all((input.extraLegs ?? []).map((l) => resolveBasisFor(l.filters, l))),
  ]);
  // A principal vem PRIMEIRO: é dela que o fold tira as bases de comparação.
  const { basis, rawBasis, cmpBasis, cmpRawBasis } =
    legs.length > 0 ? foldAlternativeBases([main, ...legs]) : main;

  // BASE MANUAL (0142): sem dimensão, a janela é o período DA INVOCAÇÃO —
  // exatamente o que o KPI/card e a expressão de célula querem. O período de
  // COMPARAÇÃO tem a janela dele: sem isto, VARPCT() compararia o número
  // manual com ele mesmo e daria sempre 0%.
  if (manualKeys.length > 0) {
    const base = await loadManualBase(supabase);
    const idByKey = new Map(base.series.map((x) => [x.key, x.id]));
    // 0143: a escolha de NÍVEL é por dado, e aqui não há dimensão nenhuma —
    // então o conjunto pedido é só o dos eixos FILTRADOS (por isso a DECLARAÇÃO
    // não é lida neste caminho: ela só importa para a família EMBUTIDA entrar no
    // nível quando existe uma dimensão de responsável/operação na tela). Sem
    // filtro, cai no nível ∅ (o total lançado à mão) ou, sem ele, soma embora a
    // família mais grossa. Resolução `null` deixa a chave AUSENTE da basis ⇒
    // "—": pedir uma família que o dado não tem é "não sei", nunca 0 (que
    // dividiria e mentiria).
    const levelBySeries = new Map<string, ManualEntry[] | null>();
    for (const key of manualKeys) {
      const chave = parseManualRef(key);
      const id = chave ? idByKey.get(chave) : undefined;
      if (!id) {
        levelBySeries.set(key, null);
        continue;
      }
      const res = resolveManualLevel(
        base.entries.filter((e) => e.series_id === id),
        { dimAxes: [], filters: coordFilters }
      );
      levelBySeries.set(key, res ? res.entries : null);
    }
    const fill = (
      target: BasisValues,
      rawTarget: Record<string, number | null>,
      p: DashboardPeriod | null | undefined
    ) => {
      for (const key of manualKeys) {
        const chave = parseManualRef(key);
        const ref = manualRef(chave ?? "");
        const levelEntries = levelBySeries.get(key);
        if (levelEntries == null) {
          delete target[ref];
          delete rawTarget[ref];
          continue;
        }
        const value = sumManualEntries(levelEntries, {
          from: p?.from ?? null,
          to: p?.to ?? null,
        });
        target[ref] = value;
        rawTarget[ref] = value;
      }
    };
    fill(basis, rawBasis, input.period);
    for (const b of Object.keys(cmpBasis) as ComparisonFuncBase[]) {
      const target = cmpBasis[b];
      const rawTarget = cmpRawBasis[b];
      if (target && rawTarget) fill(target, rawTarget, cmpPeriodByBase[b]);
    }
  }

  const meta: CalcMoneyMeta = {
    mode,
    code: input.currencyCode ?? null,
    fixedRate:
      mode === "fixed" && input.currencyCode
        ? resolveRate(
            rates,
            input.currencyCode,
            conversionPeriod.year,
            conversionPeriod.quarter
          )
        : null,
    allowNegative: input.allowNegative,
  };
  // Refs desconhecidas (table:* legadas) resolvem p/ null dentro do
  // evalCalcMoney (operando ausente). Resultado texto/booleano → value null.
  const hasCmp = Boolean(cmpBasis.anterior || cmpBasis.ano);
  const result = evalCalcMoney(
    formula,
    basis,
    meta,
    hasCmp ? cmpBasis : undefined
  );
  if (result.value == null && formulaUsesFunctions(formula)) {
    // Fórmula com funções (SE/E/OU…) pode legitimamente produzir texto ou
    // booleano — reavalia sobre a basis crua e expõe como `text`.
    try {
      const raw = evaluateFormula(
        formula,
        rawBasis,
        undefined,
        hasCmp ? cmpRawBasis : undefined
      );
      if (typeof raw === "string") return { ...result, text: raw };
      if (typeof raw === "boolean")
        return { ...result, text: raw ? "Verdadeiro" : "Falso" };
    } catch {
      // Avaliação textual é melhor-esforço: mantém o resultado numérico null.
    }
  }
  return result;
}
