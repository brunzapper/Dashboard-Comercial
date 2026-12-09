// Versão: 2.8 | Data: 17/09/2026
// v2.8 (17/09/2026): CORREÇÃO — validateCondAggRefs nunca recolheu o
//   MANUAL_GROUP no allowlist de topo, embora a v2.7 abaixo afirme que sim.
//   Toda fórmula que citasse um número digitado (o `CONTAGEM / [# Emails
//   replied]` que motivou o recurso) era recusada no SAVE com a mensagem
//   "só pode aparecer dentro de SOMASE/CONT.SE/MÉDIASE" — em todos os call
//   sites: widget calculado, métrica ad-hoc, Nota e o validador do servidor.
//   O set passou a chamar-se `perQueryValues` porque é isso que ele guarda:
//   meta e Base manual, os dois VALORES por consulta.
// v2.7 (17/09/2026): operandos da BASE MANUAL — ref `manual:<chave>` (0142)
//   vira a soma dos lançamentos DIGITADOS que caem no recorte. Ao contrário do
//   `meta:` (v2.5), ele NÃO é abaixado para const: entra como CHAVE DE BASIS,
//   lida direto do ctx como o `aggif:`. A diferença é deliberada — foldBasis é
//   aditivo, e aditivo é exatamente o que uma QUANTIDADE quer (o total do
//   trimestre é a soma dos meses); uma meta não pode somar, um número de
//   e-mails enviados pode. Quem resolve o valor é o engine
//   (lib/manual-base/*), nunca o RPC: `manual:` jamais vira métrica de
//   run_widget_query, e por isso todo laço que chama basisMetric precisa
//   ramificar por isManualBasisKey antes — do mesmo jeito que já ramifica por
//   isCondBasisKey.
// v2.6 (01/08/2026): operando monetário de recorte VAZIO vale 0, não null —
//   rawTotal de MoneyBreakdown sem moedas devolve a identidade aditiva, como
//   o `?? 0` do aggregate e o caminho convertido (.brl, que já dava 0). Antes,
//   uma perna escopada legitimamente vazia (ex.: @vendas_site de um AE sem
//   venda no site) virava operando ausente e derrubava a fórmula INTEIRA para
//   null — zerava o realizado da Remuneração Variável e os cards fórmula por
//   pessoa, sem erro registrado. null segue reservado a operando AUSENTE
//   (chave não resolvida / consulta que falhou).
// v2.5 (31/07/2026): operandos de META — ref `meta:<chave>` (registry
//   goal_metrics) vira o VALOR da meta global do período da consulta. É
//   ABAIXADO para token const pré-resolvido (lowerGoalOperands, molde do
//   zeroing v2.4) nos choke points do engine/runCalculatedWidget — NUNCA via
//   basis (foldBasis é aditivo: meta em basis somaria nos subtotais) e nunca
//   RPC. Meta ausente ⇒ ref mantido (ctx null ⇒ "—", nunca 0 fabricado).
//   GOAL_GROUP entra no allowlist de topo de validateCondAggRefs (fora de
//   SOMASE ok; dentro segue rejeitado pelas mensagens existentes) — desde a
//   v2.7 o MANUAL_GROUP compartilha esse allowlist, pelo mesmo motivo.
// v2.4 (24/07/2026): zeroing de operandos de fonte-IRMÃ p/ o branch multi-perna
//   do engine (zeroSiblingScopedOperands/zeroSiblingScopesInFields/
//   siblingScopedBasisKeys) — cada perna de sub-base exibe só a PRÓPRIA
//   contribuição; sum/count → literal 0, avg → (0/0)=null, min/max intactos.
// v2.3 (19/07/2026): operandos com ESCOPO DE FONTE — ref `agg:<agg>:<campo>@<fonte>`
//   agrega SÓ as linhas daquela fonte. Em runtime o ref é ABAIXADO
//   (lowerSourceScopedOperands, nos mesmos choke points do expandAggFormula)
//   para a chave condicional `aggif:` já existente, com o predicado da fonte
//   (record_type =, + filtro da sub quando expressável) — reaproveita TODO o
//   caminho das agregações condicionais; nada muda nos RPCs (invariantes 1/9/10).
//   Ref bare (sem @) segue significando "todo o universo em escopo" (compat).
// v2.2 (19/07/2026): aninhamento de agregados — um campo 'calculado_agg' pode
//   referenciar outro por ref plano custom:<key> (grupo AGG_NESTED_GROUP /
//   aggNestedOperandRefs). resolveCalcMetric EXPANDE a fórmula em runtime
//   (expandAggFormula: o ref vira a fórmula aninhada entre parênteses), então
//   basisKeysFor/evalCalcMoney/foldBasis seguem operando só sobre agg:*/aggif:
//   — nada muda nos RPCs. validateCondAggRefs aceita o ref aninhado fora de
//   SOMASE/CONT.SE/MÉDIASE (dentro continua proibido: args são estruturais).
// v2.1 (15/07/2026): ResolvedCalcMetric.percent — resultado percentual (campo
//   calculado_agg com show_as_percent ou Metric.resultPercent do ad-hoc).
// Métricas calculadas de AGREGADOS: fórmulas cujos operandos são agregações de
// registros (refs agg:sum|avg|count:<campo>), usáveis como métrica normal de
// widget — avaliadas por grupo (linha do RPC), subtotal e Total geral.
//
// Conceito central — "basis": subtotal de uma razão não é a soma da coluna, é a
// fórmula reavaliada sobre os operandos do escopo. Como média não é combinável
// por soma, toda fórmula é reduzida a uma base canônica só de somas/contagens:
//   agg:sum:f   → basis 'sum:f'
//   agg:count:f → basis 'count:f'   (agg:count:* → 'count:*')
//   agg:avg:f   → basis 'sum:f' E 'count:f' (avg = sum/count em qualquer nível)
// Cada linha (grupo) carrega sua basis em WidgetRow.__calcOps; subtotais fundem
// as basis (foldBasis) e reavaliam (evalCalcMoney) — exato em todos os níveis,
// inclusive Total geral.
//
// Moeda (v2.0, 14/07/2026): operandos monetários carregam um MoneyBreakdown
// (soma por moeda + convertido p/ Real pela taxa do período de cada registro)
// no lugar do número cru. Regra: moedas diferentes nunca operam entre si —
//  - modo automático ('inherit'): recorte com UMA moeda → avalia as somas cruas
//    e o resultado preserva essa moeda; misturou → avalia sobre os valores
//    convertidos (.brl) e o resultado é BRL.
//  - modo fixo: tudo já na moeda fixa → cru; senão avalia em BRL e converte o
//    RESULTADO para a moeda fixa pela taxa do período do dashboard (fixedRate,
//    pré-computada no servidor — o client não tem as taxas).
//  - sem moeda: soma crua (número puro, comportamento v1).
// Basis numérica (payload antigo / degradação sem a consulta auxiliar) continua
// funcionando: opera nos números crus como na v1.
//
// Módulo puro/client-safe: importado pelo engine (server), pela página do
// dashboard (RSC) e pelos componentes de tabela (client).
import {
  condAggKey,
  evalCondition,
  evaluateFormula,
  formulaCondAggInfo,
  formulaRefs,
  type AggCondition,
  type Formula,
  type FormulaCmpOp,
  type FormulaToken,
} from "@/lib/records/formulas";
import {
  BUILTIN_SOURCES,
  fieldAppliesToSource,
  recordTypeOf,
  rootSources,
  sourcePredicate,
  type SourceDef,
  type SourceKey,
} from "@/lib/sources";
import { expandAggFormula } from "@/lib/records/formula-deps";
import {
  allCondOperands,
  type CustomCondField,
} from "@/lib/records/cond-operands";
import {
  allDateOperands,
  TODAY_REF,
  type CustomDateField,
} from "@/lib/records/date-operands";
import { isPercentField, type FieldDefinition } from "@/lib/records/types";
import {
  MANUAL_GROUP,
  isManualBasisKey,
  manualRef,
  manualScopedRef,
  parseManualOperand,
  parseManualRef,
  type ManualSeries,
} from "@/lib/manual-base/types";
import {
  EMPTY_MANUAL_AXIS_CATALOG,
  isBuiltinManualFamily,
  manualResidualLabel,
  type ManualAxisCatalog,
} from "@/lib/manual-base/families";
import type { RefOption } from "@/lib/records/date-operands";
import {
  foldBreakdowns,
  resolveCurrencyCode,
  resolveFieldMoney,
  type MoneyBreakdown,
} from "./currency";
import type { Aggregation, FilterOp, Metric, WidgetFilter } from "./types";
import { isOrFilter, makeOrFilter, orAlternatives } from "./or-filter";

// Sentinela de Metric.field para a métrica calculada ad-hoc (fórmula guardada na
// própria métrica). Nunca é enviado ao RPC.
export const CALC_METRIC_FIELD = "calc:formula";

// agg:<sum|avg|count>:<field>[@<fonte>]. field pode conter ':' (ex.:
// custom:forecast); por isso o tipo de agregação vem PRIMEIRO e o field é o
// resto. O sufixo opcional `@<fonte>` (v2.3) é o ESCOPO DE FONTE do operando —
// split no ÚLTIMO '@' (keys de fonte/campo são slugs, '@' não ocorre nelas).
// Ausente => operando sem escopo (todo o universo em escopo do widget/métrica).
export function parseAggRef(ref: string): {
  agg: Aggregation;
  field: string;
  source?: SourceKey;
} {
  const rest = ref.slice("agg:".length);
  const idx = rest.indexOf(":");
  const agg = (idx === -1 ? rest : rest.slice(0, idx)) as Aggregation;
  let field = idx === -1 ? "*" : rest.slice(idx + 1);
  const at = field.lastIndexOf("@");
  if (at === -1) return { agg, field };
  const source = field.slice(at + 1);
  field = field.slice(0, at);
  return source ? { agg, field, source } : { agg, field };
}

// --- Abaixamento dos operandos com escopo de fonte (v2.3) ---------------------
// Um ref `agg:<agg>:<campo>@<fonte>` vira, em runtime, a chave condicional
// `aggif:` cujo predicado é o da FONTE: `record_type = <rt>` (raiz) mais o
// filtro da sub-fonte quando expressável como `[Coluna] op literal`. Assim o
// operando cai no MESMO caminho das agregações condicionais (consulta extra com
// filtros anexados; fold aditivo exato em subtotais) — os RPCs ficam intocados.

// Operadores de WidgetFilter expressáveis como condição `[Coluna] op literal`.
// eq_ci/neq_ci (normalizados) mapeiam p/ =/<> — o condFilters reemite eq_ci/
// neq_ci p/ texto, então o round-trip é consistente.
const SCOPE_FILTER_OPS: Partial<Record<FilterOp, FormulaCmpOp>> = {
  eq: "=",
  neq: "<>",
  gt: ">",
  gte: ">=",
  lt: "<",
  lte: "<=",
  eq_ci: "=",
  neq_ci: "<>",
};

function scalarValue(v: unknown): v is string | number | boolean {
  return (
    typeof v === "string" || typeof v === "number" || typeof v === "boolean"
  );
}

/**
 * Predicado de escopo de uma fonte como AggCondition[] — ou null quando o
 * filtro da sub-fonte usa operador não expressável (`ilike`/desconhecido):
 * melhor operando ausente ("—") do que recorte silenciosamente mais largo que
 * a sub. Desde 20/07/2026, `in` (lista de escalares) e `is_null`/`not_null`
 * também são expressáveis (a consulta auxiliar os aplica como filtros do RPC).
 */
export function sourceScopeConds(
  key: SourceKey,
  sources: SourceDef[] = BUILTIN_SOURCES
): AggCondition[] | null {
  const conds: AggCondition[] = [
    { ref: "record_type", op: "=", value: recordTypeOf(key, sources) },
  ];
  for (const f of sourcePredicate(key, sources)) {
    // Grupo OU (0158, desde 08/12/2026): vira UMA condição `or` com as
    // alternativas — a consulta auxiliar a devolve ao RPC como o mesmo grupo
    // `@or` que ele já achata. Alternativa não expressável derruba o operando
    // inteiro ("—"), nunca um recorte mais largo que a sub.
    if (isOrFilter(f)) {
      const alts = orAlternatives(f).map(scopeFilterCond);
      if (alts.length === 0 || alts.some((a) => a == null)) return null;
      conds.push({ ref: f.field, op: "or", any: alts as AggCondition[] });
      continue;
    }
    const c = scopeFilterCond(f);
    if (!c) return null;
    conds.push(c);
  }
  return conds;
}

// Uma condição comum do filtro da sub como AggCondition (null = não
// expressável: `ilike`/operador desconhecido/valor não escalar).
function scopeFilterCond(f: WidgetFilter): AggCondition | null {
  if (f.op === "in") {
    const list = Array.isArray(f.value) ? f.value.filter(scalarValue) : null;
    if (!list || list.length === 0) return null;
    return { ref: f.field, op: "in", value: list };
  }
  if (f.op === "is_null" || f.op === "not_null") {
    return { ref: f.field, op: f.op };
  }
  const op = SCOPE_FILTER_OPS[f.op];
  const v = f.value;
  if (!op || !scalarValue(v)) return null;
  return { ref: f.field, op, value: v };
}

/** Condições "folha" (alternativas dos grupos OU inclusas) — p/ quem só
 *  precisa saber quais colunas as condições tocam. */
export function leafConds(conds: AggCondition[]): AggCondition[] {
  return conds.flatMap((c) => (c.op === "or" ? (c.any ?? []) : [c]));
}

/**
 * Abaixa os operandos com escopo de fonte da fórmula (refs `agg:…@<fonte>`)
 * para chaves condicionais `aggif:` (tokens de campo com a chave como ref;
 * `avg` vira `( sum / count )` — reusa a guarda de divisão por zero do
 * avaliador). Fórmula sem escopo retorna o MESMO objeto (fast path). Rodar nos
 * choke points, logo após expandAggFormula (resolveCalcMetric /
 * runCalculatedWidget); como no expand, `source` (texto) é descartado —
 * transiente de runtime, o round-trip do editor usa a fórmula persistida.
 */
export function lowerSourceScopedOperands(
  formula: Formula,
  sources: SourceDef[] = BUILTIN_SOURCES
): Formula {
  const scoped = (t: FormulaToken): boolean =>
    t.kind === "field" &&
    t.ref.startsWith("agg:") &&
    parseAggRef(t.ref).source != null;
  if (!formula.tokens.some(scoped)) return formula;
  const tokens: FormulaToken[] = [];
  for (const t of formula.tokens) {
    if (!scoped(t) || t.kind !== "field") {
      tokens.push(t);
      continue;
    }
    const { agg, field, source } = parseAggRef(t.ref);
    const conds = source ? sourceScopeConds(source, sources) : null;
    // Sem predicado expressável, ou agregação fora de sum/count/avg (min/max não
    // têm forma condicional): mantém o ref com escopo — basisKeysFor/buildCtx o
    // resolvem para null (operando ausente), nunca para a basis SEM escopo.
    if (!conds || (agg !== "sum" && agg !== "count" && agg !== "avg")) {
      tokens.push(t);
      continue;
    }
    // `scope` na chave (20/07/2026): a aux deste spec aplica período/
    // correspondências pela PRÓPRIA fonte do escopo (data da sub) — specs
    // idênticos com escopos diferentes não podem colidir na mesma basis.
    if (agg === "avg") {
      tokens.push({ kind: "lparen" });
      tokens.push({
        kind: "field",
        ref: condAggKey({ agg: "sum", field, conds, scope: source }),
      });
      tokens.push({ kind: "op", op: "/" });
      tokens.push({
        kind: "field",
        ref: condAggKey({ agg: "count", field, conds, scope: source }),
      });
      tokens.push({ kind: "rparen" });
    } else {
      tokens.push({
        kind: "field",
        ref: condAggKey({ agg, field, conds, scope: source }),
      });
    }
  }
  return { tokens };
}

// --- Pernas de sub-base × operandos escopados (24/07/2026) -------------------
// No branch multi-perna do engine (2+ subs da mesma pai / conviver), cada perna
// deve exibir a PRÓPRIA contribuição. Um operando escopado numa fonte-IRMÃ
// (outra perna de linha do MESMO widget) contaria as linhas dela de novo em
// toda perna — a coluna "por Base" viraria o total global repetido. Antes de
// recursar, o engine ZERA esses operandos na fórmula: sum/count viram literal 0
// (identidade aditiva — `count@a + count@b` na perna `a` = só `count@a`);
// avg vira `( 0 / 0 )` (null pela guarda de /0 do avaliador — média de irmã
// ausente nunca vira 0 falso); min/max ficam (não têm forma condicional e já
// avaliam null). O escopo da PRÓPRIA perna permanece (coincide com o universo).

const zeroableAgg = (agg: Aggregation): agg is "sum" | "count" | "avg" =>
  agg === "sum" || agg === "count" || agg === "avg";

function siblingScopeOf(
  t: FormulaToken,
  siblings: ReadonlySet<string>
): { agg: Aggregation } | null {
  if (t.kind !== "field") return null;
  if (t.ref.startsWith("agg:")) {
    const { agg, source } = parseAggRef(t.ref);
    return source && siblings.has(source) ? { agg } : null;
  }
  if (t.ref.startsWith("aggif:")) {
    // Forma JÁ abaixada (só sum/count — o avg abaixa para sum/count em par).
    const cond = parseCondBasisKey(t.ref);
    return cond?.scope && siblings.has(cond.scope)
      ? { agg: cond.metric.agg }
      : null;
  }
  return null;
}

/**
 * Zera na fórmula (persistida OU já abaixada) os operandos cujo escopo é uma
 * fonte-irmã de `siblings`. Fast path: nenhum token afetado → o MESMO objeto.
 * Como no lowering, `source` (texto) do Formula é descartado — transiente de
 * runtime; o round-trip do editor usa a fórmula persistida.
 */
export function zeroSiblingScopedOperands(
  formula: Formula,
  siblings: ReadonlySet<string>
): Formula {
  const affected = (t: FormulaToken): boolean => {
    const hit = siblingScopeOf(t, siblings);
    return hit != null && zeroableAgg(hit.agg);
  };
  if (!formula.tokens.some(affected)) return formula;
  const tokens: FormulaToken[] = [];
  for (const t of formula.tokens) {
    if (!affected(t)) {
      tokens.push(t);
      continue;
    }
    const { agg } = siblingScopeOf(t, siblings)!;
    if (agg === "avg") {
      tokens.push({ kind: "lparen" });
      tokens.push({ kind: "const", value: 0 });
      tokens.push({ kind: "op", op: "/" });
      tokens.push({ kind: "const", value: 0 });
      tokens.push({ kind: "rparen" });
    } else {
      tokens.push({ kind: "const", value: 0 });
    }
  }
  return { tokens };
}

/**
 * Defs 'calculado_agg' com a fórmula zerada para as irmãs — cobre operando
 * escopado ANINHADO (métrica `custom:` expande a fórmula do campo via
 * expandAggFormula, que lê estas defs). Sem def afetada, devolve o MESMO array.
 */
export function zeroSiblingScopesInFields(
  fields: FieldDefinition[],
  siblings: ReadonlySet<string>
): FieldDefinition[] {
  let changed = false;
  const out = fields.map((f) => {
    if (f.data_type !== "calculado_agg" || !f.formula) return f;
    const zeroed = zeroSiblingScopedOperands(f.formula, siblings);
    if (zeroed === f.formula) return f;
    changed = true;
    return { ...f, formula: zeroed };
  });
  return changed ? out : fields;
}

/**
 * Chaves de basis da fórmula RESOLVIDA original (expandida + abaixada) cujo
 * escopo é uma fonte-irmã — alvo do backfill `0` nas linhas de cada perna: o
 * resultado externo carrega a fórmula ORIGINAL, então o re-eval client-side
 * (células/subtotais via foldBasis) precisa encontrar essas chaves na basis
 * (0 na perna; o fold entre pernas soma as contribuições complementares).
 */
export function siblingScopedBasisKeys(
  formula: Formula,
  siblings: ReadonlySet<string>
): BasisKey[] {
  return basisKeysFor(formula).filter((k) => {
    const scope = parseCondBasisKey(k)?.scope;
    return scope != null && siblings.has(scope);
  });
}

// ===== Operandos de META (`meta:<chave>`, 31/07/2026) =====
// O valor da meta GLOBAL do período da consulta (goals.target via resolveGoal)
// entra na fórmula como CONSTANTE pré-resolvida: o caller (engine /
// runCalculatedWidget) resolve as chaves e chama lowerGoalOperands ANTES da
// avaliação — o const embutido viaja na fórmula resolvida (WidgetData) e o
// re-eval de subtotais no cliente funciona de graça, sem somar a meta (fold
// aditivo fica intocado porque meta: nunca entra na basis).

export const GOAL_OPERAND_PREFIX = "meta:";
// Papel igual aos COND_AGG_*_GROUP: validateCondAggRefs deriva o conjunto do
// catálogo — nunca lista paralela.
export const GOAL_GROUP = "Metas";
// Mesma regra de chave do registry (lib/metas/metrics.ts).
const GOAL_KEY_RE = /^[a-z0-9_]{1,40}$/;

/** Chave da métrica de meta de um ref `meta:<chave>` válido, ou null. */
export function parseGoalRef(ref: string): string | null {
  if (!ref.startsWith(GOAL_OPERAND_PREFIX)) return null;
  const key = ref.slice(GOAL_OPERAND_PREFIX.length);
  return GOAL_KEY_RE.test(key) ? key : null;
}

/** Chaves `meta:` da fórmula (dedup) — rodar sobre a fórmula EXPANDIDA
 *  (calculado_agg aninhado pode embutir operandos de meta). */
export function goalOperandKeys(formula: Formula): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const ref of formulaRefs(formula)) {
    const key = parseGoalRef(ref);
    if (key && !seen.has(key)) {
      seen.add(key);
      out.push(key);
    }
  }
  return out;
}

/**
 * Abaixa os operandos `meta:` para token const com o valor pré-resolvido.
 * Valor null/ausente MANTÉM o ref (buildCtx → null → "—" — meta não cadastrada
 * nunca vira 0). Fast path: nenhum token de meta ⇒ o MESMO objeto.
 */
export function lowerGoalOperands(
  formula: Formula,
  values: Record<string, number | null | undefined>
): Formula {
  const loweredValue = (t: FormulaToken): number | null => {
    if (t.kind !== "field") return null;
    const key = parseGoalRef(t.ref);
    if (!key) return null;
    const v = values[key];
    return typeof v === "number" && Number.isFinite(v) ? v : null;
  };
  if (!formula.tokens.some((t) => loweredValue(t) != null)) return formula;
  const tokens: FormulaToken[] = formula.tokens.map((t) => {
    const v = loweredValue(t);
    return v == null ? t : { kind: "const", value: v };
  });
  return { tokens };
}

/** Operandos de meta do catálogo agregado — um por métrica do registry. */
export function goalOperandRefs(
  goalMetrics: { key: string; label: string }[]
): RefOption[] {
  return goalMetrics.map((m) => ({
    ref: `${GOAL_OPERAND_PREFIX}${m.key}`,
    label: `Meta: ${m.label}`,
    group: GOAL_GROUP,
  }));
}

// ===== Operandos da BASE MANUAL (`manual:<chave>`, 17/09/2026) =====
// Ver o cabeçalho do arquivo: ao contrário do `meta:`, estes NÃO são abaixados
// para const — são chave de basis, porque somar é a semântica certa para uma
// quantidade digitada. `isManualBasisKey`/`parseManualRef` vivem em
// lib/manual-base/types.ts (módulo puro, sem dependência de widgets) e são
// reexportados aqui porque os consumidores do engine já importam deste módulo
// o par `isCondBasisKey`/`basisMetric` que precisam ramificar junto.
export { isManualBasisKey, parseManualOperand, parseManualRef };

/**
 * Os REFS `manual:` da fórmula (dedup) — rodar sobre a fórmula EXPANDIDA.
 *
 * Devolve o REF INTEIRO, não a chave do dado: desde a 0143 um operando pode
 * carregar ESCOPO DE MEMBRO (`manual:x@canal=ligacao`), e o ref é também a
 * chave de basis. Colapsar para a chave faria "ligações ÷ e-mails" ler o mesmo
 * número nas duas pernas.
 */
export function manualOperandKeys(formula: Formula): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const ref of formulaRefs(formula)) {
    if (parseManualRef(ref) && !seen.has(ref)) {
      seen.add(ref);
      out.push(ref);
    }
  }
  return out;
}

/**
 * Operandos da Base manual no catálogo agregado: um por DADO cadastrado, mais
 * um por (dado × família DECLARADA × membro) — o ESCOPO DE MEMBRO da 0143.
 *
 * Por que os escopados TÊM de sair daqui: `validateCondAggRefs` monta o
 * allowlist `perQueryValues` PERCORRENDO o catálogo. Um operando ofertado na
 * UI e ausente aqui é aceito pelo editor e RECUSADO no save, com a mensagem
 * enganosa de "só dentro de SOMASE" — foi exatamente o furo da v2.8.
 *
 * As famílias EMBUTIDAS (`responsavel`/`operacao`) ficam FORA da emissão de
 * propósito: os membros delas são os responsáveis e as operações vivos, o que
 * daria dezenas de operandos por dado, e um card de um responsável só já se faz
 * com o filtro `responsible_id` que existe desde sempre.
 */
export function manualOperandRefs(
  series: ManualSeries[],
  axes: ManualAxisCatalog = EMPTY_MANUAL_AXIS_CATALOG
): RefOption[] {
  const out: RefOption[] = [];
  for (const s of series) {
    out.push({ ref: manualRef(s.key), label: s.label, group: MANUAL_GROUP });
    for (const famKey of axes.declarations[s.id] ?? []) {
      if (isBuiltinManualFamily(famKey)) continue;
      const fam = axes.families.find((f) => f.key === famKey);
      if (!fam) continue;
      const members = axes.members
        .filter((m) => m.family_id === fam.id)
        .slice()
        .sort((a, b) => a.sort_order - b.sort_order);
      for (const m of members) {
        out.push({
          ref: manualScopedRef(s.key, fam.key, m.key),
          label: `${s.label} · ${fam.label}: ${m.label}`,
          group: MANUAL_GROUP,
        });
      }
      // O RESIDUAL é um grupo como qualquer outro — deixá-lo de fora tornaria
      // impossível escrever "os 50 sem responsável direto" numa fórmula.
      out.push({
        ref: manualScopedRef(s.key, fam.key, null),
        label: `${s.label} · ${manualResidualLabel(fam.label)}`,
        group: MANUAL_GROUP,
      });
    }
  }
  return out;
}

// Chave de basis: 'sum:<field>' | 'count:<field>' | 'count:*'. Operando
// monetário carrega um MoneyBreakdown (soma por moeda + .brl convertido); os
// demais (contagens, campos numéricos, payload antigo) são números.
export type BasisKey = string;
export type BasisValues = Record<BasisKey, number | null | MoneyBreakdown>;

function isMoneyBreakdown(v: unknown): v is MoneyBreakdown {
  return (
    v != null &&
    typeof v === "object" &&
    "perCurrency" in (v as Record<string, unknown>)
  );
}

// Soma crua (misturando moedas) de um detalhamento. Recorte VAZIO (a aux
// rodou e não achou linha) é identidade aditiva — 0, como o `?? 0` do
// aggregate e o caminho convertido (.brl): null aqui viraria "operando
// ausente" e derrubaria a fórmula inteira por causa de uma perna
// legitimamente sem registros (v2.6).
function rawTotal(bd: MoneyBreakdown): number {
  return Object.keys(bd.perCurrency).reduce((s, c) => s + bd.perCurrency[c], 0);
}

/** O campo de um operando de basis é monetário? (value/mrr ou custom moeda/calc-moeda.) */
export function isMoneyOperandField(
  field: string,
  fieldByKey: Map<string, FieldDefinition>
): boolean {
  if (field === "value" || field === "mrr") return true;
  if (field.startsWith("custom:")) {
    const f = fieldByKey.get(field.slice(7));
    return f ? resolveFieldMoney(f).isMoney : false;
  }
  return false;
}

/** Chaves de basis (somas/contagens canônicas) que a fórmula precisa. Inclui
 * as chaves CONDICIONAIS ("aggif:...") de SOMASE/CONT.SE/MÉDIASE — e, desde a
 * v2.3, chaves `aggif:` que aparecem como REF de token (operandos com escopo de
 * fonte já abaixados por lowerSourceScopedOperands). */
export function basisKeysFor(formula: Formula): BasisKey[] {
  const keys = new Set<BasisKey>();
  for (const ref of formulaRefs(formula)) {
    if (ref.startsWith("aggif:")) {
      keys.add(ref);
      continue;
    }
    // Base manual (0142): a chave É o ref. Quem a preenche é o engine, com os
    // lançamentos do recorte — nunca o RPC. `basisMetric` JAMAIS pode receber
    // uma destas (viraria uma coluna inexistente em run_widget_query), por
    // isso todo consumidor ramifica por isManualBasisKey.
    if (parseManualRef(ref)) {
      keys.add(ref);
      continue;
    }
    if (!ref.startsWith("agg:")) continue;
    const { agg, field, source } = parseAggRef(ref);
    // Ref com escopo NÃO abaixado (predicado de sub inexpressável / caminho sem
    // lowering): nunca cair na basis SEM escopo — operando ausente.
    if (source) continue;
    if (agg === "sum") keys.add(`sum:${field}`);
    else if (agg === "count") keys.add(`count:${field}`);
    else if (agg === "avg") {
      keys.add(`sum:${field}`);
      keys.add(`count:${field}`);
    }
  }
  for (const spec of formulaCondAggInfo(formula).specs) keys.add(condAggKey(spec));
  return [...keys];
}

/** Métrica (para o RPC) que computa uma chave de basis. Chave condicional
 * (aggif:) devolve a métrica alvo — mas o chamador PRECISA ramificar por
 * isCondBasisKey e aplicar também os filtros (parseCondBasisKey().conds). */
export function basisMetric(key: BasisKey): Metric {
  const cond = parseCondBasisKey(key);
  if (cond) return cond.metric;
  const idx = key.indexOf(":");
  const agg = key.slice(0, idx) as Aggregation;
  return { field: key.slice(idx + 1), agg };
}

// --- Chaves de basis condicionais (SOMASE/CONT.SE/MÉDIASE) --------------------
// Uma chave "aggif:..." (ver condAggKey em lib/records/formulas.ts) representa
// uma soma/contagem RESTRITA a registros que satisfazem condições fixas. Como a
// condição é constante por chave, o fold aditivo de foldBasis continua exato em
// subtotais/Total geral. A resolução acontece por consulta SQL extra (filtros
// anexados) ou, nos caminhos client-side, filtrando os registros do grupo.

export function isCondBasisKey(key: BasisKey): boolean {
  return key.startsWith("aggif:");
}

export function parseCondBasisKey(
  key: BasisKey
): { metric: Metric; conds: AggCondition[]; scope?: string } | null {
  if (!isCondBasisKey(key)) return null;
  try {
    const [agg, field, conds, scope] = JSON.parse(
      key.slice("aggif:".length)
    ) as [
      "sum" | "count",
      string,
      [string, AggCondition["op"], unknown][],
      string | undefined, // scope (operando escopado; ausente = SOMASE etc.)
    ];
    const decode = ([ref, op, value]: [
      string,
      AggCondition["op"],
      unknown,
    ]): AggCondition =>
      op === "or"
        ? {
            ref,
            op,
            any: (Array.isArray(value) ? value : []).map((t) =>
              decode(t as [string, AggCondition["op"], unknown])
            ),
          }
        : {
            ref,
            op,
            ...(value == null && (op === "is_null" || op === "not_null")
              ? {}
              : { value: value as AggCondition["value"] }),
          };
    return {
      metric: { field, agg },
      conds: conds.map(decode),
      ...(typeof scope === "string" && scope ? { scope } : {}),
    };
  } catch {
    return null;
  }
}

// Ordenação com literal de TEXTO (uso real: datas ISO — lexicográfico =
// cronológico): comparação de texto plain do RPC.
const TEXT_ORDER_OPS: Record<FormulaCmpOp, FilterOp> = {
  "=": "eq_ci",
  "<>": "neq_ci",
  "<": "lt",
  ">": "gt",
  "<=": "lte",
  ">=": "gte",
};

// Literal NUMÉRICO: comparação numérica com cast seguro no RPC (0050).
const NUM_OPS: Record<FormulaCmpOp, FilterOp> = {
  "=": "eq_num",
  "<>": "neq_num",
  "<": "lt_num",
  ">": "gt_num",
  "<=": "lte_num",
  ">=": "gte_num",
};

/** Condições → filtros do RPC (anexados aos filtros do widget), com a MESMA
 * semântica do SE() via operadores normalizados da migração 0050: literal
 * numérico → *_num (comparação numérica, cast seguro); texto/booleano em
 * `=`/`<>` → eq_ci/neq_ci (trim + minúsculas + booleanos canonizados + null ≡
 * ''; booleano serializado "true"/"false"). Ordenação com literal de texto
 * (datas ISO) segue a comparação de texto plain. */
export function condFilters(conds: AggCondition[]): WidgetFilter[] {
  return conds.map((c): WidgetFilter => {
    // Grupo OU do filtro da sub: volta ao RPC como o MESMO `@or` (0158).
    if (c.op === "or") return makeOrFilter(condFilters(c.any ?? []));
    // Ops estendidos (predicado de sub-fonte em operando escopado): passam
    // direto — o RPC já aceita `in` (lista) e `is_null`/`not_null`.
    if (c.op === "in") {
      return {
        field: c.ref,
        op: "in",
        value: Array.isArray(c.value) ? c.value : [c.value],
      };
    }
    if (c.op === "is_null" || c.op === "not_null") {
      return { field: c.ref, op: c.op };
    }
    if (typeof c.value === "number") {
      return { field: c.ref, op: NUM_OPS[c.op], value: c.value };
    }
    return {
      field: c.ref,
      op: TEXT_ORDER_OPS[c.op],
      value: typeof c.value === "boolean" ? String(c.value) : c.value,
    };
  });
}

/**
 * Predicado client-side das condições — usado nos caminhos que agregam
 * registros em JS (Agrupar período, tabela de registros). Delegado ao
 * evalCondition do avaliador: semântica IDÊNTICA ao SE() por construção
 * (normalização de texto, booleanos, null ≡ '', números como número). O RPC
 * espelha via os operadores normalizados (0050).
 */
export function recordMatchesConds(
  raw: (ref: string) => unknown,
  conds: AggCondition[]
): boolean {
  return conds.every((c) => {
    if (c.op === "or") {
      return (c.any ?? []).some((a) => recordMatchesConds(raw, [a]));
    }
    // Ops estendidos (não existem no SE()): espelho local do RPC —
    // `in` = igualdade textual exata com a lista; null nunca casa.
    if (c.op === "in") {
      const v = raw(c.ref);
      if (v == null) return false;
      const list = Array.isArray(c.value) ? c.value : [c.value];
      return list.map(String).includes(String(v));
    }
    if (c.op === "is_null") return raw(c.ref) == null;
    if (c.op === "not_null") return raw(c.ref) != null;
    return evalCondition(raw(c.ref), c.op, c.value as string | number | boolean);
  });
}

/**
 * Funde basis de várias linhas (subtotal/Total geral): detalhamentos monetários
 * fundem por foldBreakdowns; números somam ignorando null; chave sem nenhum
 * valor → null (operando ausente). Mistura número/detalhamento na mesma chave
 * (payload antigo + novo): o detalhamento prevalece.
 */
export function foldBasis(
  list: (BasisValues | undefined)[]
): BasisValues {
  const out: BasisValues = {};
  for (const basis of list) {
    if (!basis) continue;
    for (const [k, v] of Object.entries(basis)) {
      if (isMoneyBreakdown(v)) {
        const prev = out[k];
        out[k] = foldBreakdowns([isMoneyBreakdown(prev) ? prev : undefined, v]);
        continue;
      }
      if (typeof v !== "number" || !Number.isFinite(v)) {
        if (!(k in out)) out[k] = null;
        continue;
      }
      const prev = out[k];
      if (isMoneyBreakdown(prev)) continue; // detalhamento prevalece
      out[k] = (typeof prev === "number" ? prev : 0) + v;
    }
  }
  return out;
}

// Como formatar/converter o resultado de uma métrica calculada de agregados.
export type CalcCurrencyMode = "none" | "auto" | "fixed";

export interface CalcMoneyMeta {
  mode: CalcCurrencyMode;
  code?: string | null; // moeda fixa (mode 'fixed')
  // R$ por 1 unidade de `code` (taxa do período do dashboard), pré-computada no
  // servidor — converte o RESULTADO BRL→fixa quando os operandos misturaram
  // moedas. null/ausente = sem taxa (o resultado misto permanece em BRL).
  fixedRate?: number | null;
  allowNegative?: boolean;
}

/**
 * Avalia a fórmula sobre uma basis com moeda: monta ctx ref→número (avg =
 * sum/count; count 0 ⇒ null, nunca divisão por zero) e delega ao avaliador
 * compartilhado. Operando monetário (MoneyBreakdown):
 *  - recorte com UMA moeda (ou já na moeda fixa) → soma crua; resultado nessa moeda;
 *  - moedas misturadas → usa o convertido (.brl); resultado em BRL (modo fixo
 *    converte o resultado BRL→fixa via meta.fixedRate).
 * Retorna também a moeda do resultado (null = número puro).
 */
export function evalCalcMoney(
  formula: Formula,
  basis: BasisValues,
  meta: CalcMoneyMeta,
  // Basis do período de comparação (ANTERIOR/VARPCT/VARABS), por base. As
  // chaves são as MESMAS da basis principal, resolvidas sob os filtros do
  // período de comparação (ver lib/widgets/formula-metric.ts).
  cmpBasis?: Partial<Record<"anterior" | "ano", BasisValues>>
): { value: number | null; currency: string | null } {
  // Moedas presentes nos operandos monetários do recorte — INCLUINDO os do
  // período de comparação (os dois lados precisam operar na mesma moeda).
  const codes = new Set<string>();
  const allBasis = [basis, cmpBasis?.anterior, cmpBasis?.ano].filter(
    (b): b is BasisValues => b != null
  );
  for (const key of basisKeysFor(formula)) {
    for (const b of allBasis) {
      const v = b[key];
      if (isMoneyBreakdown(v)) {
        for (const c of Object.keys(v.perCurrency)) codes.add(c);
      }
    }
  }
  const fixed = meta.mode === "fixed" ? resolveCurrencyCode(meta.code) : null;
  // Representação dos operandos monetários: crua (uma moeda só — preservada) ou
  // convertida p/ Real (misturou; moedas diferentes nunca operam entre si).
  // Modo 'none' (número puro) mantém a soma crua da v1.
  const useRaw =
    meta.mode === "none" ||
    codes.size === 0 ||
    (codes.size === 1 && (!fixed || codes.has(fixed)));
  const operand = (
    v: number | null | MoneyBreakdown | undefined
  ): number | null => {
    if (v == null) return null;
    if (isMoneyBreakdown(v)) return useRaw ? rawTotal(v) : v.brl;
    return typeof v === "number" && Number.isFinite(v) ? v : null;
  };
  const buildCtx = (b: BasisValues): Record<string, number | null> => {
    const ctx: Record<string, number | null> = {};
    for (const ref of formulaRefs(formula)) {
      if (ref.startsWith("aggif:")) {
        // Operando com escopo de fonte abaixado (v2.3): a chave condicional É o
        // ref do token — lê a basis diretamente.
        ctx[ref] = operand(b[ref]);
        continue;
      }
      if (parseManualRef(ref)) {
        // A chave de basis é o próprio ref (molde do aggif: acima).
        ctx[ref] = operand(b[ref]);
        continue;
      }
      if (!ref.startsWith("agg:")) {
        ctx[ref] = null; // ref desconhecida (ex.: table:* legada) → operando ausente
        continue;
      }
      const { agg, field, source } = parseAggRef(ref);
      if (source) {
        ctx[ref] = null; // escopo não abaixado → ausente (nunca a basis sem escopo)
        continue;
      }
      if (agg === "sum") ctx[ref] = operand(b[`sum:${field}`]);
      else if (agg === "count") ctx[ref] = operand(b[`count:${field}`]);
      else {
        const sum = operand(b[`sum:${field}`]);
        const count = operand(b[`count:${field}`]);
        ctx[ref] = sum != null && count != null && count > 0 ? sum / count : null;
      }
    }
    // Agregações condicionais: o avaliador lê ctx[chave] diretamente (a chave
    // canônica é recomputada do AST em evalNode). Chave sem valor → null.
    for (const spec of formulaCondAggInfo(formula).specs) {
      const key = condAggKey(spec);
      ctx[key] = operand(b[key]);
    }
    return ctx;
  };
  const ctx = buildCtx(basis);
  const cmpCtxs =
    cmpBasis && (cmpBasis.anterior || cmpBasis.ano)
      ? {
          ...(cmpBasis.anterior ? { anterior: buildCtx(cmpBasis.anterior) } : {}),
          ...(cmpBasis.ano ? { ano: buildCtx(cmpBasis.ano) } : {}),
        }
      : undefined;
  const raw = evaluateFormula(formula, ctx, undefined, cmpCtxs);
  let value = typeof raw === "number" && Number.isFinite(raw) ? raw : null;
  let currency: string | null = null;
  if (meta.mode === "fixed" && fixed) {
    if (useRaw || value == null) {
      currency = fixed;
    } else {
      const rate = fixed === "BRL" ? 1 : meta.fixedRate;
      if (rate != null && Number.isFinite(rate) && rate > 0) {
        value = value / rate;
        currency = fixed;
      } else {
        currency = "BRL"; // sem taxa p/ a moeda fixa: mantém o Real
      }
    }
  } else if (meta.mode === "auto") {
    currency = codes.size === 1 ? [...codes][0] : codes.size > 1 ? "BRL" : null;
  }
  if (value != null && value < 0 && meta.allowNegative === false) value = 0;
  return { value, currency };
}

/** A métrica é calculada de agregados? (ad-hoc ou campo 'calculado_agg'.) */
export function isCalcMetric(
  m: Metric,
  fieldByKey: Map<string, FieldDefinition>
): boolean {
  if (m.calc || m.field === CALC_METRIC_FIELD || m.formula) return true;
  if (!m.field.startsWith("custom:")) return false;
  return fieldByKey.get(m.field.slice(7))?.data_type === "calculado_agg";
}

export interface ResolvedCalcMetric {
  formula: Formula | null; // null = campo deletado/sem fórmula → avalia p/ "—"
  // 'auto' preserva a moeda dos operandos (misturou → BRL); 'fixed' converte
  // para `code`; 'none' = número puro.
  mode: CalcCurrencyMode;
  code: string | null; // moeda fixa (mode 'fixed')
  allowNegative: boolean;
  // Exibição percentual (15/07/2026): resultado exibe ×100 + "%" (só quando o
  // resultado é número puro — nunca junto de moeda). Aplicado na formatação,
  // depois da avaliação; evalCalcMoney não muda.
  percent: boolean;
}

/** Resolve fórmula/moeda da métrica calculada (ad-hoc ou reutilizável). A
 * fórmula devolvida já vem com o aninhamento de agregados EXPANDIDO
 * (expandAggFormula) e os operandos com escopo de fonte ABAIXADOS
 * (lowerSourceScopedOperands) — todos os consumidores (basisKeysFor,
 * evalCalcMoney, fold de subtotais) enxergam só refs `agg:` e `aggif:`.
 * `sources` = catálogo de fontes; o default (builtins) resolve fontes raiz
 * (builtin e dinâmicas, por identidade) — só sub-fontes exigem o catálogo vivo. */
export function resolveCalcMetric(
  m: Metric,
  fieldByKey: Map<string, FieldDefinition>,
  sources: SourceDef[] = BUILTIN_SOURCES
): ResolvedCalcMetric {
  const expand = (f: Formula): Formula =>
    lowerSourceScopedOperands(
      expandAggFormula(f, (k) => fieldByKey.get(k)),
      sources
    );
  if (m.formula && m.formula.tokens.length > 0) {
    // Ad-hoc: `resultCurrency` passa a ser conversão REAL para a moeda (antes
    // era só rótulo de exibição) — consistente com o modo fixo dos campos.
    return {
      formula: expand(m.formula),
      mode: m.resultCurrency ? "fixed" : "none",
      code: m.resultCurrency ? resolveCurrencyCode(m.resultCurrency) : null,
      allowNegative: true,
      percent: Boolean(m.resultPercent) && !m.resultCurrency,
    };
  }
  const def = m.field.startsWith("custom:")
    ? fieldByKey.get(m.field.slice(7))
    : undefined;
  if (
    !def ||
    def.data_type !== "calculado_agg" ||
    !def.formula ||
    def.formula.tokens.length === 0
  ) {
    return {
      formula: null,
      mode: "none",
      code: null,
      allowNegative: true,
      percent: false,
    };
  }
  return {
    formula: expand(def.formula),
    mode:
      def.currency_mode === "fixed"
        ? "fixed"
        : def.currency_mode === "inherit"
          ? "auto"
          : "none",
    code:
      def.currency_mode === "fixed"
        ? resolveCurrencyCode(def.currency_code)
        : null,
    allowNegative: def.allow_negative !== false,
    percent: isPercentField(def),
  };
}

/**
 * Catálogo de operandos de agregação (FormulaBuilder/FormulaTextEditor):
 * contagem de registros + Σ/Média de cada campo numérico + Contagem de cada
 * campo "contável" (registros com o campo preenchido — inclui datas). A contagem
 * por campo (`agg:count:<campo>`) vira `count(custom_fields ->> 'key')` no RPC,
 * que só conta não-nulos — habilita razões como reunião→venda
 * (Contagem(Data da assinatura) ÷ Contagem(Data Reunião)). Compartilhado entre o
 * construtor de widgets e a página /campos.
 */
export function aggOperandRefs(
  numericFields: { field: string; label: string }[],
  countableFields: { field: string; label: string }[] = []
): RefOption[] {
  return [
    { ref: "agg:count:*", label: "Contagem de registros", group: "Registros" },
    ...countableFields.map((f) => ({
      ref: `agg:count:${f.field}`,
      label: `Contagem de ${f.label}`,
      group: "Registros",
    })),
    ...numericFields.flatMap((f) => [
      { ref: `agg:sum:${f.field}`, label: `Σ ${f.label}`, group: "Registros" },
      {
        ref: `agg:avg:${f.field}`,
        label: `Média ${f.label}`,
        group: "Registros",
      },
    ]),
  ];
}

// Item de campo p/ os operandos com escopo de fonte: `appliesTo` (record_types)
// decide sob quais fontes o campo é oferecido (ausente/vazio = todas).
export interface ScopedAggField {
  field: string;
  label: string;
  appliesTo?: string[] | null;
}

/**
 * Operandos de agregação COM ESCOPO DE FONTE (v2.3): para cada fonte RAIZ do
 * catálogo, uma variante `agg:<agg>:<campo>@<fonte>` de cada operando de
 * aggOperandRefs cujo campo se aplica à fonte. O rótulo é ÚNICO e load-bearing
 * (`… · <rótulo curto da fonte>`) — round-trip texto⇄tokens e validação do
 * servidor casam por ele, então editores e servidor DEVEM usar o MESMO catálogo
 * de fontes (loadSources). `chips`/`sourceHint` já saem preenchidos — NÃO
 * passar por decorateRefOptions (o strip de `agg:` não enxerga o `@fonte`;
 * decorate ignora refs fora do catálogo de campos, então é inofensivo).
 */
export function sourceScopedAggOperandRefs(
  numericFields: ScopedAggField[],
  countableFields: ScopedAggField[] = [],
  sources: SourceDef[] = BUILTIN_SOURCES
): RefOption[] {
  const out: RefOption[] = [];
  // Raízes E sub-fontes (20/07/2026): o escopo por sub é abaixável desde que o
  // predicado use ops expressáveis (eq/neq/desigualdades/in/is_null/not_null;
  // ver sourceScopeConds) — sub com `ilike` continua ofertada e degrada p/
  // operando ausente com aviso do validador. Rótulo curto da sub é ÚNICO no
  // catálogo (mesma regra load-bearing das raízes).
  const scopables = [
    ...rootSources(sources),
    ...sources.filter((s) => s.parentKey),
  ];
  for (const src of scopables) {
    const applies = (f: ScopedAggField): boolean =>
      fieldAppliesToSource(f.appliesTo ?? null, src.key, sources);
    const group = `Registros · ${src.shortLabel}`;
    const push = (ref: string, label: string) =>
      out.push({
        ref,
        label: `${label} · ${src.shortLabel}`,
        group,
        chips: [src.key],
        sourceHint: src.shortLabel,
      });
    push(`agg:count:*@${src.key}`, "Contagem de registros");
    for (const f of countableFields.filter(applies)) {
      push(`agg:count:${f.field}@${src.key}`, `Contagem de ${f.label}`);
    }
    for (const f of numericFields.filter(applies)) {
      push(`agg:sum:${f.field}@${src.key}`, `Σ ${f.label}`);
      push(`agg:avg:${f.field}@${src.key}`, `Média ${f.label}`);
    }
  }
  return out;
}

// Grupos dos operandos extras de SOMASE/CONT.SE/MÉDIASE no catálogo agregado —
// usados para derivar os conjuntos de validação (validateCondAggRefs) do mesmo
// catálogo que o editor mostra, sem lista paralela.
export const COND_AGG_TARGET_GROUP = "Campos (SOMASE/MÉDIASE)";
export const COND_AGG_COND_GROUP = "Condições (SOMASE/CONT.SE)";

// Grupo dos campos 'calculado_agg' referenciáveis por OUTRO 'calculado_agg'
// (aninhamento de agregados, 19/07/2026). Mesmo papel dos grupos acima:
// validateCondAggRefs deriva o conjunto de refs aninhados válidos do catálogo.
export const AGG_NESTED_GROUP = "Calculados (totais)";

/**
 * Operandos de ANINHAMENTO de agregados: cada campo 'calculado_agg' vira um
 * ref plano `custom:<key>` (um agregado não tem Σ/Média de si — o valor JÁ é
 * o resultado da fórmula no recorte). Em runtime o engine expande o ref para a
 * fórmula do campo entre parênteses (expandAggFormula via resolveCalcMetric /
 * runCalculatedWidget) — nada é materializado. O chamador exclui o próprio
 * campo em edição + dependentes transitivos (ciclo). Compartilhado entre a
 * página /campos e a validação do servidor.
 */
export function aggNestedOperandRefs(
  fields: { field_key: string; label: string }[]
): RefOption[] {
  return fields.map((f) => ({
    ref: `custom:${f.field_key}`,
    label: f.label,
    group: AGG_NESTED_GROUP,
  }));
}

/**
 * Operandos extras que fórmulas AGREGADAS ganham com SOMASE/CONT.SE/MÉDIASE:
 * campos numéricos CRUS (alvo do 1º argumento — diferente dos agg:*, que já
 * chegam agregados; também valem como coluna de condição, ex.:
 * CONT.SE([Valor] > 1000)) e colunas de condição — texto/seleção/booleano +
 * datas, do próprio registro E do registro CASADO (match:<fonte>:<ref> —
 * 19/07/2026: o loop de filtro dos RPCs já resolve match:/unified: via
 * _widget_match_expr/_widget_unified_expr, então a exclusão da v1 era só
 * escopo). `unifiedCondFields` (unified:<key> de texto/seleção/data) entra
 * quando o chamador tem as correspondências. "Data atual" segue FORA (today
 * não é coluna no banco — o filtro SQL não o conhece; ver a mensagem dedicada
 * em validateCondAggRefs). A condição sempre compara com um literal, ex.:
 * [Etapa] = "Ganho". Compartilhado entre os editores e a validação do servidor.
 */
export function condAggOperandRefs(
  rawNumericFields: { field: string; label: string }[],
  customCondFields: CustomCondField[],
  customDateFields: CustomDateField[],
  sources: SourceDef[] = BUILTIN_SOURCES,
  unifiedCondFields: { field: string; label: string }[] = []
): RefOption[] {
  return [
    ...rawNumericFields.map((f) => ({
      ref: f.field,
      label: f.label,
      group: COND_AGG_TARGET_GROUP,
    })),
    ...allCondOperands(customCondFields, sources).map((o) => ({
      ref: o.ref,
      label: o.label,
      group: COND_AGG_COND_GROUP,
    })),
    ...allDateOperands(customDateFields, sources).map((o) => ({
      ref: o.ref,
      label: o.label,
      group: COND_AGG_COND_GROUP,
    })),
    ...unifiedCondFields.map((f) => ({
      ref: f.field,
      label: f.label,
      group: COND_AGG_COND_GROUP,
    })),
  ];
}

/**
 * Validação de COLOCAÇÃO dos refs numa fórmula agregada (roda após
 * validateFormula, que já garantiu estrutura e refs conhecidas): campo cru só
 * dentro de SOMASE/CONT.SE/MÉDIASE (fora deles o operando precisa ser
 * agregado), alvo numérico e condição sobre coluna de condição. Recebe o mesmo
 * catálogo dos editores; os conjuntos saem dos grupos de condAggOperandRefs.
 */
export function validateCondAggRefs(
  formula: Formula,
  catalog: RefOption[]
): { ok: boolean; error?: string } {
  // "Data atual" NUNCA compila em fórmula agregada: today não é coluna no
  // banco — como condição, o filtro SQL não o conhece (o RPC rejeitaria e o
  // valor degradaria para "—" SILENCIOSO). Fica no catálogo (visível/tokeniza)
  // e recebe esta mensagem dedicada em vez do genérico. (19/07/2026)
  if (formulaRefs(formula).includes(TODAY_REF)) {
    return {
      ok: false,
      error:
        '"Data atual" não funciona em fórmulas agregadas — a comparação roda no banco, que não conhece "hoje". Compare uma coluna de data com uma data fixa (ex.: [Data de fechamento] >= "2026-01-01").',
    };
  }
  const targets = new Set<string>();
  const conds = new Set<string>();
  const nested = new Set<string>();
  // v2.8 (17/09/2026): VALORES por consulta — meta (GOAL_GROUP) e número
  // digitado da Base manual (MANUAL_GROUP). O nome antigo era `goals`, e foi
  // ele que escondeu o furo: o comentário abaixo e o cabeçalho da v2.7 já
  // diziam que o operando manual valia fora de SOMASE, mas só o grupo de META
  // era recolhido aqui — toda fórmula que citasse a Base manual era REJEITADA
  // no save, com a mensagem de "só dentro de SOMASE".
  const perQueryValues = new Set<string>();
  for (const o of catalog) {
    // Campos numéricos (grupo alvo) também valem como coluna de CONDIÇÃO
    // (ex.: CONT.SE([Valor] > 1000)) — o SE() permite comparação numérica e a
    // 0050 dá os operadores *_num no RPC.
    if (o.group === COND_AGG_TARGET_GROUP) {
      targets.add(o.ref);
      conds.add(o.ref);
    } else if (o.group === COND_AGG_COND_GROUP) conds.add(o.ref);
    else if (o.group === AGG_NESTED_GROUP) nested.add(o.ref);
    else if (o.group === GOAL_GROUP || o.group === MANUAL_GROUP)
      perQueryValues.add(o.ref);
  }
  const labelOf = (ref: string) =>
    catalog.find((o) => o.ref === ref)?.label ?? ref;
  const info = formulaCondAggInfo(formula);
  for (const ref of info.plainRefs) {
    // Ref plano de 'calculado_agg' aninhado é válido FORA das funções
    // condicionais (expandido em runtime); os demais planos, não. Chave
    // `aggif:` avulsa (operando com escopo JÁ abaixado) também é agregada —
    // a validação normal roda sobre a fórmula persistida (`agg:…@fonte`), mas
    // a forma abaixada deve permanecer válida por simetria. Operando de META
    // (GOAL_GROUP) e da BASE MANUAL (MANUAL_GROUP) são VALORES por consulta —
    // válidos fora de SOMASE; dentro caem nas rejeições de alvo/condição
    // abaixo.
    if (
      !ref.startsWith("agg:") &&
      !ref.startsWith("aggif:") &&
      !nested.has(ref) &&
      !perQueryValues.has(ref)
    ) {
      return {
        ok: false,
        error: `[${labelOf(ref)}] só pode aparecer dentro de SOMASE/CONT.SE/MÉDIASE — fora deles, use os operandos agregados (Σ, Média, Contagem).`,
      };
    }
  }
  for (const ref of info.targetRefs) {
    if (!targets.has(ref)) {
      return {
        ok: false,
        error: `O 1º argumento de SOMASE/MÉDIASE deve ser um campo numérico: [${labelOf(ref)}].`,
      };
    }
  }
  for (const ref of info.condRefs) {
    if (!conds.has(ref)) {
      return {
        ok: false,
        error: `[${labelOf(ref)}] não pode ser usado em condição de SOMASE/CONT.SE (use colunas de texto/seleção/booleano, datas ou números).`,
      };
    }
  }
  return { ok: true };
}
