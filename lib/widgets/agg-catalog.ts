// Versão: 1.5 | Data: 09/12/2026
// v1.5 (09/12/2026): defsAggCatalogInput aceita as CORRESPONDÊNCIAS e inclui os
//   campos UNIFICADOS (`unified:<key>`, via buildUnifiedFields — a MESMA
//   construção do `available`) em numeric/countable/unifiedCond. Sem isso o
//   FieldForm inline do construtor ofertava "↔ -MRR-" (prévia ok) e o save do
//   campo 'calculado_agg' recusava com "Coluna desconhecida".
// v1.4 (08/12/2026): anota a BASE de cada operando custom (annotateOperandBases)
//   — rótulo repetido entre Bases resolve pela Base, nunca "Coluna ambígua".
// v1.3 (17/09/2026): operandos da BASE MANUAL (`manual:<chave>`, 0142) — o
//   registry `manualSeries` entra como campo OBRIGATÓRIO do input, pelo MESMO
//   motivo do goalMetrics na v1.2: sítio esquecido tem de ser erro de
//   compilação, nunca um save rejeitando fórmula que o editor aceitou. Sítio
//   sem organização resolvida passa [] (o operando simplesmente não é
//   ofertado); o valor é resolvido no engine, nunca no RPC.
// v1.2 (31/07/2026): operandos de META (`meta:<chave>`, grupo "Metas") — o
//   registry goal_metrics entra como campo OBRIGATÓRIO do input (typecheck
//   força TODOS os sítios a fornecê-lo: um sítio de validação sem o registry
//   rejeitaria no save fórmula válida no editor). Valor resolvido no engine
//   (lowerGoalOperands) — ver lib/widgets/calc-metrics.ts v2.5.
// Builder ÚNICO do catálogo de operandos AGREGADOS (fórmulas 'calculado_agg' e
// métricas/expressões de widget). Antes esta montagem estava copiada em SEIS
// sítios (widget-builder, fields-manager, campos/actions, quick-table-actions,
// widget-card/Nota e o viewer de snapshot) — qualquer divergência quebrava o
// round-trip texto⇄tokens (rótulo é load-bearing) ou a paridade editor⇄servidor.
// Reforça a invariante de catálogo único (docs/arquitetura.md §4.1).
//
// Duas formas de derivar o input:
// - availableAggCatalogInput: dos `available` do builder (buildAvailableFields)
//   + defs — sítios de widget (builder, Nota, quick-table, snapshot).
// - defsAggCatalogInput: das defs (field_definitions) + CORE_FIELDS + campos
//   CASADOS (match:<fonte>:<ref>, via buildMatchFields) — página /campos e
//   validação do servidor.
// Módulo puro (client+server).
// v1.1 (20/07/2026): defsAggCatalogInput passa a incluir os campos casados em
//   numeric/countable — sem isso o servidor rejeitava ("Coluna inválida na
//   fórmula: agg:*:match:…") operandos que os sítios de widget oferecem e o
//   RPC suporta (count/sum/avg sobre _widget_match_expr, 0042).
import {
  COND_DATA_TYPES,
  type CustomCondField,
} from "@/lib/records/cond-operands";
import {
  TODAY_REF,
  type CustomDateField,
  type OperandRef,
} from "@/lib/records/date-operands";
import { NUMERIC_DATA_TYPES, type DataType } from "@/lib/records/types";
import { annotateOperandBases } from "@/lib/records/operand-bases";
import { annotateBooleanOperands } from "@/lib/records/boolean-values";
import { isCoreDef } from "@/lib/records/core-defs";
import type { GoalMetricDef } from "@/lib/metas/metrics";
import type { SourceDef } from "@/lib/sources";
import type { ManualSeries } from "@/lib/manual-base/types";
import type { ManualAxisCatalog } from "@/lib/manual-base/families";
import {
  aggNestedOperandRefs,
  aggOperandRefs,
  condAggOperandRefs,
  goalOperandRefs,
  manualOperandRefs,
  sourceScopedAggOperandRefs,
  type ScopedAggField,
} from "./calc-metrics";
import {
  CORE_FIELDS,
  buildMatchFields,
  buildUnifiedFields,
  type AvailableField,
} from "./fields";
import type { Correspondence } from "@/lib/correspondences";

// Motivo exibido no seletor para "Data atual" no contexto agregado — o operando
// tokeniza mas nunca compila (mensagem dedicada em validateCondAggRefs);
// desabilitar COM explicação em vez de esconder (política de produto).
export const TODAY_IN_AGG_REASON =
  'Não funciona em fórmulas agregadas — a comparação roda no banco, que não conhece "hoje". Compare com uma data fixa (ex.: >= "2026-01-01").';

export interface AggCatalogInput {
  // Colunas numéricas (alvo de Σ/Média; também alvo/condição de SOMASE).
  numeric: ScopedAggField[];
  // Colunas contáveis (agg:count:<campo> = registros com o campo preenchido).
  countable: ScopedAggField[];
  // Campos 'calculado_agg' referenciáveis como ref plano (aninhamento) —
  // ausente/vazio = sítio sem aninhamento (Nota/quick-table/snapshot hoje).
  nested?: { field_key: string; label: string }[];
  // Colunas de condição de SOMASE/CONT.SE: custom condicionais + datas custom.
  customCond: CustomCondField[];
  customDate: CustomDateField[];
  // Condições sobre campos UNIFICADOS (o chamador tem as correspondências).
  unifiedCond?: { field: string; label: string }[];
  // Catálogo de fontes VIVO (loadSources/useSources) — escopo @fonte e casados
  // casam por rótulo de fonte; editores e servidor DEVEM usar o mesmo.
  sources: SourceDef[];
  // Registry de métricas de meta (loadGoalMetrics/useGoalMetrics) — operandos
  // `meta:<chave>`. OBRIGATÓRIO de propósito: sítio esquecido é erro de
  // compilação, nunca um save rejeitando fórmula que o editor aceitou.
  goalMetrics: GoalMetricDef[];
  // Dados da BASE MANUAL (loadManualSeries/useManualSeries) — operandos
  // `manual:<chave>`. OBRIGATÓRIO pela mesma razão do goalMetrics.
  manualSeries: ManualSeries[];
  // Eixos da BASE MANUAL (0143) — operandos com ESCOPO DE MEMBRO
  // `manual:<dado>@<familia>=<membro>`. OBRIGATÓRIO pela MESMA razão, e aqui a
  // razão morde mais: o allowlist `perQueryValues` de validateCondAggRefs é
  // montado PERCORRENDO este catálogo, então um sítio que passe eixos vazios
  // onde outro os oferta produz exatamente o furo da v2.8 — editor aceita, save
  // recusa.
  manualFamilies: ManualAxisCatalog;
}

/** Catálogo agregado completo: agg:* + variantes @fonte + aninhados + operandos
 *  de SOMASE/CONT.SE/MÉDIASE. Mesma ordem/rotulagem dos seis sítios originais. */
export function buildAggOperandCatalog(input: AggCatalogInput): OperandRef[] {
  // Escopo @fonte nunca sobre match: (o registro casado já embute a fonte).
  const noMatch = (list: ScopedAggField[]) =>
    list.filter((f) => !f.field.startsWith("match:"));
  const catalog: OperandRef[] = [
    ...aggOperandRefs(input.numeric, input.countable),
    ...sourceScopedAggOperandRefs(
      noMatch(input.numeric),
      noMatch(input.countable),
      input.sources
    ),
    ...aggNestedOperandRefs(input.nested ?? []),
    ...goalOperandRefs(input.goalMetrics),
    ...manualOperandRefs(input.manualSeries, input.manualFamilies),
    ...condAggOperandRefs(
      input.numeric,
      input.customCond,
      input.customDate,
      input.sources,
      input.unifiedCond ?? []
    ),
  ];
  // Base de cada campo custom (08/12/2026): rótulo repetido entre Bases
  // resolve pela Base, nunca "Coluna ambígua" (lib/records/operand-bases.ts).
  const appliesTo = new Map<string, string[] | null | undefined>();
  for (const f of [...input.numeric, ...input.countable]) {
    if (f.field.startsWith("custom:")) appliesTo.set(f.field.slice(7), f.appliesTo);
  }
  for (const f of [...input.customCond, ...input.customDate]) {
    if (!appliesTo.has(f.field_key)) appliesTo.set(f.field_key, f.applies_to);
  }
  // Campos Sim/Não (09/12/2026): aviso de literal que não seja true/false.
  const booleanKeys = new Set(
    input.customCond.filter((f) => f.boolean).map((f) => f.field_key)
  );
  return annotateBooleanOperands(
    annotateOperandBases(catalog, appliesTo, input.sources),
    booleanKeys
  ).map((o) =>
    o.ref === TODAY_REF ? { ...o, disabledReason: TODAY_IN_AGG_REASON } : o
  );
}

// Linha mínima de field_definitions p/ derivar o input — FieldDefinition (UI) e
// o DefRow do servidor (campos/actions.ts) são ambos atribuíveis.
export interface AggCatalogDefRow {
  field_key: string;
  label: string;
  data_type: DataType;
  applies_to?: string[] | null;
  // Linhas core (0086) chegam junto nos loaders — filtradas na entrada dos
  // derivadores (as colunas núcleo já entram por CORE_FIELDS/`available`).
  source_system?: string | null;
}

/** Input derivado dos `available` do builder (sítios de widget). `defs` fornece
 *  applies_to (escopo @fonte do custom) e as colunas de condição/data/aninhadas.
 *  `withNested` = oferecer 'calculado_agg' salvos como operando (widget-builder
 *  sim; Nota/quick-table/snapshot mantêm o comportamento atual, sem). */
export function availableAggCatalogInput(
  available: AvailableField[],
  allDefs: AggCatalogDefRow[],
  sources: SourceDef[],
  goalMetrics: GoalMetricDef[],
  manualSeries: ManualSeries[],
  manualFamilies: ManualAxisCatalog,
  opts?: { withNested?: boolean }
): AggCatalogInput {
  const defs = allDefs.filter((d) => !isCoreDef(d));
  // appliesTo decide sob quais fontes o campo ganha variante @fonte: custom usa
  // applies_to; unificado usa os record_types dos membros; núcleo vale em todas.
  const appliesToOf = (f: AvailableField): string[] | null =>
    f.field.startsWith("custom:")
      ? (defs.find((d) => d.field_key === f.field.slice(7))?.applies_to ?? null)
      : f.unifiedMembers
        ? Object.keys(f.unifiedMembers)
        : null;
  const toScoped = (list: AvailableField[]): ScopedAggField[] =>
    list.map((f) => ({
      field: f.field,
      label: f.label,
      appliesTo: appliesToOf(f),
    }));
  return {
    numeric: toScoped(available.filter((f) => f.isNumeric)),
    countable: toScoped(
      available.filter(
        (f) => (f.isNumeric || f.isDate) && !f.aggCalc && !f.displayOnly
      )
    ),
    nested: opts?.withNested
      ? defs
          .filter((d) => d.data_type === "calculado_agg")
          .map((d) => ({ field_key: d.field_key, label: d.label }))
      : [],
    customCond: defs
      .filter((d) => COND_DATA_TYPES.includes(d.data_type))
      .map((d) => ({
        field_key: d.field_key,
        label: d.label,
        applies_to: d.applies_to,
        boolean: d.data_type === "booleano",
      })),
    customDate: defs
      .filter((d) => d.data_type === "data")
      .map((d) => ({
        field_key: d.field_key,
        label: d.label,
        applies_to: d.applies_to,
      })),
    unifiedCond: available
      .filter((f) => f.unified && !f.isNumeric)
      .map((f) => ({ field: f.field, label: f.label })),
    sources,
    goalMetrics,
    manualSeries,
    manualFamilies,
  };
}

/** Input derivado das defs + CORE_FIELDS + correspondências (página /campos e
 *  servidor — sem `available`). `forbidden` = chaves
 *  proibidas como operando do campo em edição (self + dependentes transitivos);
 *  o servidor filtra aqui, a página /campos passa vazio e filtra no FieldForm
 *  (excludeKeys). */
export function defsAggCatalogInput(
  allDefs: AggCatalogDefRow[],
  sources: SourceDef[],
  goalMetrics: GoalMetricDef[],
  manualSeries: ManualSeries[],
  manualFamilies: ManualAxisCatalog,
  forbidden: Set<string> = new Set(),
  // Campos UNIFICADOS: sem eles o servidor recusaria `unified:` que os sítios
  // de widget ofertam (availableAggCatalogInput). Ausente = sítio sem
  // correspondências (validador de import da IA), que não os oferta.
  correspondences: Correspondence[] = []
): AggCatalogInput {
  const defs = allDefs.filter((d) => !isCoreDef(d));
  // MESMA construção e appliesTo (record_types dos membros) do lado widget.
  const unified = buildUnifiedFields(correspondences, sources);
  const unifiedScoped = (
    pred: (f: AvailableField) => boolean
  ): ScopedAggField[] =>
    unified.filter(pred).map((f) => ({
      field: f.field,
      label: f.label,
      appliesTo: Object.keys(f.unifiedMembers ?? {}),
    }));
  const allowed = defs.filter((d) => !forbidden.has(d.field_key));
  // Campos do registro CASADO (match:<fonte>:<ref>): MESMA construção dos
  // sítios de widget (buildMatchFields) — ref+rótulo idênticos byte a byte
  // (rótulo é load-bearing no round-trip texto⇄tokens). De TODAS as defs, não
  // só `allowed`: match: não cria aresta de dependência (refCustomKey → null)
  // e o filtro de ciclo dos editores também não os remove — servidor e UI
  // devem concordar. (buildMatchFields já pula 'calculado_agg'.)
  const match = buildMatchFields(defs, sources);
  const matchScoped = (
    pred: (f: AvailableField) => boolean
  ): ScopedAggField[] =>
    match
      .filter(pred)
      .map((f) => ({ field: f.field, label: f.label, appliesTo: null }));
  return {
    numeric: [
      ...CORE_FIELDS.filter((f) => f.isNumeric).map((f) => ({
        field: f.field,
        label: f.label,
      })),
      ...allowed
        .filter((d) => NUMERIC_DATA_TYPES.includes(d.data_type))
        .map((d) => ({
          field: `custom:${d.field_key}`,
          label: d.label,
          appliesTo: d.applies_to,
        })),
      ...unifiedScoped((f) => f.isNumeric),
      ...matchScoped((f) => f.isNumeric),
    ],
    // Contáveis: datas/numéricos do núcleo (podem ser nulos) + qualquer custom,
    // exceto 'calculado_agg' (contagem de agregado não existe — o aninhamento
    // entra como ref plano em `nested`) + casados numéricos/data — equivale ao
    // filtro do lado widget ((isNumeric||isDate) && !aggCalc && !displayOnly;
    // buildMatchFields nunca emite aggCalc/displayOnly).
    countable: [
      ...CORE_FIELDS.filter((f) => f.isNumeric || f.isDate).map((f) => ({
        field: f.field,
        label: f.label,
      })),
      ...allowed
        .filter((d) => d.data_type !== "calculado_agg")
        .map((d) => ({
          field: `custom:${d.field_key}`,
          label: d.label,
          appliesTo: d.applies_to,
        })),
      ...unifiedScoped((f) => f.isNumeric || f.isDate),
      ...matchScoped((f) => f.isNumeric || f.isDate),
    ],
    nested: allowed
      .filter((d) => d.data_type === "calculado_agg")
      .map((d) => ({ field_key: d.field_key, label: d.label })),
    customCond: allowed
      .filter((d) => COND_DATA_TYPES.includes(d.data_type))
      .map((d) => ({
        field_key: d.field_key,
        label: d.label,
        applies_to: d.applies_to,
        boolean: d.data_type === "booleano",
      })),
    customDate: allowed
      .filter((d) => d.data_type === "data")
      .map((d) => ({
        field_key: d.field_key,
        label: d.label,
        applies_to: d.applies_to,
      })),
    unifiedCond: unified
      .filter((f) => !f.isNumeric)
      .map((f) => ({ field: f.field, label: f.label })),
    sources,
    goalMetrics,
    manualSeries,
    manualFamilies,
  };
}
