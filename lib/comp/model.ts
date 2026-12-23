// Versão: 2.7 | Data: 22/12/2026
// v2.7 (22/12/2026): ADICIONAL DA COMISSÃO (`inputs.commissionExtras`). Uma
// venda trazida de outro mês entrava na base da comissão junto com as outras, e
// quem lia o demonstrativo não via que ela era uma exceção. Marcado como
// adicional, o registro sai da conta padrão do bloco (base e faixa) e vira uma
// parcela própria: quantidade dele × a taxa da faixa do mês (ou uma digitada só
// para ele), com o motivo. O engine mede cada um sozinho e guarda em
// `computed.extras`; `computeEntry` faz a conta (`commissionExtras`) e a soma ao
// total, ao lado do bônus. `overrides.commission` substitui só a conta padrão.
// Versão: 2.6 | Data: 22/12/2026
// v2.6 (22/12/2026): a COMISSÃO tem escolha própria de registros
// (`inputs.commissionRoutes` — bloco → registro → "none" | "AAAA-MM"). Mudar o
// mês de uma venda no indicador mexia também na meta e no atingimento; o pedido
// era mudar só o que se PAGA. Sem escolha, a comissão conta os mesmos registros
// do indicador, como sempre. Com escolha, o engine consulta o realizado de novo
// com a rota DELA (`commissionOriginKey`) e `computeEntry` o usa no que é
// quantidade da comissão (`commissionFactorIds`): a base e, quando a faixa sai
// do realizado, a faixa. Faixa por ATINGIMENTO segue sempre o indicador — é
// meta, não comissão.
// Versão: 2.5 | Data: 22/12/2026
// v2.5 (22/12/2026): CONTAR EM OUTRO MÊS (`inputs.moved` — indicador → registro
// → "AAAA-MM" do lançamento em que ele conta). Mora no lançamento onde a escolha
// foi feita, ao lado do `excluded`; a regra inteira (o que sai, o que entra e
// quem é afetado) é de lib/comp/record-routing.ts — este módulo só guarda o
// dado e o parseia. O parse o PRESERVA de propósito: chave desconhecida cai, e
// sem isso a próxima edição de célula da grade apagaria a escolha. Os filtros
// `id neq` (excludedRecordFilters) foram para o record-routing.
// Versão: 2.4 | Data: 28/11/2026
// v2.4 (28/11/2026): DESMARCAR volta a valer POR INDICADOR, e o DERIVADO passa
// a ser calculado pela COMPOSIÇÃO das origens. A v2.3 resolveu "a venda
// Outbound desmarcada reaparece em Totais − Outbound" tirando o registro de
// TODO indicador — e com isso ele saía também do atingimento (Totais), o que
// não era o pedido. O certo: o desmarcado sai SÓ do indicador onde se clicou,
// e o derivado lê cada origem PELO RECORTE dela, com os desmarcados DO
// DERIVADO (não os da origem) — chave `derivedOriginKey(D, O)` no
// computed.realized, que o engine consulta. Desmarcar no Outbound tira o
// registro do pagamento de 50% sem devolvê-lo ao "sem Outbound"; o override
// de uma origem também não vaza mais para o derivado. EXCLUDED_ALL_KEY ("*")
// fica só como LEGADO (valor gravado pela v2.3 = vale para todos).
// Versão: 2.3 | Data: 28/11/2026
// v2.3 (28/11/2026): DESMARCAR vale para o LANÇAMENTO inteiro. O registro
// desmarcado sai de TODOS os indicadores do membro no mês (excludedRecordIds =
// união de inputs.excluded) — desmarcar só no indicador onde se clicou fazia a
// venda Outbound sumir do Outbound e reaparecer no derivado "Totais − Outbound"
// (paga pela tabela). Gravação nova usa a chave única EXCLUDED_ALL_KEY ("*");
// chaves por fator antigas seguem lidas (entram na união). Também:
// linearOriginCoefficients — coeficientes de um derivado linear (±origens),
// que o detalhamento usa para listar os registros do derivado.
// Versão: 2.2 | Data: 27/11/2026
// v2.2 (27/11/2026): INDICADOR DERIVADO (factor.realizedFrom = "indicators").
// O realizado não vem de registros: é uma fórmula sobre o REALIZADO EFETIVO de
// outros indicadores do MESMO plano (refs comp:f:<id>:realizado), avaliada em
// computeEntry ANTES do laço dos fatores. Serve para "tudo menos X" (Totais −
// Outbound) sem filtro `neq` — que derruba as linhas com o campo VAZIO. O
// engine não consulta indicador derivado; origem null (falha/não consultada)
// deixa o derivado null — fail-closed — e o erro aparece nele. Só indicador de
// registros pode ser origem (sem cadeia de derivados, sem ciclo).
// Versão: 2.1 | Data: 27/11/2026
// v2.1 (27/11/2026): REGISTROS DESMARCADOS por lançamento
// (comp_entries.inputs.excluded — factorId → ids de registro). O engine os tira
// do realizado com um `id neq` por registro (excludedRecordFilters), na MESMA
// consulta; o detalhamento os segue listando, desmarcados e fora do Σ. É dado do
// MÊS × MEMBRO (inputs), nunca do plano: o recompute não o regrava.
// Versão: 2.0 | Data: 26/11/2026
// v2.0 (26/11/2026): META PADRÃO POR MEMBRO (factor.memberTargets — id
// CANÔNICO → alvo). Fallback de leitura entre a linha de goals do mês e o
// defaultTarget do plano; targetSource ganha "member". Ausente = byte-idêntico.
// Versão: 1.9 | Data: 01/10/2026
// v1.9 (01/10/2026): `parseUiFilter` EXPORTADO (era o parseFilter privado) —
// o catálogo de Indicadores (lib/indicators/model.ts) parseia o recorte do
// realizado pela MESMA régua (FILTER_OPS estrito), nunca uma cópia.
// Versão: 1.8 | Data: 28/09/2026
// v1.8: CRITÉRIO DE CRÉDITO POR MEMBRO (factor.memberCredit — id CANÔNICO →
// modo). Ausente = "próprio" (+ equipe), byte-idêntico ao anterior. "all" tira
// o filtro de membro (vale só o recorte do indicador), "unassigned" credita só
// os registros com o campo de crédito VAZIO e "own_and_unassigned" SOMA os
// dois. A união é resolvida no ENGINE (memberScopeFor + filterAlternatives do
// runCalculatedWidget) — RPCs intocados. Parse fail-closed no molde do
// memberTeams; rótulos únicos em MEMBER_CREDIT_LABELS.
// Versão: 1.7 | Data: 17/08/2026
// v1.7: CompDetailGrouping virou `byFactor[factorId] = { into, folded }` — o
// bloco PRINCIPAL que recebe os operandos dobrados. O shape anterior
// (`separateByFactor`, chaves com bloco próprio) tornava a engrenagem inerte
// num fator de 2 operandos: desmarcar UM deixava um sobrando (grupo de um = o
// próprio bloco) e desmarcar os dois esvaziava a lista, que o save descartava.
// Entrada com `folded` vazio cai no parse — "nada a dobrar" é o padrão, e
// guardá-la recriaria essa ambiguidade. `separateByFactor` fica só-leitura: a
// conversão mora em groupOperands, que tem a lista de operandos.
// Versão: 1.6 | Data: 01/08/2026
// v1.6: MEMÓRIA DE CÁLCULO no breakdown de comissão — CompCommissionBlockBreakdown
// ganha campos DERIVADOS na leitura (basis/basisLabel/basisMoney/triggerLabel/
// triggerMoney/memberTiersApplied); nada persiste (computed segue snapshot cru)
// e o agregado `commission`/espelho ficam intocados. Rótulos pt-BR da memória
// vivem SÓ em lib/comp/commission-label.ts (grade + my-comp-view).
// v1.5: RECORTE DO FATOR com UI (factor.filters) — parse endurecido: op
// restrito aos 10 operadores de UI de FILTER_OPS (internos eq_ci/*_num
// rejeitados), `in` normalizado p/ array de strings (string legada com
// vírgulas aceita), ops sem valor perdem o valor, `sources` por-filtro é
// DESCARTADO (factor.sources já define o universo da consulta) e teto
// MAX_FACTOR_FILTERS. O engine aplica os filtros ANTES do filtro de membro,
// na MESMA consulta (pipeline completo de runCalculatedWidget).
// v1.4: APURAÇÃO SOBRE O MÊS ANTERIOR (config.apuracao: "mes_anterior") — o
// lançamento do mês M (pagamento) apura realizado/metas/taxas sobre M-1.
// Contrato anti-dupla-conversão: year/month nas assinaturas públicas é SEMPRE
// o mês do LANÇAMENTO; o deslocamento acontece via apuracaoRef DENTRO dos
// loaders do engine (loadTargetsByMember/loadTargetRatesForConfig) e nos
// pontos únicos do recompute/saveTarget — call sites nunca passam mês já
// deslocado. Entry (period_year/month), espelho e navegação ficam em M.
// `mes_corrente` no raw é NORMALIZADO para ausência da chave (compat).
// v1.3: comissão MULTI-BLOCO (config.commissions[]; legado `commission` é
// NORMALIZADO no parse p/ um bloco id "comissao" — o tipo parseado expõe SÓ
// `commissions`), kinds de faixa pct/flat/per_unit, seleção por atingimento OU
// por realizado absoluto (tierBy), match de membro por campo do registro
// (factor.memberField — injeção é do ENGINE), alvo padrão do plano
// (factor.defaultTarget — fallback quando não há linha de goals; nunca
// gravado) e alvo em moeda estrangeira (factor.targetCurrency — convertido a
// BRL na LEITURA via targetRates resolvido pelos CALLERS; taxa ausente ⇒
// atingimento null + targetRateMissing, NUNCA 1:1). config.presetKey é a
// identidade de plano criado por preset e SOBREVIVE ao round-trip do save.
// v1.2: membros por OPERAÇÃO (memberOperationIds) — helpers puros
// resolveOperationMembers/explicitMemberIds combinam manual ∪ operações; a
// resolução opId→ids canônicos é dos CALLERS (loadOperationScopes + canon).
// Modelo PURO da remuneração variável (0112). Um plano (comp_plans.config,
// jsonb versionado — parse FAIL-CLOSED, padrão automation_rules) define
// fatores com peso %, fórmula AGREGADA (realizado computado pelo engine via
// runCalculatedWidget — nunca aqui), vínculo `metricKey` com o registry de
// metas (alvos são LINHAS de `goals`, scope 'responsible', id canônico) e,
// opcionalmente, uma fórmula LIVRE de total que compõe as MESMAS variáveis
// efetivas (sincronia total com a estrutura padrão).
// v1.1: comissão por FAIXAS de atingimento (config.commission) — % sobre uma
// base (base variável ou realizado de um fator) escolhida pelo atingimento
// EFETIVO do fator gatilho; tabela por membro (memberTiers) vence a do plano.
// O cálculo é NATIVO em computeEntry (nunca fórmula gerada — override por
// membro não caberia numa fórmula por plano) e a fórmula livre compõe via
// ref `comp:comissao` (sem soma automática, semântica do comp:bonus).
// computeEntry deriva o detalhamento NA LEITURA: efetivo = manual ?? calculado
// em cada variável — recompute regrava só o snapshot CRU (computed.realized) e
// nunca toca os overrides; editar peso/base/override atualiza tudo sem
// re-consulta. A fórmula livre avalia SÓ por evaluateFormula sobre o mapa
// `comp:*` montado aqui — nunca parser/avaliador paralelo (invariante 26).
import {
  evaluateFormula,
  formulaRefs,
  type Formula,
  type FormulaToken,
} from "@/lib/records/formulas";
import type { OperandRef } from "@/lib/records/date-operands";
import type { FilterOp, WidgetFilter } from "@/lib/widgets/types";
import { FILTER_OPS, opHasNoValue } from "@/lib/widgets/filter-ops";
import { DEFAULT_PERIOD_FIELD, type DashboardPeriod } from "@/lib/widgets/period";
import type { SourceDef } from "@/lib/sources";

// Tetos de sanidade do jsonb (a UI limita antes; o parse rejeita acima).
export const MAX_FACTORS = 12;
export const MAX_BONUSES = 20;
export const MAX_TOTAL_FORMULA_TOKENS = 200;
export const MAX_COMMISSION_TIERS = 12; // por tabela (plano ou membro)
export const MAX_COMMISSION_MEMBER_OVERRIDES = 400;
export const MAX_COMMISSION_BLOCKS = 6;
export const MAX_FACTOR_FILTERS = 12;
/** Tamanho do motivo de um adicional: ele aparece inteiro na linha do valor. */
export const MAX_EXTRA_REASON = 200;

/**
 * Critério de CRÉDITO de um membro num fator (v1.8). Ausente = "próprio": o
 * filtro clássico do memberFilterFor (+ equipe). Os demais trocam o recorte:
 *  - "all": sem filtro de membro — o membro recebe TODO o recorte do fator
 *    (valem só factor.sources/factor.filters). Ex.: gestor que ganha sobre
 *    100% do que qualquer pessoa ou canal vendeu.
 *  - "unassigned": só os registros com o campo de crédito VAZIO.
 *  - "own_and_unassigned": próprio (+ equipe) SOMADO aos registros vazios.
 */
export type CompMemberCreditMode = "all" | "unassigned" | "own_and_unassigned";

/** Rótulos pt-BR dos critérios — dono ÚNICO (editor e detalhamento). A chave
 *  "own" é a AUSÊNCIA no config (nunca gravada). */
export const MEMBER_CREDIT_LABELS = {
  own: "Próprios registros",
  own_and_unassigned: "Próprios + sem responsável",
  unassigned: "Só sem responsável",
  all: "Todo o recorte (sem critério)",
} satisfies Record<CompMemberCreditMode | "own", string>;

const MEMBER_CREDIT_MODES = new Set<string>([
  "all",
  "unassigned",
  "own_and_unassigned",
]);

export function isMemberCreditMode(v: unknown): v is CompMemberCreditMode {
  return typeof v === "string" && MEMBER_CREDIT_MODES.has(v);
}

/** Fator do plano: componente ponderado da remuneração. */
export interface CompFactor {
  id: string; // estável (chave de overrides/targets) — NUNCA regenerar no save
  label: string;
  weightPct: number; // peso literal (Σ não precisa dar 100)
  // Chave no registry goal_metrics (sync_config): os ALVOS por pessoa×mês são
  // linhas de `goals` com esta métrica — a área Metas gerencia os mesmos.
  metricKey: string;
  money: boolean; // formata alvo/realizado como R$ (senão número puro)
  formula: Formula; // fórmula AGREGADA do realizado (contexto "aggregate")
  // De onde vem o realizado (v2.2). Ausente = REGISTROS (a fórmula agregada
  // acima, consultada pelo engine). "indicators" = DERIVADO: `formula` passa a
  // ser uma fórmula de contexto "record" sobre comp:f:<id>:realizado de outros
  // indicadores NÃO derivados do plano; sources/filters/membro não se aplicam
  // (o recorte já está nos indicadores de origem).
  realizedFrom?: "indicators";
  sources: string[]; // fontes do recorte ([] = todas as fontes)
  // Recorte extra do fator (condições em E), editado no plan-editor. Só os 10
  // operadores de UI (FILTER_OPS); `in` é array de strings; `sources`
  // por-filtro não existe aqui (factor.sources define o universo). O ENGINE
  // aplica ANTES do filtro de membro, na MESMA consulta.
  filters?: WidgetFilter[];
  capPct?: number; // teto do atingimento CALCULADO (override manual ignora)
  floorPct?: number; // piso idem
  // Ref de campo (ex. "custom:sdr_reuniao") que identifica o MEMBRO no
  // registro por NOME em vez de responsible_id. A injeção do filtro (op `in`
  // com os display_names do grupo canônico do membro) é do ENGINE — aqui só o
  // contrato. Ausente = filtro responsible_id eq (comportamento clássico).
  memberField?: string;
  // EQUIPE creditada a um membro: id CANÔNICO do líder → ids dos liderados.
  // Serve à remuneração de LÍDER, cujas oportunidades ficam em nome do time —
  // sem isto o líder não casa nada e o realizado sai 0. O engine soma a equipe
  // ao próprio membro (memberFilterFor); ausência = só o próprio, como sempre.
  // Sobreposição entre líderes é INTENCIONAL: cada um é medido pela própria
  // equipe, então a mesma pessoa pode contar para dois (nada a validar).
  memberTeams?: Record<string, string[]>;
  // Critério de CRÉDITO por membro (id CANÔNICO → modo; v1.8). Ausente para
  // um membro = "próprio" (+ equipe). Ver CompMemberCreditMode.
  memberCredit?: Record<string, CompMemberCreditMode>;
  // Alvo padrão do mês quando NÃO há linha de goals p/ membro×mês (meta "por
  // sub-operação"). Fallback de LEITURA — nunca vira linha de goals; digitar
  // na célula grava um goal (override), limpar deleta e volta ao padrão.
  defaultTarget?: number;
  // Meta padrão POR MEMBRO (id CANÔNICO → alvo; v2.0). Mesma natureza do
  // defaultTarget — fallback de LEITURA, nunca vira linha de goals — só que
  // por pessoa. Precedência: goals do mês > memberTargets[membro] >
  // defaultTarget. Ausente = todos herdam o padrão do plano (byte-idêntico).
  memberTargets?: Record<string, number>;
  // Moeda em que alvo/defaultTarget são DIGITADOS (ex. "USD"). Conversão a
  // BRL acontece na LEITURA (computeEntry) pela taxa do trimestre passada
  // pelos callers (targetRates); ausente = BRL (sem conversão).
  targetCurrency?: string;
}

/** Tipo de payout de um bloco de comissão. */
export type CompTierKind = "pct" | "flat" | "per_unit";

/**
 * Faixa de um bloco. `fromPct` (nome mantido p/ compat de JSON) é o limiar
 * "a partir de" na UNIDADE do tierBy do bloco (atingimento % OU realizado
 * absoluto). kind "pct" usa `ratePct` (% sobre a base); "flat" usa `amount`
 * (R$ fixo); "per_unit" usa `amount` (R$ × realizado do fator-base).
 */
export interface CompCommissionTier {
  fromPct: number; // >= 0; estritamente crescente dentro da tabela
  ratePct?: number; // kind "pct": >= 0 (0 = faixa que zera)
  amount?: number; // kind "flat"/"per_unit": >= 0
}

/**
 * Bloco de comissão por faixas: o valor EFETIVO do gatilho (atingimento pós
 * override/cap/floor, ou realizado efetivo quando tierBy "realized") escolhe
 * a faixa (maior `fromPct` satisfeito vence, `>=`); o payout segue o kind —
 * % sobre a base (variável ou realizado EFETIVO de um fator), R$ fixo, ou R$
 * por unidade do realizado do fator-base (per_unit EXIGE basisKind "factor").
 * `memberTiers` (id CANÔNICO) substitui a tabela inteira do plano para aquele
 * membro; entrada órfã (membro fora do plano) nunca é selecionada e nunca é
 * podada no save (memberIds vazio = "todos os ativos", que muda).
 */
export interface CompCommissionBlock {
  id: string; // estável (chave de breakdown/labels) — NUNCA regenerar no save
  label?: string;
  triggerFactorId: string;
  basisKind: "base" | "factor";
  basisFactorId?: string; // obrigatório sse basisKind === "factor"
  tierBy?: "attainment" | "realized"; // default "attainment"
  kind?: CompTierKind; // default "pct"
  tiers: CompCommissionTier[]; // >= 1
  memberTiers?: Record<string, CompCommissionTier[]>;
}

/** Um fator: qual bloco RECEBE e o que foi dobrado nele. */
export interface CompFactorGrouping {
  /** Chave de basis do operando cujo bloco recebe os dobrados. */
  into: string;
  /** Chaves de basis somadas dentro do `into` (nunca vazio — ver o parse). */
  folded: string[];
}

/**
 * Apresentação do DETALHAMENTO por registro (lib/comp/detail.ts), por PLANO —
 * vale para todos os membros, porque a fórmula é do plano. Governa só o
 * AGRUPAMENTO dos blocos; o recorte de cada operando é intocado.
 *
 * `byFactor[factorId]` diz quem RECEBE (`into`) e o que entra nele (`folded`);
 * operando fora dos dois mantém bloco próprio. Fator ausente = padrão (cada
 * operando no seu bloco).
 *
 * Entrada com `folded` vazio é DESCARTADA no parse: "nada a dobrar" é o
 * padrão, e guardar a chave vazia recriaria a ambiguidade que tornou a 1ª
 * versão inerte (lista vazia lida como "sem configuração").
 *
 * `separateByFactor` é o formato LEGADO da 1ª versão (chaves com bloco
 * próprio). Só leitura: `groupOperands` o converte usando a lista de operandos
 * — que o parse não tem — para `into` = 1ª listada, `folded` = as demais.
 */
export interface CompDetailGrouping {
  byFactor: Record<string, CompFactorGrouping>;
  separateByFactor?: Record<string, string[]>;
}

export interface CompPlanConfig {
  v: 1;
  factors: CompFactor[];
  // Responsáveis (ids CANÔNICOS) inscritos; ausente/vazio = todos os ativos.
  memberIds?: string[];
  // Operações (ids de `operations`) cujos membros entram no plano: subárvore
  // VIVA de responsible_operations, canonicalizada e intersectada com os
  // ativos pelo CALLER (resolução é I/O — loadOperationScopes; o parse é
  // puro). PRESENÇA da chave ⇒ lista explícita SEMPRE (mesmo resolvendo
  // vazio — nunca cair no "todos os ativos": parceria profile-only não pode
  // inflar o plano em silêncio).
  memberOperationIds?: string[];
  // Fórmula LIVRE do total (operandos comp:*). Ausente/null = composição
  // estruturada: base × Σ(peso% × ating%) + bônus.
  totalFormula?: Formula | null;
  // Blocos de comissão por faixas (opcional; ausente/vazio = sem comissão).
  // O jsonb legado `commission` (objeto único, v1.1) é NORMALIZADO no parse
  // para um bloco `{id:"comissao", kind:"pct", tierBy:"attainment", ...}` —
  // o tipo parseado expõe SÓ esta chave.
  commissions?: CompCommissionBlock[];
  // Agrupamento dos blocos do detalhamento (engrenagem da Visão geral).
  // Ausente = cada operando em bloco próprio. Como o `presetKey`, precisa ser
  // preservado explicitamente no parse E re-emitido pelo save do editor.
  detailGrouping?: CompDetailGrouping;
  // Identidade de plano criado por PRESET (ensure-only no apply). O parse a
  // preserva explicitamente para que o round-trip do save do editor não a
  // derrube (senão o re-apply do preset duplicaria o plano).
  presetKey?: string;
  // Janela de apuração: "mes_anterior" = o lançamento do mês M calcula
  // realizado/metas/taxas sobre M-1 (paga em Julho o realizado de Junho).
  // Ausente = mês do próprio lançamento (compat; "mes_corrente" no raw é
  // normalizado para ausência). Desloca APENAS a leitura de dados — entry,
  // espelho e navegação seguem no mês de pagamento M.
  apuracao?: "mes_anterior";
  // Vigência do plano em MESES DE LANÇAMENTO ("YYYY-MM", inclusivos; qualquer
  // ponta pode faltar = aberta). Ausente = vale para todo mês (compat). É o
  // que deixa a MESMA pessoa/grupo ter planos diferentes em meses diferentes
  // (e calcular o passado por outro critério sem reescrever o presente):
  // cada plano guarda a sua config e só entra nos meses que cobre. Planos de
  // vigências que se sobrepõem são legítimos (grupos distintos).
  vigencia?: CompPlanVigencia;
}

export interface CompPlanVigencia {
  from?: string; // "YYYY-MM"
  to?: string; // "YYYY-MM"
}

const YM_RE = /^(\d{4})-(0[1-9]|1[0-2])$/;

export function isYearMonth(v: unknown): v is string {
  if (typeof v !== "string") return false;
  const m = YM_RE.exec(v);
  return m != null && Number(m[1]) >= 2000 && Number(m[1]) <= 2100;
}

/** "YYYY-MM" do lançamento (ano/mês numéricos). */
export function ymKey(year: number, month: number): string {
  return `${year}-${String(month).padStart(2, "0")}`;
}

/**
 * O plano vale no mês de LANÇAMENTO? Sem vigência = sempre. Comparação
 * lexicográfica de "YYYY-MM" (zero-padded) — correta e sem Date.
 */
export function planCoversMonth(
  config: Pick<CompPlanConfig, "vigencia"> | null | undefined,
  year: number,
  month: number
): boolean {
  const v = config?.vigencia;
  if (!v) return true;
  const k = ymKey(year, month);
  if (v.from && k < v.from) return false;
  if (v.to && k > v.to) return false;
  return true;
}

/** Texto curto da vigência ("desde 07/2026", "01/2026 a 06/2026"…); null = sem. */
export function vigenciaLabel(
  config: Pick<CompPlanConfig, "vigencia"> | null | undefined
): string | null {
  const v = config?.vigencia;
  if (!v || (!v.from && !v.to)) return null;
  const br = (ym: string) => `${ym.slice(5)}/${ym.slice(0, 4)}`;
  if (v.from && v.to) return `${br(v.from)} a ${br(v.to)}`;
  if (v.from) return `desde ${br(v.from)}`;
  return `até ${br(v.to as string)}`;
}

/** Override manual das variáveis derivadas de um fator (efetivo = manual ?? calculado). */
export interface CompFactorOverride {
  realized?: number;
  attainmentPct?: number;
  payout?: number;
}

export interface CompBonus {
  id: string;
  label: string;
  amount: number;
}

/** comp_entries.inputs — SEM targets (alvos vivem em goals). */
export interface CompEntryInputs {
  overrides: {
    factors: Record<string, CompFactorOverride>;
    commission?: number;
    total?: number;
  };
  bonuses: CompBonus[];
  note?: string;
  /**
   * Registros DESMARCADOS por indicador (factorId → ids de `records`): saem
   * SÓ daquele indicador neste lançamento. A chave EXCLUDED_ALL_KEY ("*") é
   * legado da v2.3 e vale para todos. Ausente = todos contam.
   */
  excluded?: Record<string, string[]>;
  /**
   * Registros que contam em OUTRO mês (factorId → id do registro → "AAAA-MM" do
   * lançamento em que ele conta). Fica no lançamento onde a escolha foi feita; o
   * mês de destino a enxerga lendo os lançamentos do membro no plano
   * (lib/comp/record-routing.ts). Ausente = todos contam no próprio mês.
   */
  moved?: Record<string, Record<string, string>>;
  /**
   * Escolha PRÓPRIA de uma comissão (blockId → id do registro → "none" ou o
   * "AAAA-MM" em que ele é pago). Mora no lançamento de origem, como `moved`; o
   * próprio mês da origem quer dizer "conta aqui, mesmo que o indicador diga
   * outra coisa". Registro ausente = a comissão acompanha o indicador.
   */
  commissionRoutes?: Record<string, Record<string, string>>;
  /**
   * Registros pagos como ADICIONAL de uma comissão (blockId → id do registro):
   * fora da conta padrão do bloco, em linha própria. Sempre acompanhado do
   * destino em `commissionRoutes` (é lá que está o mês em que ele é pago).
   */
  commissionExtras?: Record<string, Record<string, CompCommissionExtra>>;
}

/** O que se diz de um registro pago como adicional. */
export interface CompCommissionExtra {
  /** Por que ele é pago à parte — aparece ao lado do valor. */
  reason?: string;
  /**
   * Porcentagem (ou R$ por unidade, conforme o bloco) só deste adicional.
   * Ausente = a da faixa que a pessoa atingiu no mês em que ele é pago.
   */
  rate?: number;
}

/** Valor de `commissionRoutes` para "não é pago em mês nenhum". */
export const COMMISSION_NONE = "none";

/** Teto de registros desmarcados num lançamento. */
export const MAX_EXCLUDED_PER_FACTOR = 500;

/** Teto de registros levados para outro mês, por indicador num lançamento. */
export const MAX_MOVED_PER_FACTOR = 500;

/** Chave LEGADA de inputs.excluded (v2.3): o desmarcado vale para todo indicador. */
export const EXCLUDED_ALL_KEY = "*";

/** Desmarcados de UM indicador: os dele ∪ os legados de EXCLUDED_ALL_KEY. */
export function excludedRecordIds(
  inputs: Pick<CompEntryInputs, "excluded"> | null | undefined,
  factorId: string
): string[] {
  const ex = inputs?.excluded ?? {};
  return [...new Set([...(ex[factorId] ?? []), ...(ex[EXCLUDED_ALL_KEY] ?? [])])];
}

/**
 * Chave, em computed.realized, do realizado de uma ORIGEM como o DERIVADO a vê:
 * o recorte da origem com os desmarcados do derivado (não os da origem). O
 * "@" nunca aparece num id de fator.
 */
export function derivedOriginKey(derivedId: string, originId: string): string {
  return `${derivedId}@${originId}`;
}

/**
 * Chave, em computed.realized, do realizado de um indicador como a COMISSÃO o
 * vê (com a escolha própria dela). `originId` é o próprio indicador ou, no
 * derivado, cada origem da conta. Só existe quando a comissão tem escolha que
 * a separa do indicador; ausente = vale o realizado dele.
 */
export function commissionOriginKey(
  blockId: string,
  factorId: string,
  originId: string
): string {
  return `com:${blockId}:${factorId}@${originId}`;
}

/** Chave, em computed.errors, da falha ao ler os registros de uma comissão. */
export function commissionErrorKey(blockId: string): string {
  return `com:${blockId}`;
}

/** comp_entries.computed — snapshot CRU do recompute (nunca derivados). */
export interface CompComputedRaw {
  v: 1;
  at: string; // ISO do recompute
  realized: Record<string, number | null>; // por fator (null = sem valor)
  errors?: Record<string, string>; // falha de consulta por fator
  // Janela APURADA no recompute (mês de referência do realizado). Ausente em
  // snapshots legados — a UI deriva via apuracaoRef(config) como fallback.
  ref?: { year: number; month: number };
  // Registros pagos como adicional neste mês, cada um já medido sozinho.
  extras?: CompComputedExtra[];
}

/**
 * Um adicional como o recompute o mediu. O motivo e a taxa vêm do lançamento de
 * ORIGEM do registro (que pode ser de outro mês) e são copiados para cá: quem lê
 * o mês em que ele é pago não tem o outro lançamento à mão.
 */
export interface CompComputedExtra extends CompCommissionExtra {
  blockId: string;
  recordId: string;
  title: string;
  /** "AAAA-MM" de onde ele veio, quando não é deste lançamento. */
  from?: string;
  /** Quanto ele soma no indicador que a comissão paga; null = não deu para ler. */
  amount: number | null;
}

/** Detalhamento efetivo de um fator (derivado na leitura). */
export interface CompFactorBreakdown {
  target: number | null; // na unidade DIGITADA (targetCurrency do fator)
  realized: number | null;
  attainmentPct: number | null;
  payout: number;
  overridden: { realized: boolean; attainmentPct: boolean; payout: boolean };
  // De onde saiu o alvo: linha de goals, meta padrão do MEMBRO
  // (memberTargets), defaultTarget do plano, ou nenhum.
  targetSource: "goal" | "member" | "default" | null;
  // Alvo convertido a BRL (== target sem targetCurrency); null quando não há
  // alvo OU a taxa da moeda falta (targetRateMissing).
  targetBRL: number | null;
  // targetCurrency presente + alvo digitado + taxa ausente ⇒ true (atingimento
  // fica null — fail-closed, nunca converter 1:1).
  targetRateMissing?: boolean;
}

/** Detalhamento de UM bloco de comissão (sempre o CALCULADO — override é só na soma). */
export interface CompCommissionBlockBreakdown {
  blockId: string;
  label: string; // label do bloco ?? "Comissão N"
  value: number;
  tier: CompCommissionTier | null; // faixa satisfeita (null = nenhuma)
  triggerValue: number | null; // valor EFETIVO usado na seleção (na unidade do tierBy)
  tierBy: "attainment" | "realized";
  kind: CompTierKind;
  // Memória de cálculo (derivada na leitura — nunca persistida). `basis` é o
  // multiplicando efetivo do payout; null em kind "flat" (nada é multiplicado).
  basis: number | null;
  basisLabel: string | null; // "Base variável" | label do fator-base; null em flat
  basisMoney: boolean; // formata basis como R$ (base variável ou fator money)
  triggerLabel: string; // label do fator gatilho (fallback: id)
  triggerMoney: boolean; // tierBy "realized" com fator gatilho money ⇒ limiar/gatilho em R$
  memberTiersApplied: boolean; // a tabela de faixas do MEMBRO venceu a do plano
  // A comissão contou registros diferentes dos do indicador (escolha própria em
  // inputs.commissionRoutes), e por isso a quantidade não bate com o realizado
  // dele. Só presente quando true: quem lê o demonstrativo precisa saber.
  ownRecords?: true;
}

/**
 * Detalhamento AGREGADO da comissão (derivado na leitura). `value` = manual
 * (override da SOMA) ?? Σ dos blocos; `tier`/`triggerAttainmentPct` só quando
 * há exatamente UM bloco (senão null — o detalhe fica em commissionBlocks).
 */
export interface CompCommissionBreakdown {
  value: number; // efetivo = manual ?? calculado
  tier: CompCommissionTier | null; // faixa satisfeita (null = nenhuma/multi-bloco)
  triggerAttainmentPct: number | null; // gatilho EFETIVO (null em multi-bloco)
  overridden: boolean;
}

/** Um adicional com a conta feita (derivado na leitura). */
export interface CompCommissionExtraBreakdown extends CompComputedExtra {
  /** Nome do bloco de comissão a que ele pertence. */
  blockLabel: string;
  kind: "pct" | "per_unit";
  /** A quantidade é dinheiro? (indicador em R$) */
  amountMoney: boolean;
  /** Taxa usada: a dele ou a da faixa do mês; null = nenhuma das duas. */
  appliedRate: number | null;
  value: number;
}

/** Detalhamento efetivo da linha (responsável×mês). */
export interface CompBreakdown {
  base: number;
  byFactor: Record<string, CompFactorBreakdown>;
  factorsTotal: number;
  // Um item por bloco de config.commissions (ordem do config); vazio = sem comissão.
  commissionBlocks: CompCommissionBlockBreakdown[];
  // null = plano sem comissão (a coluna/linha não existe na UI).
  commission: CompCommissionBreakdown | null;
  // Registros pagos à parte da conta padrão da comissão; vazio = nenhum.
  commissionExtras: CompCommissionExtraBreakdown[];
  extrasTotal: number;
  bonusTotal: number;
  // null = fórmula livre presente com resultado inválido (div/0, ref ausente).
  total: number | null;
  totalOverridden: boolean;
  totalFromFormula: boolean;
  totalFormulaError: boolean;
  weightSumPct: number; // p/ o badge "Σ pesos" (sem normalização silenciosa)
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function finiteOrNull(v: unknown): number | null {
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

/** Arredondamento de dinheiro (2 casas) — só no nível payout/total. */
export function roundMoney(v: number): number {
  return Math.round((v + Number.EPSILON) * 100) / 100;
}

// Operadores aceitos no recorte do fator: SEMPRE derivado de FILTER_OPS
// (nunca lista paralela) — os internos do RPC (eq_ci/*_num/in_ci) ficam fora.
const UI_FILTER_OPS = new Set<string>(FILTER_OPS.map((o) => o.op));

const isScalar = (v: unknown): v is string | number | boolean =>
  typeof v === "string" || typeof v === "number" || typeof v === "boolean";

// v1.9 (01/10/2026): exportado como `parseUiFilter` (lib/indicators reusa).
export function parseUiFilter(raw: unknown): WidgetFilter | null {
  if (!isRecord(raw)) return null;
  const { field, op } = raw;
  if (typeof field !== "string" || field === "") return null;
  if (typeof op !== "string" || !UI_FILTER_OPS.has(op)) return null;
  const filterOp = op as FilterOp;
  // `sources` por-filtro é descartado de propósito: o universo da consulta do
  // fator é factor.sources — alvo por-filtro não acrescenta expressividade.
  if (opHasNoValue(filterOp)) return { field, op: filterOp };
  if (filterOp === "in") {
    // Array de escalares (pickers) ou string legada com vírgulas (digitação).
    const list = Array.isArray(raw.value)
      ? raw.value.every(isScalar)
        ? raw.value.map((v) => String(v).trim()).filter(Boolean)
        : null
      : typeof raw.value === "string"
        ? raw.value
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : null;
    if (!list || list.length === 0) return null;
    return { field, op: filterOp, value: list };
  }
  if (!isScalar(raw.value)) return null;
  return { field, op: filterOp, value: raw.value };
}

// Fórmula persistida: exige o shape {tokens:[...]} com tokens-objeto. A
// validação semântica (refs/estrutura) é do validateFormulaForContext no save;
// aqui só o contrato estrutural (fail-closed p/ jsonb adulterado).
function parseFormula(raw: unknown, maxTokens?: number): Formula | null {
  if (!isRecord(raw) || !Array.isArray(raw.tokens)) return null;
  if (raw.tokens.length === 0) return null;
  if (maxTokens != null && raw.tokens.length > maxTokens) return null;
  for (const t of raw.tokens) {
    if (!isRecord(t) || typeof t.kind !== "string") return null;
  }
  const out: Formula = { tokens: raw.tokens as FormulaToken[] };
  if (typeof raw.source === "string") out.source = raw.source;
  return out;
}

function parseFactor(raw: unknown): CompFactor | null {
  if (!isRecord(raw)) return null;
  const { id, label, metricKey } = raw;
  if (typeof id !== "string" || id === "") return null;
  if (typeof label !== "string" || label.trim() === "") return null;
  if (typeof metricKey !== "string" || metricKey === "") return null;
  const weightPct = finiteOrNull(raw.weightPct);
  if (weightPct == null || weightPct < 0) return null;
  const formula = parseFormula(raw.formula);
  if (!formula) return null;
  const sourcesRaw = Array.isArray(raw.sources) ? raw.sources : [];
  const sources: string[] = [];
  for (const s of sourcesRaw) {
    if (typeof s !== "string" || s === "") return null;
    sources.push(s);
  }
  const capPct = finiteOrNull(raw.capPct);
  const floorPct = finiteOrNull(raw.floorPct);
  if (capPct != null && floorPct != null && floorPct > capPct) return null;
  if (raw.memberField != null && (typeof raw.memberField !== "string" || raw.memberField === ""))
    return null;
  const defaultTarget = raw.defaultTarget != null ? finiteOrNull(raw.defaultTarget) : undefined;
  if (defaultTarget === null || (defaultTarget != null && defaultTarget < 0)) return null;
  if (
    raw.targetCurrency != null &&
    (typeof raw.targetCurrency !== "string" || !/^[A-Z]{3}$/.test(raw.targetCurrency))
  )
    return null;
  if (
    raw.realizedFrom != null &&
    raw.realizedFrom !== "records" &&
    raw.realizedFrom !== "indicators"
  )
    return null;
  const derived = raw.realizedFrom === "indicators";
  const out: CompFactor = {
    id,
    label: label.trim(),
    weightPct,
    metricKey,
    money: raw.money !== false, // default true
    formula,
    // Derivado não tem recorte próprio: sources/filters/membro são descartados
    // (o save não perpetua config sem efeito).
    sources: derived ? [] : sources,
  };
  if (derived) out.realizedFrom = "indicators";
  if (raw.filters != null) {
    if (!Array.isArray(raw.filters)) return null;
    if (raw.filters.length > MAX_FACTOR_FILTERS) return null;
    const filters: WidgetFilter[] = [];
    for (const f of raw.filters) {
      const parsed = parseUiFilter(f);
      if (!parsed) return null;
      filters.push(parsed);
    }
    if (filters.length > 0) out.filters = filters;
  }
  if (capPct != null) out.capPct = capPct;
  if (floorPct != null) out.floorPct = floorPct;
  if (typeof raw.memberField === "string" && raw.memberField !== "")
    out.memberField = raw.memberField;
  // Equipe por líder — fail-closed no molde do memberTiers: sujeira derruba o
  // config inteiro, entrada VAZIA é descartada (lista vazia lida como "sem
  // config" foi o que deixou a 1ª versão do detailGrouping inerte).
  if (raw.memberTeams != null) {
    if (!isRecord(raw.memberTeams)) return null;
    const memberTeams: Record<string, string[]> = {};
    for (const [leaderId, ids] of Object.entries(raw.memberTeams)) {
      if (typeof leaderId !== "string" || leaderId === "") return null;
      if (!Array.isArray(ids)) return null;
      const team: string[] = [];
      for (const id of ids) {
        if (typeof id !== "string" || id === "") return null;
        // O próprio líder já entra sempre; repetir só duplicaria o nome no
        // filtro. Duplicata na lista idem.
        if (id !== leaderId && !team.includes(id)) team.push(id);
      }
      if (team.length > 0) memberTeams[leaderId] = team;
    }
    if (Object.keys(memberTeams).length > 0) out.memberTeams = memberTeams;
  }
  // Critério de crédito por membro (v1.8) — mesmo molde fail-closed: modo fora
  // da whitelist derruba o config; mapa vazio é descartado.
  if (raw.memberCredit != null) {
    if (!isRecord(raw.memberCredit)) return null;
    const memberCredit: Record<string, CompMemberCreditMode> = {};
    for (const [memberId, mode] of Object.entries(raw.memberCredit)) {
      if (memberId === "" || !isMemberCreditMode(mode)) return null;
      memberCredit[memberId] = mode;
    }
    if (Object.keys(memberCredit).length > 0) out.memberCredit = memberCredit;
  }
  // Meta padrão por membro (v2.0) — molde fail-closed do memberCredit: alvo
  // não-finito/negativo derruba o config; mapa vazio é descartado.
  if (raw.memberTargets != null) {
    if (!isRecord(raw.memberTargets)) return null;
    const memberTargets: Record<string, number> = {};
    for (const [memberId, value] of Object.entries(raw.memberTargets)) {
      const n = finiteOrNull(value);
      if (memberId === "" || n == null || n < 0) return null;
      memberTargets[memberId] = n;
    }
    if (Object.keys(memberTargets).length > 0) out.memberTargets = memberTargets;
  }
  if (defaultTarget != null) out.defaultTarget = defaultTarget;
  if (typeof raw.targetCurrency === "string" && raw.targetCurrency !== "")
    out.targetCurrency = raw.targetCurrency;
  if (derived) {
    delete out.filters;
    delete out.memberField;
    delete out.memberTeams;
    delete out.memberCredit;
  }
  return out;
}

// Tabela de faixas: >= 1, fromPct >= 0 estritamente crescente (cobre
// ordenação E duplicata num só check); a coluna de valor depende do kind —
// "pct" exige ratePct >= 0, "flat"/"per_unit" exigem amount >= 0.
function parseTiers(raw: unknown, kind: CompTierKind): CompCommissionTier[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  if (raw.length > MAX_COMMISSION_TIERS) return null;
  const out: CompCommissionTier[] = [];
  let prev = -Infinity;
  for (const t of raw) {
    if (!isRecord(t)) return null;
    const fromPct = finiteOrNull(t.fromPct);
    if (fromPct == null || fromPct < 0 || fromPct <= prev) return null;
    prev = fromPct;
    if (kind === "pct") {
      const ratePct = finiteOrNull(t.ratePct);
      if (ratePct == null || ratePct < 0) return null;
      out.push({ fromPct, ratePct });
    } else {
      const amount = finiteOrNull(t.amount);
      if (amount == null || amount < 0) return null;
      out.push({ fromPct, amount });
    }
  }
  return out;
}

// Bloco de comissão: FAIL-CLOSED (referência a fator fantasma computaria
// silenciosamente errado — espírito da invariante 26; o editor valida antes
// com mensagem própria, aqui é a muralha contra jsonb adulterado).
// `forcedId` injeta a identidade do bloco LEGADO (`commission` sem `id`).
function parseCommissionBlock(
  raw: unknown,
  factorIds: Set<string>,
  forcedId?: string
): CompCommissionBlock | null {
  if (!isRecord(raw)) return null;
  const id = forcedId ?? raw.id;
  if (typeof id !== "string" || id === "") return null;
  const { triggerFactorId, basisKind } = raw;
  if (typeof triggerFactorId !== "string" || !factorIds.has(triggerFactorId))
    return null;
  if (basisKind !== "base" && basisKind !== "factor") return null;
  if (raw.kind != null && raw.kind !== "pct" && raw.kind !== "flat" && raw.kind !== "per_unit")
    return null;
  const kind: CompTierKind = (raw.kind as CompTierKind | undefined) ?? "pct";
  if (raw.tierBy != null && raw.tierBy !== "attainment" && raw.tierBy !== "realized")
    return null;
  const tierBy = (raw.tierBy as "attainment" | "realized" | undefined) ?? "attainment";
  // per_unit multiplica o realizado do fator-base — sem fator-base não há
  // "unidade"; exigir basisKind "factor" aqui evita config que computaria 0
  // em silêncio.
  if (kind === "per_unit" && basisKind !== "factor") return null;
  // O bloco parseado é CANÔNICO: kind/tierBy sempre explícitos (defaults
  // resolvidos aqui, nunca nos consumidores).
  const out: CompCommissionBlock = {
    id,
    triggerFactorId,
    basisKind,
    tierBy,
    kind,
    tiers: [],
  };
  if (typeof raw.label === "string" && raw.label.trim() !== "")
    out.label = raw.label.trim();
  if (basisKind === "factor") {
    const b = raw.basisFactorId;
    if (typeof b !== "string" || !factorIds.has(b)) return null;
    out.basisFactorId = b;
  }
  const tiers = parseTiers(raw.tiers, kind);
  if (!tiers) return null;
  out.tiers = tiers;
  if (raw.memberTiers != null) {
    if (!isRecord(raw.memberTiers)) return null;
    const entries = Object.entries(raw.memberTiers);
    if (entries.length > MAX_COMMISSION_MEMBER_OVERRIDES) return null;
    const memberTiers: Record<string, CompCommissionTier[]> = {};
    for (const [mid, t] of entries) {
      if (mid === "") return null;
      const parsed = parseTiers(t, kind);
      if (!parsed) return null;
      memberTiers[mid] = parsed;
    }
    if (entries.length > 0) out.memberTiers = memberTiers;
  }
  return out;
}

/**
 * Parse FAIL-CLOSED de comp_plans.config: qualquer estrutura fora do contrato
 * (v errado, fator sem id/fórmula, peso não-numérico, floor>cap, ids
 * duplicados, totalFormula acima do teto, comissão apontando fator
 * inexistente…) retorna null — o chamador exibe "Configuração do plano
 * inválida", nunca "roda como der".
 */
export function parseCompPlanConfig(raw: unknown): CompPlanConfig | null {
  if (!isRecord(raw) || raw.v !== 1) return null;
  const factorsRaw = Array.isArray(raw.factors) ? raw.factors : null;
  if (!factorsRaw || factorsRaw.length > MAX_FACTORS) return null;
  const factors: CompFactor[] = [];
  const seen = new Set<string>();
  for (const f of factorsRaw) {
    const parsed = parseFactor(f);
    if (!parsed || seen.has(parsed.id)) return null;
    seen.add(parsed.id);
    factors.push(parsed);
  }
  // Refs do derivado NÃO derrubam o parse: a régua com mensagem é o
  // validateCompPlanSave (derivedFactorCatalog); aqui, ref fora do catálogo só
  // fica sem valor no contexto e o derivado sai null (fail-closed).
  const out: CompPlanConfig = { v: 1, factors };
  if (Array.isArray(raw.memberIds)) {
    const ids: string[] = [];
    for (const m of raw.memberIds) {
      if (typeof m !== "string" || m === "") return null;
      ids.push(m);
    }
    if (ids.length > 0) out.memberIds = ids;
  }
  if (Array.isArray(raw.memberOperationIds)) {
    const ids: string[] = [];
    for (const m of raw.memberOperationIds) {
      if (typeof m !== "string" || m === "") return null;
      ids.push(m);
    }
    if (ids.length > 0) out.memberOperationIds = ids;
  }
  if (raw.totalFormula != null) {
    const tf = parseFormula(raw.totalFormula, MAX_TOTAL_FORMULA_TOKENS);
    if (!tf) return null;
    out.totalFormula = tf;
  }
  // `commissions` (v1.3) tem precedência; na ausência dela, o objeto legado
  // `commission` (v1.1) é normalizado para UM bloco canônico id "comissao" —
  // comportamento byte-idêntico (pct × atingimento) e migração preguiçosa no
  // próximo save (que persiste o parseado).
  if (raw.commissions != null) {
    if (!Array.isArray(raw.commissions)) return null;
    if (raw.commissions.length > MAX_COMMISSION_BLOCKS) return null;
    const blocks: CompCommissionBlock[] = [];
    const blockIds = new Set<string>();
    for (const b of raw.commissions) {
      const parsed = parseCommissionBlock(b, seen);
      if (!parsed || blockIds.has(parsed.id)) return null;
      blockIds.add(parsed.id);
      blocks.push(parsed);
    }
    if (blocks.length > 0) out.commissions = blocks;
  } else if (raw.commission != null) {
    const c = parseCommissionBlock(raw.commission, seen, "comissao");
    if (!c) return null;
    out.commissions = [c];
  }
  if (raw.presetKey != null) {
    if (typeof raw.presetKey !== "string" || raw.presetKey === "") return null;
    out.presetKey = raw.presetKey;
  }
  // Agrupamento do detalhamento: LENIENTE (diferente do resto do config).
  // É preferência de apresentação — entrada torta deve cair sozinha, nunca
  // invalidar o plano e travar o cálculo da remuneração de todo mundo.
  if (isRecord(raw.detailGrouping)) {
    const keyList = (v: unknown): string[] =>
      Array.isArray(v)
        ? [...new Set(v.filter((k): k is string => typeof k === "string" && k !== ""))]
        : [];
    const byFactor: Record<string, CompFactorGrouping> = {};
    if (isRecord(raw.detailGrouping.byFactor)) {
      for (const [fid, entry] of Object.entries(raw.detailGrouping.byFactor)) {
        if (!seen.has(fid) || !isRecord(entry)) continue; // fator sumiu: órfã cai
        const into = entry.into;
        if (typeof into !== "string" || into === "") continue;
        // Dobrar o principal em si mesmo não existe; e `folded` vazio é o
        // padrão, não uma configuração — a entrada inteira cai.
        const folded = keyList(entry.folded).filter((k) => k !== into);
        if (folded.length > 0) byFactor[fid] = { into, folded };
      }
    }
    const legacy: Record<string, string[]> = {};
    if (isRecord(raw.detailGrouping.separateByFactor)) {
      for (const [fid, keys] of Object.entries(raw.detailGrouping.separateByFactor)) {
        if (!seen.has(fid) || byFactor[fid]) continue; // shape novo vence o legado
        const list = keyList(keys);
        if (list.length > 0) legacy[fid] = list;
      }
    }
    if (Object.keys(byFactor).length > 0 || Object.keys(legacy).length > 0) {
      out.detailGrouping = {
        byFactor,
        ...(Object.keys(legacy).length > 0 ? { separateByFactor: legacy } : {}),
      };
    }
  }
  if (raw.apuracao != null) {
    // "mes_corrente" é aceito no raw mas normalizado para AUSÊNCIA da chave
    // (config canônico — o save do editor e o backfill ficam idempotentes).
    if (raw.apuracao !== "mes_anterior" && raw.apuracao !== "mes_corrente")
      return null;
    if (raw.apuracao === "mes_anterior") out.apuracao = "mes_anterior";
  }
  if (raw.vigencia != null) {
    // Fail-closed: vigência torta mudaria silenciosamente QUAIS meses pagam.
    if (!isRecord(raw.vigencia)) return null;
    const { from, to } = raw.vigencia;
    if (from != null && !isYearMonth(from)) return null;
    if (to != null && !isYearMonth(to)) return null;
    if (typeof from === "string" && typeof to === "string" && from > to)
      return null;
    if (typeof from === "string" || typeof to === "string") {
      out.vigencia = {
        ...(typeof from === "string" ? { from } : {}),
        ...(typeof to === "string" ? { to } : {}),
      };
    }
  }
  return out;
}

/**
 * Parse LENIENTE (por chave) de comp_entries.inputs: valor inválido cai, o
 * resto sobrevive — um override corrompido nunca derruba a linha inteira.
 */
export function parseCompEntryInputs(raw: unknown): CompEntryInputs {
  const out: CompEntryInputs = { overrides: { factors: {} }, bonuses: [] };
  if (!isRecord(raw)) return out;
  const ov = isRecord(raw.overrides) ? raw.overrides : {};
  if (isRecord(ov.factors)) {
    for (const [fid, v] of Object.entries(ov.factors)) {
      if (!isRecord(v)) continue;
      const entry: CompFactorOverride = {};
      const realized = finiteOrNull(v.realized);
      const attainmentPct = finiteOrNull(v.attainmentPct);
      const payout = finiteOrNull(v.payout);
      if (realized != null) entry.realized = realized;
      if (attainmentPct != null) entry.attainmentPct = attainmentPct;
      if (payout != null) entry.payout = payout;
      if (Object.keys(entry).length > 0) out.overrides.factors[fid] = entry;
    }
  }
  const commission = finiteOrNull(ov.commission);
  if (commission != null) out.overrides.commission = commission;
  const total = finiteOrNull(ov.total);
  if (total != null) out.overrides.total = total;
  if (Array.isArray(raw.bonuses)) {
    for (const b of raw.bonuses) {
      if (out.bonuses.length >= MAX_BONUSES) break;
      if (!isRecord(b)) continue;
      const amount = finiteOrNull(b.amount);
      if (typeof b.id !== "string" || b.id === "") continue;
      if (typeof b.label !== "string") continue;
      if (amount == null) continue;
      out.bonuses.push({ id: b.id, label: b.label, amount });
    }
  }
  if (typeof raw.note === "string" && raw.note !== "") out.note = raw.note;
  // Desmarcados: leniente como o resto dos inputs (sujeira some, o lançamento
  // vive) — id precisa ter forma de UUID, porque vira literal comparado à
  // coluna uuid `id` no RPC e um texto qualquer ergueria erro na consulta.
  if (isRecord(raw.excluded)) {
    const excluded: Record<string, string[]> = {};
    for (const [fid, ids] of Object.entries(raw.excluded)) {
      if (fid === "" || !Array.isArray(ids)) continue;
      const clean = [
        ...new Set(ids.filter((id): id is string => typeof id === "string" && UUID_RE.test(id))),
      ].slice(0, MAX_EXCLUDED_PER_FACTOR);
      if (clean.length > 0) excluded[fid] = clean;
    }
    if (Object.keys(excluded).length > 0) out.excluded = excluded;
  }
  // Levados para outro mês: mesma leniência (id em forma de UUID, mês válido).
  if (isRecord(raw.moved)) {
    const moved: Record<string, Record<string, string>> = {};
    for (const [fid, byRecord] of Object.entries(raw.moved)) {
      if (fid === "" || !isRecord(byRecord)) continue;
      const clean = Object.entries(byRecord)
        .filter(
          (e): e is [string, string] => UUID_RE.test(e[0]) && isYearMonth(e[1])
        )
        .slice(0, MAX_MOVED_PER_FACTOR);
      if (clean.length > 0) moved[fid] = Object.fromEntries(clean);
    }
    if (Object.keys(moved).length > 0) out.moved = moved;
  }
  // Escolha própria da comissão: idem, aceitando também "não conta".
  if (isRecord(raw.commissionRoutes)) {
    const routes: Record<string, Record<string, string>> = {};
    for (const [blockId, byRecord] of Object.entries(raw.commissionRoutes)) {
      if (blockId === "" || !isRecord(byRecord)) continue;
      const clean = Object.entries(byRecord)
        .filter(
          (e): e is [string, string] =>
            UUID_RE.test(e[0]) && (e[1] === COMMISSION_NONE || isYearMonth(e[1]))
        )
        .slice(0, MAX_MOVED_PER_FACTOR);
      if (clean.length > 0) routes[blockId] = Object.fromEntries(clean);
    }
    if (Object.keys(routes).length > 0) out.commissionRoutes = routes;
  }
  if (isRecord(raw.commissionExtras)) {
    const extras: Record<string, Record<string, CompCommissionExtra>> = {};
    for (const [blockId, byRecord] of Object.entries(raw.commissionExtras)) {
      if (blockId === "" || !isRecord(byRecord)) continue;
      const clean = Object.entries(byRecord)
        .flatMap(([id, v]) => {
          const extra = parseCommissionExtra(v);
          return UUID_RE.test(id) && extra ? [[id, extra] as const] : [];
        })
        .slice(0, MAX_MOVED_PER_FACTOR);
      if (clean.length > 0) extras[blockId] = Object.fromEntries(clean);
    }
    if (Object.keys(extras).length > 0) out.commissionExtras = extras;
  }
  return out;
}

/** Motivo e taxa de um adicional, limpos; null = não é um adicional. */
export function parseCommissionExtra(raw: unknown): CompCommissionExtra | null {
  if (!isRecord(raw)) return null;
  const reason =
    typeof raw.reason === "string"
      ? raw.reason.replace(/\s+/g, " ").trim().slice(0, MAX_EXTRA_REASON)
      : "";
  const rate = finiteOrNull(raw.rate);
  return {
    ...(reason !== "" ? { reason } : {}),
    ...(rate != null && rate >= 0 ? { rate } : {}),
  };
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Clamp do atingimento CALCULADO (override manual vale verbatim — manual é
// manual; o cap/floor existe p/ domar a derivação, não a exceção).
function clampAtt(att: number | null, factor: CompFactor): number | null {
  if (att == null) return null;
  let v = att;
  if (factor.capPct != null && v > factor.capPct) v = factor.capPct;
  if (factor.floorPct != null && v < factor.floorPct) v = factor.floorPct;
  return v;
}

/** Refs da fórmula livre de total (prefixo comp:f: evita colidir com comp:base). */
export function compFactorRef(
  factorId: string,
  kind: "realizado" | "alvo" | "ating" | "valor"
): string {
  return `comp:f:${factorId}:${kind}`;
}

/**
 * Achata os membros resolvidos das operações do plano: ordem do config →
 * ordem do array resolvido; dedup por id. `operationMembersById` já vem
 * CANONICALIZADO do caller (operationMembersFromScopes no server); operação
 * ausente do mapa (excluída/sem resolução) contribui zero.
 */
export function resolveOperationMembers(
  memberOperationIds: string[] | undefined,
  operationMembersById: Record<string, string[]>
): string[] {
  if (!memberOperationIds || memberOperationIds.length === 0) return [];
  const out: string[] = [];
  const seen = new Set<string>();
  for (const opId of memberOperationIds) {
    for (const id of operationMembersById[opId] ?? []) {
      if (seen.has(id)) continue;
      seen.add(id);
      out.push(id);
    }
  }
  return out;
}

/**
 * Lista EXPLÍCITA de membros do plano (manuais ∪ operações, ordem manual
 * primeiro, dedup) ou null = "todos os ativos". `memberOperationIds` presente
 * ⇒ NUNCA null, mesmo resolvendo vazio (fail-closed — o plano fica sem
 * membros em vez de virar "empresa inteira" em silêncio).
 */
export function explicitMemberIds(
  config: CompPlanConfig,
  operationMemberIds: string[]
): string[] | null {
  const manual = config.memberIds ?? [];
  const hasOps = (config.memberOperationIds?.length ?? 0) > 0;
  if (manual.length === 0 && !hasOps) return null;
  const out: string[] = [];
  const seen = new Set<string>();
  for (const id of [...manual, ...operationMemberIds]) {
    if (seen.has(id)) continue;
    seen.add(id);
    out.push(id);
  }
  return out;
}

export const COMP_BASE_REF = "comp:base";
export const COMP_BONUS_REF = "comp:bonus";
export const COMP_FACTORS_REF = "comp:fatores";
export const COMP_COMMISSION_REF = "comp:comissao";

/**
 * Tabela de faixas efetiva de um membro num BLOCO: a própria (memberTiers)
 * substitui a do plano INTEIRA; sem memberId (ou sem override) vale a do
 * plano.
 */
export function resolveCommissionTiers(
  block: CompCommissionBlock,
  memberId?: string | null
): CompCommissionTier[] {
  if (memberId && block.memberTiers?.[memberId]) return block.memberTiers[memberId];
  return block.tiers;
}

/**
 * Faixa satisfeita: maior `fromPct` com valor >= fromPct (limiar exato
 * entra). `value` está na unidade do tierBy do bloco (atingimento % ou
 * realizado absoluto). Abaixo da menor faixa, ou valor null, nenhuma (⇒ 0).
 */
export function selectCommissionTier(
  tiers: CompCommissionTier[],
  value: number | null
): CompCommissionTier | null {
  if (value == null) return null;
  let best: CompCommissionTier | null = null;
  for (const t of tiers) {
    if (value >= t.fromPct && (best == null || t.fromPct > best.fromPct))
      best = t;
  }
  return best;
}

/**
 * Indicadores cujo REALIZADO entra direto na conta de um bloco: a base que ele
 * multiplica e, quando a faixa sai do realizado, o que define a faixa. É sobre
 * estes que a escolha própria da comissão atua. Vazio = o bloco só depende do
 * indicador pelo ATINGIMENTO (valor fixo por faixa, % da base variável): aí não
 * há registro a escolher separado, ele segue a meta. O primeiro é o principal.
 */
export function commissionFactorIds(b: CompCommissionBlock): string[] {
  const out: string[] = [];
  if (b.kind !== "flat" && b.basisKind === "factor" && b.basisFactorId)
    out.push(b.basisFactorId);
  if (b.tierBy === "realized" && !out.includes(b.triggerFactorId))
    out.push(b.triggerFactorId);
  return out;
}

/**
 * Dá para pagar um registro à parte neste bloco? Só quando ele multiplica a
 * quantidade de um indicador: valor fixo por faixa e % da base variável não têm
 * "a parte deste registro" para separar.
 */
export function commissionTakesExtra(
  b: Pick<CompCommissionBlock, "kind" | "basisKind" | "basisFactorId">
): boolean {
  return b.kind !== "flat" && b.basisKind === "factor" && Boolean(b.basisFactorId);
}

/** Nome do bloco para quem lê (o mesmo do demonstrativo). */
export function commissionLabel(b: CompCommissionBlock, index: number): string {
  return b.label ?? `Comissão ${index + 1}`;
}

/** Moedas de alvo usadas pelo config (dedup) — insumo do resolveTargetRates dos callers. */
export function factorTargetCurrencies(config: CompPlanConfig): string[] {
  const out: string[] = [];
  for (const f of config.factors) {
    if (f.targetCurrency && !out.includes(f.targetCurrency)) out.push(f.targetCurrency);
  }
  return out;
}

/** Indicador cujo realizado é fórmula sobre outros indicadores (v2.2). */
export function isDerivedFactor(f: Pick<CompFactor, "realizedFrom">): boolean {
  return f.realizedFrom === "indicators";
}

/**
 * Operandos da fórmula de um indicador DERIVADO: o realizado de cada
 * indicador de registros do plano (exceto o próprio). MESMO catálogo no
 * editor, no savePlan e no parse — nunca listas paralelas.
 */
export function derivedFactorCatalog(
  config: Pick<CompPlanConfig, "factors">,
  selfId: string
): OperandRef[] {
  return config.factors
    .filter((f) => f.id !== selfId && !isDerivedFactor(f))
    .map((f) => ({
      ref: compFactorRef(f.id, "realizado"),
      label: `${f.label} — Realizado`,
      group: "Indicadores",
    }));
}

/**
 * Coeficiente de cada origem quando o derivado é LINEAR — só refs somadas ou
 * subtraídas, sem parênteses/constantes/funções (ex.: A − B ⇒ {A: 1, B: −1}).
 * null quando a conta não é uma soma com sinais: aí não existe "os registros
 * do derivado" (um registro não vale "metade" numa razão).
 */
export function linearOriginCoefficients(f: CompFactor): Map<string, number> | null {
  if (!isDerivedFactor(f)) return null;
  const out = new Map<string, number>();
  let sign = 1;
  let expectRef = true;
  for (const t of f.formula.tokens) {
    if (expectRef) {
      if (t.kind === "op" && (t.op === "-" || t.op === "+")) {
        if (t.op === "-") sign = -sign;
        continue;
      }
      if (t.kind !== "field") return null;
      const m = /^comp:f:(.+):realizado$/.exec(t.ref);
      if (!m) return null;
      out.set(m[1], (out.get(m[1]) ?? 0) + sign);
      sign = 1;
      expectRef = false;
    } else {
      if (t.kind !== "op" || (t.op !== "+" && t.op !== "-")) return null;
      sign = t.op === "-" ? -1 : 1;
      expectRef = true;
    }
  }
  return out.size > 0 && !expectRef ? out : null;
}

/** Ids dos indicadores de origem de um derivado (ordem da fórmula, dedup). */
export function derivedSourceFactorIds(f: CompFactor): string[] {
  if (!isDerivedFactor(f)) return [];
  const out: string[] = [];
  for (const ref of formulaRefs(f.formula)) {
    const m = /^comp:f:(.+):realizado$/.exec(ref);
    if (m && !out.includes(m[1])) out.push(m[1]);
  }
  return out;
}

/**
 * Realizado CRU com os derivados preenchidos (v2.4): cada derivado avalia a
 * conta sobre as origens COMO ELE AS VÊ — `realized[derivedOriginKey(D, O)]`
 * (recorte da origem com os desmarcados do derivado), caindo no realizado
 * cru da origem quando o snapshot é anterior à chave. Desmarcado e override
 * de uma ORIGEM não vazam para o derivado: cada indicador responde só pelo
 * que foi mexido nele (o override do próprio derivado segue vencendo, no
 * laço de computeEntry). Sem venda a origem é 0 (o engine grava 0); null é
 * "não consultou/falhou" e deixa o derivado null — fail-closed.
 */
export function resolveDerivedRealized(
  config: Pick<CompPlanConfig, "factors">,
  _inputs: CompEntryInputs,
  realized: Record<string, number | null>
): Record<string, number | null> {
  if (!config.factors.some(isDerivedFactor)) return realized;
  const out = { ...realized };
  for (const f of config.factors) {
    if (!isDerivedFactor(f)) continue;
    out[f.id] = evaluateDerived(config, f, (originId) => {
      const seen = realized[derivedOriginKey(f.id, originId)];
      return seen !== undefined ? seen : (realized[originId] ?? null);
    });
  }
  return out;
}

/** A conta de um derivado sobre o realizado que `seen` diz para cada origem. */
export function evaluateDerived(
  config: Pick<CompPlanConfig, "factors">,
  f: CompFactor,
  seen: (originId: string) => number | null
): number | null {
  const ctx: Record<string, number | null> = {};
  for (const o of config.factors) {
    if (isDerivedFactor(o) || o.id === f.id) continue;
    ctx[compFactorRef(o.id, "realizado")] = seen(o.id);
  }
  const r = evaluateFormula(f.formula, ctx);
  return typeof r === "number" && Number.isFinite(r) ? r : null;
}

/**
 * Realizado de um indicador contado só com os registros da COMISSÃO; undefined
 * quando ela não tem conta própria ali (sem escolha separada, ou lançamento
 * calculado antes dela) — vale o do indicador. null = a consulta falhou.
 */
function commissionRealized(
  config: Pick<CompPlanConfig, "factors">,
  block: CompCommissionBlock,
  factorId: string,
  realized: Record<string, number | null>
): number | null | undefined {
  const factor = config.factors.find((f) => f.id === factorId);
  if (!factor) return undefined;
  const at = (originId: string) =>
    realized[commissionOriginKey(block.id, factorId, originId)];
  if (!isDerivedFactor(factor)) return at(factorId);
  if (derivedSourceFactorIds(factor).some((id) => at(id) === undefined))
    return undefined;
  return evaluateDerived(config, factor, (id) => at(id) ?? null);
}

/**
 * Catálogo de operandos da fórmula livre de total — derivado do config (os
 * operandos aparecem/somem em sincronia com os fatores). Consumido pelo
 * FormulaEditor (context "record") e pela validação do savePlan: MESMO módulo
 * nos dois lados (nunca listas paralelas).
 */
export function compOperandCatalog(config: CompPlanConfig): OperandRef[] {
  const out: OperandRef[] = [];
  for (const f of config.factors) {
    out.push(
      { ref: compFactorRef(f.id, "realizado"), label: `${f.label} — Realizado`, group: "Fatores" },
      { ref: compFactorRef(f.id, "alvo"), label: `${f.label} — Alvo`, group: "Fatores" },
      { ref: compFactorRef(f.id, "ating"), label: `${f.label} — Ating. (%)`, group: "Fatores" },
      { ref: compFactorRef(f.id, "valor"), label: `${f.label} — Valor (R$)`, group: "Fatores" }
    );
  }
  out.push(
    { ref: COMP_BASE_REF, label: "Base variável", group: "Totais" },
    { ref: COMP_BONUS_REF, label: "Total de bônus", group: "Totais" },
    { ref: COMP_FACTORS_REF, label: "Total dos fatores", group: "Totais" }
  );
  // Só com comissão configurada — o operando some/aparece em sincronia, e
  // desligar a comissão com a ref em uso reprova a fórmula no save de graça.
  if ((config.commissions?.length ?? 0) > 0) {
    out.push({
      ref: COMP_COMMISSION_REF,
      label: "Comissão (R$)",
      group: "Totais",
    });
  }
  return out;
}

/**
 * Deriva o detalhamento EFETIVO de uma linha: overrides aplicados variável a
 * variável, cap/floor só no calculado, fórmula livre (se houver) sobre as
 * variáveis já efetivas, e `overrides.total` vencendo tudo nos dois modos.
 * `realized` vem de computed.realized (snapshot cru); `targets` vem de `goals`
 * (chaveado por factorId, já dobrado p/ o responsável canônico — ausência cai
 * no defaultTarget do fator). `memberId` (id CANÔNICO da linha) seleciona a
 * tabela de faixas do membro — ausente, vale a do plano. `targetRates` (moeda
 * → R$/unidade no trimestre do mês) é resolvido pelos CALLERS (computeEntry é
 * puro); fator com targetCurrency e taxa ausente fica com atingimento null +
 * targetRateMissing — NUNCA converte 1:1. `extras` = computed.extras: quem lê
 * o lançamento PRECISA passá-lo, senão o adicional some do total em silêncio
 * (fiscalizado em model.test.ts).
 */
export function computeEntry(
  config: CompPlanConfig,
  baseAmount: number | null | undefined,
  inputs: CompEntryInputs,
  realized: Record<string, number | null>,
  targets: Record<string, number | null>,
  memberId?: string | null,
  targetRates?: Record<string, number | null>,
  extras?: readonly CompComputedExtra[] | null
): CompBreakdown {
  const base =
    typeof baseAmount === "number" && Number.isFinite(baseAmount)
      ? baseAmount
      : 0;
  const byFactor: Record<string, CompFactorBreakdown> = {};
  let factorsTotal = 0;
  let weightSumPct = 0;
  // Derivados ANTES do laço: o realizado deles vira um cru como outro qualquer
  // (override ainda vence; cap/floor/meta/faixas seguem iguais).
  realized = resolveDerivedRealized(config, inputs, realized);
  for (const f of config.factors) {
    weightSumPct += f.weightPct;
    const ov = inputs.overrides.factors[f.id] ?? {};
    // Alvo efetivo: linha de goals ?? meta padrão do membro ?? defaultTarget
    // do plano (unidade DIGITADA).
    const goalTarget = targets[f.id] ?? null;
    const memberTarget = memberId ? (f.memberTargets?.[memberId] ?? null) : null;
    const target = goalTarget ?? memberTarget ?? f.defaultTarget ?? null;
    const targetSource: CompFactorBreakdown["targetSource"] =
      goalTarget != null
        ? "goal"
        : memberTarget != null
          ? "member"
          : target != null
            ? "default"
            : null;
    // Conversão a BRL: sem targetCurrency é identidade; com, exige taxa do
    // caller — ausente/null ⇒ targetBRL null (atingimento null, fail-closed).
    let targetBRL: number | null = target;
    let targetRateMissing = false;
    if (f.targetCurrency && target != null) {
      const rate = targetRates?.[f.targetCurrency];
      if (typeof rate === "number" && Number.isFinite(rate)) {
        targetBRL = target * rate;
      } else {
        targetBRL = null;
        targetRateMissing = true;
      }
    }
    const realizedEff = ov.realized ?? realized[f.id] ?? null;
    const attRaw =
      targetBRL != null && targetBRL !== 0 && realizedEff != null
        ? (realizedEff / targetBRL) * 100
        : null;
    const attEff = ov.attainmentPct ?? clampAtt(attRaw, f);
    const payout =
      ov.payout ??
      (attEff != null
        ? roundMoney(base * (f.weightPct / 100) * (attEff / 100))
        : 0);
    factorsTotal += payout;
    byFactor[f.id] = {
      target,
      realized: realizedEff,
      attainmentPct: attEff,
      payout,
      overridden: {
        realized: ov.realized != null,
        attainmentPct: ov.attainmentPct != null,
        payout: ov.payout != null,
      },
      targetSource,
      targetBRL,
      ...(targetRateMissing ? { targetRateMissing: true } : {}),
    };
  }
  factorsTotal = roundMoney(factorsTotal);
  const bonusTotal = roundMoney(
    inputs.bonuses.reduce((acc, b) => acc + b.amount, 0)
  );

  // Comissão por faixas, um BLOCO por vez: o gatilho EFETIVO (atingimento
  // pós override/cap/floor, ou realizado efetivo quando tierBy "realized" —
  // byFactor já é efetivo) escolhe a faixa; o payout segue o kind. Sem faixa
  // satisfeita ou base ausente ⇒ 0 (nunca fabricar). O override manual é da
  // SOMA (agregado) — os blocos exibem sempre o calculado.
  const blocks = config.commissions ?? [];
  const commissionBlocks: CompCommissionBlockBreakdown[] = [];
  let blocksSum = 0;
  const factorById = new Map(config.factors.map((f) => [f.id, f]));
  blocks.forEach((b, i) => {
    const kind = b.kind ?? "pct";
    const tierBy = b.tierBy ?? "attainment";
    const trigger = byFactor[b.triggerFactorId];
    // Quantidade da comissão: a contada com a escolha DELA, quando há; senão a
    // do indicador. Realizado digitado à mão vence as duas (manual é manual).
    let ownRecords = false;
    const quantity = (factorId: string): number | null => {
      const shown = byFactor[factorId];
      if (!shown || shown.overridden.realized) return shown?.realized ?? null;
      const own = commissionRealized(config, b, factorId, realized);
      if (own === undefined) return shown.realized;
      if (own !== shown.realized) ownRecords = true;
      return own;
    };
    // O atingimento é da META: segue sempre o indicador.
    const triggerValue =
      tierBy === "realized"
        ? quantity(b.triggerFactorId)
        : (trigger?.attainmentPct ?? null);
    const tiers = resolveCommissionTiers(b, memberId);
    const tier = selectCommissionTier(tiers, triggerValue);
    const basis =
      b.basisKind === "base"
        ? base
        : kind === "flat"
          ? null
          : quantity(b.basisFactorId ?? "");
    let value = 0;
    if (tier != null) {
      if (kind === "flat") {
        value = roundMoney(tier.amount ?? 0);
      } else if (kind === "per_unit") {
        value = basis != null ? roundMoney((tier.amount ?? 0) * basis) : 0;
      } else {
        value = basis != null ? roundMoney(basis * ((tier.ratePct ?? 0) / 100)) : 0;
      }
    }
    blocksSum += value;
    const basisFactor = factorById.get(b.basisFactorId ?? "");
    const triggerFactor = factorById.get(b.triggerFactorId);
    commissionBlocks.push({
      blockId: b.id,
      label: commissionLabel(b, i),
      value,
      tier,
      triggerValue,
      tierBy,
      kind,
      basis: kind === "flat" ? null : basis,
      basisLabel:
        kind === "flat"
          ? null
          : b.basisKind === "base"
            ? "Base variável"
            : (basisFactor?.label ?? b.basisFactorId ?? null),
      basisMoney:
        kind !== "flat" &&
        (b.basisKind === "base" || (basisFactor?.money ?? false)),
      triggerLabel: triggerFactor?.label ?? b.triggerFactorId,
      triggerMoney: tierBy === "realized" && (triggerFactor?.money ?? false),
      memberTiersApplied: Boolean(memberId && b.memberTiers?.[memberId]),
      ...(ownRecords ? { ownRecords: true as const } : {}),
    });
  });
  let commission: CompCommissionBreakdown | null = null;
  if (blocks.length > 0) {
    const ovCommission = inputs.overrides.commission;
    const single = commissionBlocks.length === 1 ? commissionBlocks[0] : null;
    commission = {
      value: ovCommission ?? roundMoney(blocksSum),
      tier: single?.tier ?? null,
      triggerAttainmentPct:
        single && single.tierBy === "attainment" ? single.triggerValue : null,
      overridden: ovCommission != null,
    };
  }
  const commissionValue = commission?.value ?? 0;

  // Adicionais: cada registro com a própria conta. A taxa é a dele ou a da faixa
  // que a conta padrão escolheu — ele nunca muda essa faixa, porque está fora
  // da quantidade que a define.
  const commissionExtras = (extras ?? []).flatMap(
    (x): CompCommissionExtraBreakdown[] => {
      const block = blocks.find((b) => b.id === x.blockId);
      const cb = commissionBlocks.find((c) => c.blockId === x.blockId);
      if (!block || !cb || !commissionTakesExtra(block)) return [];
      const kind = block.kind === "per_unit" ? "per_unit" : "pct";
      const appliedRate =
        x.rate ?? (kind === "pct" ? cb.tier?.ratePct : cb.tier?.amount) ?? null;
      return [
        {
          ...x,
          blockLabel: cb.label,
          kind,
          amountMoney: factorById.get(block.basisFactorId ?? "")?.money ?? false,
          appliedRate,
          value: roundMoney(
            ((x.amount ?? 0) * (appliedRate ?? 0)) / (kind === "pct" ? 100 : 1)
          ),
        },
      ];
    }
  );
  const extrasTotal = roundMoney(
    commissionExtras.reduce((acc, x) => acc + x.value, 0)
  );

  let totalComputed: number | null;
  let totalFromFormula = false;
  let totalFormulaError = false;
  if (config.totalFormula) {
    totalFromFormula = true;
    const ctx: Record<string, number | null> = {
      [COMP_BASE_REF]: base,
      [COMP_BONUS_REF]: bonusTotal,
      [COMP_FACTORS_REF]: factorsTotal,
    };
    // Sem soma automática no modo fórmula — a fórmula compõe explicitamente
    // (mesma semântica do comp:bonus); ref presente só com comissão ativa.
    // O adicional entra junto: para a fórmula do plano ele também é comissão, e
    // fora daqui sumiria do total sem ninguém ver.
    if (commission != null)
      ctx[COMP_COMMISSION_REF] = roundMoney(commission.value + extrasTotal);
    for (const f of config.factors) {
      const b = byFactor[f.id];
      ctx[compFactorRef(f.id, "realizado")] = b.realized;
      ctx[compFactorRef(f.id, "alvo")] = b.target;
      ctx[compFactorRef(f.id, "ating")] = b.attainmentPct;
      ctx[compFactorRef(f.id, "valor")] = b.payout;
    }
    const r = evaluateFormula(config.totalFormula, ctx);
    if (typeof r === "number" && Number.isFinite(r)) {
      totalComputed = roundMoney(r);
    } else {
      totalComputed = null;
      totalFormulaError = true;
    }
  } else {
    totalComputed = roundMoney(
      factorsTotal + commissionValue + extrasTotal + bonusTotal
    );
  }

  const totalOverridden = inputs.overrides.total != null;
  const total = totalOverridden ? (inputs.overrides.total as number) : totalComputed;
  return {
    base,
    byFactor,
    factorsTotal,
    commissionBlocks,
    commission,
    commissionExtras,
    extrasTotal,
    bonusTotal,
    total,
    totalOverridden,
    totalFromFormula,
    totalFormulaError,
    weightSumPct,
  };
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

export function lastDayOfMonth(year: number, month: number): number {
  // Dia 0 do mês seguinte em UTC — imune a fuso/DST do runtime.
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/**
 * Mês APURADO de um lançamento: recebe o mês do LANÇAMENTO (pagamento) e
 * devolve o mês de referência dos dados — M-1 quando o plano apura sobre o
 * mês anterior (rollover de ano incluso), o próprio M caso contrário.
 * Este helper é o ÚNICO ponto de deslocamento (aplicado dentro dos loaders
 * do engine e nos pontos únicos de recompute/saveTarget — nunca em call
 * sites, que sempre falam o mês do lançamento; ver contrato no topo).
 */
export function apuracaoRef(
  year: number,
  month: number,
  config: Pick<CompPlanConfig, "apuracao">
): { year: number; month: number } {
  if (config.apuracao !== "mes_anterior") return { year, month };
  return month === 1 ? { year: year - 1, month: 12 } : { year, month: month - 1 };
}

/**
 * Período do mês (semântica da barra do dashboard): bounds YYYY-MM-DD +
 * `fieldBySource` cobrindo TODAS as fontes do catálogo (raízes e subs) pela
 * coluna de data padrão de cada uma — sem isso a perna de uma fonte cujo
 * default não é `closed_at` perderia registros em silêncio.
 */
export function monthPeriod(
  year: number,
  month: number,
  catalog: SourceDef[]
): DashboardPeriod {
  const fieldBySource: Record<string, string> = {};
  for (const s of catalog) {
    fieldBySource[s.key] = s.defaultPeriodField || DEFAULT_PERIOD_FIELD;
  }
  return {
    field: DEFAULT_PERIOD_FIELD,
    from: `${year}-${pad2(month)}-01`,
    to: `${year}-${pad2(month)}-${pad2(lastDayOfMonth(year, month))}`,
    fieldBySource,
  };
}
