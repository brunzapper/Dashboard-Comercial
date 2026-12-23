// Versão: 1.17 | Data: 22/12/2026
// v1.17 (22/12/2026): ADICIONAL DA COMISSÃO — a linha diz quando uma comissão a
// paga à parte (`commissions[].extra`) e o "Vale" usa a taxa dele; a tela recebe
// em quais comissões dá para fazer isso (`impact.extras`, com o motivo e a taxa
// já gravados) e os adicionais do mês com a conta feita (`extras`, também na aba
// da planilha).
// Versão: 1.16 | Data: 22/12/2026
// v1.16 (22/12/2026): a COMISSÃO pode contar registros diferentes dos do
// indicador. Cada linha diz em quais comissões ela conta diferente
// (`commissions`), o "Vale" segue a escolha da comissão que paga, e entram na
// lista também os registros que vieram de outro mês SÓ por uma comissão (fora
// da soma do indicador, com `origin`). O painel recebe `impact`: de que
// indicadores e comissões cada registro participa e onde conta hoje em cada um
// — só o que a mudança afeta de fato vira opção na tela.
// Versão: 1.15 | Data: 22/12/2026
// v1.15 (22/12/2026): CONTAR EM OUTRO MÊS (record-routing.ts). Cada linha diz
// se conta aqui (`excluded`/`movedTo`) e de onde veio (`movedFrom`): os levados
// para outro mês seguem listados no mês de origem, fora da conta — é ali que se
// desfaz —, e os trazidos entram na lista buscados pelo id, com o mesmo recorte
// do cálculo. Um trazido que não casa mais as condições do indicador vira aviso
// (detailBroughtMissingNote) em vez de sumir calado. `countedTotal` é a
// contagem que CONTA; `excludedIds` saiu (a gravação virou delta). O painel
// ainda recebe os indicadores do plano, a vigência, o mês apurado e os valores
// digitados à mão — para não depender de quem o abriu.
// Versão: 1.14 | Data: 28/11/2026
// v1.14: desmarcados POR INDICADOR de novo; no derivado, as linhas saem das
// origens pela composição (valor cru) e a marcação é a do PRÓPRIO derivado.
// Versão: 1.13 | Data: 28/11/2026
// v1.13: indicador derivado LINEAR (A − B…) LISTA os próprios registros — os
// das origens, com o valor líquido por registro (coeficiente × valor); quem se
// anula (a venda Outbound, em Totais − Outbound) não entra. Desmarcados são a
// UNIÃO do lançamento (excludedRecordIds) em todo fator.
// Versão: 1.12 | Data: 27/11/2026
// v1.12: indicador DERIVADO (realizedFrom "indicators") não tem operandos de
// registro — factorOperands devolve [] e o fator sai com detailDerivedNote.
// Versão: 1.11 | Data: 27/11/2026
// v1.11: REGISTROS DESMARCADOS (inputs.excluded do lançamento). A listagem
// segue SEM aplicá-los — é ela que permite remarcar —, e cada linha carrega
// `excluded`: fora do Σ, sem "Vale" e descontada da contagem confrontada.
// `excludedCount` por bloco e `excludedIds` (lista completa) por fator.
// Versão: 1.10 | Data: 28/09/2026
// v1.10: CRITÉRIO DE CRÉDITO POR MEMBRO (factor.memberCredit). O recorte do
// membro sai de memberScopeFor — o MESMO do engine — como alternativas
// DISJUNTAS; operandRecordQuery devolve uma config por alternativa (`configs`)
// e loadOperandRecords junta as listas e soma as contagens. O aviso do
// critério (detailCreditNote) vai junto; o de equipe só nos modos que a usam.
// Versão: 1.9 | Data: 29/08/2026
// v1.9: VAZAMENTO DE PLANO entre pessoas. A matriz do detalhe enumerava
// membro × plano pela presença de LANÇAMENTO, enquanto a Visão geral enumera
// pelos membros CONFIGURADOS (explicitMemberIds) — duas metades do MESMO
// export discordando sobre quem está no plano. Como estreitar `memberIds` não
// apaga os `comp_entries` já gravados, quem saiu do plano continuava levando
// os indicadores dele para a própria aba Det-<Nome>. DetailPlan passa a
// carregar `memberIds` (operações resolvidas VIVAS, como no recompute) e as
// duas passadas compartilham o gate único `planAppliesToMember`.
// Versão: 1.8 | Data: 28/08/2026
// v1.8: (a) BÔNUS na aba de detalhe — CompDetailPlan.bonuses sai do MESMO
// `derived` que alimenta o monthTotal (inputs.bonuses, sem consulta nova). O
// bônus entra no total (computeEntry) mas não tinha linha: a aba fechava com
// um "Total" que incluía um valor ausente dela inteira, justo no documento
// onde se vai conferir. (b) CRÉDITO DE EQUIPE — com factor.memberTeams a
// listagem passa a trazer registros em nome dos liderados, e um warning
// (detailTeamNote) diz de quem são: sem isso o líder lê nomes que não são os
// dele e conclui que a conta está errada.
// Versão: 1.0 | Data: 16/08/2026
// Detalhamento por REGISTRO da remuneração — núcleo ÚNICO da pergunta "quais
// registros compõem este membro × fator × mês", consumido pelo diálogo de
// conferência da tela (app/(app)/operacao/remuneracao/detail-actions.ts) e
// pelas abas Det-<Nome> do export p/ Google Planilhas
// (lib/export/comp-detail-sheet.ts). Tela e planilha NUNCA podem divergir —
// por isso a montagem do recorte vive num choke point só (factorRecordQuery).
//
// REGRA DE OURO: a listagem é EVIDÊNCIA, nunca a fonte do número. O realizado
// por membro×fator continua saindo do cálculo (computeEntry sobre o snapshot
// de runCalculatedWidget, via statementBreakdown) — aqui ele é apenas exibido
// AO LADO da soma dos registros listados, com nota quando divergirem. Jamais
// recalcule o realizado a partir desta lista.
//
// O recorte espelha, campo a campo, o que o engine manda ao runCalculatedWidget
// (lib/comp/engine.ts): período do mês APURADO (apuracaoRef → monthPeriod),
// `factor.filters` e, por ÚLTIMO, o filtro de membro do memberFilterFor (o
// mesmo helper, importado — nunca reimplementado). A consulta em si é o funil
// canônico do modo lista (runRecordListWindow), que já resolve predicado de
// sub-fonte, coluna de data por fonte, nome→id de FK, grupo canônico de
// responsável e a regra 0052 dos mocks.
//
// Divergências ESTRUTURAIS entre a lista e a agregação viram `warnings`
// visíveis (nunca silêncio): condição em campo que o modo lista descarta e
// operando com escopo de fonte fora do recorte do fator.
import type { SupabaseClient } from "@supabase/supabase-js";

import {
  commissionMemory,
  DETAIL_DROPPED_FILTER_NOTE,
  DETAIL_UNSUPPORTED_FIELD_NOTE,
  detailAggNote,
  detailBroughtMissingNote,
  detailMergedAggNote,
  detailCreditNote,
  detailDerivedLabel,
  detailDerivedNote,
  detailTeamNote,
  detailTruncatedNote,
  factorPayoutFormula,
} from "@/lib/comp/commission-label";
import {
  commissionRolesOf,
  resolvedUnitValue,
  tierLadder,
  type UnitValue,
} from "@/lib/comp/payout-math";
import { loadCorrespondences } from "@/lib/correspondences";
import {
  loadOperationScopes,
  type OperationScope,
} from "@/lib/config/operation-scope";
import {
  canonicalOf,
  loadResponsibleCanon,
  type ResponsibleCanon,
} from "@/lib/config/responsible-canon";
import { loadSources } from "@/lib/config/sources";
import { statementBreakdown } from "@/lib/export/comp";
import {
  recordCellValue,
  recordColumnValue,
  recordRefLabel,
  resolveRecordRef,
  type RecordLabels,
} from "@/lib/export/record-cells";
import { isCoreDef } from "@/lib/records/core-defs";
import { expandAggFormula } from "@/lib/records/formula-deps";
import type { AggCondition } from "@/lib/records/formulas";
import type { FieldDefinition, RecordRow } from "@/lib/records/types";
import type { SourceDef, SourceKey } from "@/lib/sources";
import {
  basisKeysFor,
  isManualBasisKey,
  basisMetric,
  lowerSourceScopedOperands,
  parseCondBasisKey,
} from "@/lib/widgets/calc-metrics";
import { loadCurrencyRates, yearQuarterOf } from "@/lib/widgets/currency";
import { buildAvailableFields, type AvailableField } from "@/lib/widgets/fields";
import { formulaScopedSources } from "@/lib/widgets/metric-sources";
import { scopedAuxPeriod, type DashboardPeriod } from "@/lib/widgets/period";
import {
  listFilterFieldSupported,
  runRecordListWindow,
} from "@/lib/widgets/record-list";
import { createTaskLimiter, WIDGET_TASK_CONCURRENCY } from "@/lib/widgets/task-limiter";
import {
  AGG_LABELS,
  type Aggregation,
  type FilterOp,
  type WidgetConfig,
  type WidgetFilter,
} from "@/lib/widgets/types";

import {
  loadTargetsByMember,
  memberCreditField,
  memberScopeFor,
  operationMembersFromScopes,
  resolveTargetRates,
  type CompEntryRow,
  type CompPlanRow,
} from "./engine";
import { makeOrFilter } from "@/lib/widgets/or-filter";
import {
  apuracaoRef,
  commissionFactorIds,
  commissionLabel,
  commissionTakesExtra,
  explicitMemberIds,
  monthPeriod,
  derivedSourceFactorIds,
  isDerivedFactor,
  linearOriginCoefficients,
  parseCompEntryInputs,
  parseCompPlanConfig,
  planCoversMonth,
  roundMoney,
  ymKey,
  type CompBreakdown,
  type CompCommissionBlock,
  type CompCommissionBlockBreakdown,
  type CompCommissionExtra,
  type CompCommissionExtraBreakdown,
  type CompDetailGrouping,
  type CompFactorBreakdown,
  type CompFactor,
  type CompFactorGrouping,
  type CompPlanConfig,
  type CompPlanVigencia,
} from "./model";
import {
  adjustedRecordIds,
  anyMonthPeriod,
  commissionRoute,
  factorRoute,
  loadRecordMoves,
  movesByMember,
  onlyRecordsFilter,
  recordOrigins,
  routeIncludeIds,
  routeTargetOf,
  rowCounts,
  type FactorRoute,
  type RecordMove,
  type RecordOrigin,
  type RouteTarget,
} from "./record-routing";

/** Registros listados por fator (janela; acima disso a lista é truncada com nota). */
export const MAX_DETAIL_ROWS_PER_FACTOR = 200;
/**
 * Orçamento de linhas somando TODOS os fatores de um export. Fica abaixo do
 * teto do validador (MAX_DETAIL_ROWS_TOTAL) porque a aba tem linhas de
 * ESTRUTURA além dos registros — a folga é cobrada por fator, abaixo.
 */
export const MAX_DETAIL_ROWS_BUDGET = 5000;
/**
 * Linhas de estrutura cobradas do orçamento por fator: cabeçalho do fator,
 * cabeçalho de colunas, subtotal, respiro, mais o rateio do cabeçalho do plano
 * e do bloco da pessoa. Pedir a mais é barato; pedir a menos estoura o teto
 * do validador e o export perde o detalhamento inteiro.
 */
const DETAIL_ROWS_OVERHEAD = 10;
/** Teto de consultas por export (membros × planos × fatores). */
export const MAX_DETAIL_QUERIES = 400;

export interface CompDetailRecordRow {
  id: string;
  date: string;
  title: string;
  sourceLabel: string;
  responsibleLabel: string;
  stage: string;
  /** Valor do campo DESTE operando, CRU (a formatação é da planilha/da tela). */
  value: number | null;
  /** Texto do campo quando ele não é numérico (unified:/match:). */
  valueText: string;
  /**
   * Quanto ESTE registro vale em reais para a remuneração — o elo que a lista
   * sozinha não mostrava. null quando a relação não é linear (ver unitValue em
   * lib/comp/payout-math.ts): aí um número enganaria.
   */
  contribution: number | null;
  /**
   * Parcelas que compõem o `value` desta linha, por CAMPO ("MRR do contrato").
   * Só existe em bloco FUNDIDO (é lá que a coluna de valor mostra o rótulo do
   * principal e o dinheiro pode vir de outro campo); parcela zerada fica de
   * fora, para não encher a coluna de "R$ 0,00 de X".
   */
  parts: { label: string; value: number }[];
  /**
   * Registro DESMARCADO neste lançamento (`inputs.excluded`): o engine o tira
   * do realizado, e aqui ele segue listado — é o que permite remarcá-lo — mas
   * fora do Σ e sem "Vale".
   */
  excluded: boolean;
  /**
   * "AAAA-MM" do mês em que ele conta, quando foi levado daqui para outro.
   * Como o desmarcado: listado, mas fora da conta deste mês (`rowCounts`).
   */
  movedTo: string | null;
  /** "AAAA-MM" de onde ele veio, quando foi trazido para este mês. */
  movedFrom: string | null;
  /**
   * "AAAA-MM" do mês de origem quando a data dele NÃO é deste mês. Difere do
   * `movedFrom` em quem está aqui só por causa de uma comissão: o indicador
   * segue contando na origem.
   */
  origin: string | null;
  /**
   * Comissões em que ele conta DIFERENTE deste indicador ("here" = neste mês).
   * Vazio no caso comum, em que a comissão acompanha o indicador.
   */
  commissions: CompDetailRowCommission[];
}

/** Uma comissão que não conta o registro como o indicador conta. */
export interface CompDetailRowCommission {
  id: string;
  label: string;
  to: RouteTarget;
  /** Pago como adicional, à parte dos outros registros. */
  extra?: true;
}

/** Um degrau da escada de faixas, pronto para exibição. */
export interface CompDetailTier {
  fromPct: number;
  ratePct?: number;
  amount?: number;
  applied: boolean;
  reached: boolean;
}

/** Memória de UM bloco de comissão: o que multiplicou o quê, e a escada. */
export interface CompDetailCommission {
  blockId: string;
  label: string;
  /** pct | flat | per_unit — define a unidade do valor de cada degrau. */
  kind: "pct" | "flat" | "per_unit";
  /** Unidade do limiar das faixas: atingimento % ou realizado absoluto. */
  tierBy: "attainment" | "realized";
  /** Limiar em R$ (tierBy "realized" sobre fator monetário). */
  triggerMoney: boolean;
  /** Rótulo do fator-gatilho ("Reuniões") — usado na frase da meta. */
  triggerLabel: string;
  /**
   * META do fator-gatilho, em BRL quando o alvo é em moeda. Com tierBy
   * "attainment" é ela que dá sentido ao "A partir de 50%" — sem ela a escada
   * fala em percentual de coisa nenhuma. null = sem alvo apurado.
   */
  triggerTarget: number | null;
  /** Realizado do gatilho, para a frase "X de meta Y". */
  triggerRealized: number | null;
  /** "20% × R$ 9.450,00 (Vendas) = R$ 1.890,00" — de commissionMemory. */
  formula: string | null;
  /** Faixa aplicada + gatilho, ou o motivo do zero. */
  tierNote: string;
  memberTiers: boolean;
  value: number;
  tiers: CompDetailTier[];
}

/**
 * Um OPERANDO da fórmula do fator — a unidade real do cálculo. Cada operando
 * tem recorte próprio (fontes, condições de SOMASE, escopo de fonte), então
 * cada um vira um bloco com sua própria lista e seu próprio subtotal.
 */
export interface CompDetailOperand {
  /** "Soma de MRR do contrato" | "Contagem de registros". */
  label: string;
  /** Rótulo da coluna de valor ("MRR do contrato" | "Registros"). */
  valueLabel: string;
  /** "Soma de MRR do contrato · 42 registros no recorte". */
  aggNote: string;
  rows: CompDetailRecordRow[];
  /** Σ da coluna listada; null quando o campo não é somável (unified:/match:). */
  listedSum: number | null;
  /** Tamanho do recorte inteiro (contagem exata), mesmo com lista truncada. */
  total: number;
  truncated: boolean;
  /** Quantos dos registros LISTADOS estão desmarcados (fora do cálculo). */
  excludedCount: number;
  /**
   * Quantos registros do recorte CONTAM neste mês (sem os desmarcados e os
   * levados para outro). null = não dá para saber: lista truncada com registros
   * fora da conta, que podem estar além da janela.
   */
  countedTotal: number | null;
  /**
   * Rótulos dos operandos DOBRADOS neste bloco (engrenagem). Vazio = bloco de
   * um operando só. É o sinal de fusão para os consumidores — antes eles
   * comparavam o label com "Somados", que quebra assim que o rótulo muda.
   */
  mergedFrom: string[];
  /**
   * Parcelas do Σ quando as partes NÃO compartilham a unidade (ex.: uma soma
   * em R$ dobrada com uma contagem): somá-las daria um número sem significado,
   * e omitir sem dizer nada esconde o cálculo. Vazio no caso homogêneo.
   */
  sumParts: { label: string; value: number; money: boolean }[];
  warnings: string[];
}

export interface CompDetailFactor {
  factorId: string;
  label: string;
  money: boolean;
  /** AUTORIDADE — realizado efetivo do fator (computeEntry). */
  realized: number | null;
  /** Conta do valor por atingimento: "base × peso × ating. = valor". */
  payoutFormula: string | null;
  /** Comissões que este fator dispara e/ou embasa, com a escada completa. */
  commissions: CompDetailCommission[];
  operands: CompDetailOperand[];
  /**
   * Quantidade listada que DEVE bater com o realizado — só existe quando a
   * fórmula é UM operando puro (Σ de uma soma, contagem de uma contagem).
   * Fórmula que combina operandos não tem um número único a confrontar, e
   * inventar um seria o alarme falso que essa tela existe para evitar.
   */
  listedForCompare: number | null;
  /**
   * O que foi DIGITADO à mão neste lançamento e vale mais que a conta deste
   * indicador ("Realizado", "Total do mês"…). Enquanto existir, mexer nos
   * registros pode não mudar o que a pessoa recebe — a tela precisa dizer.
   */
  manual: string[];
  warnings: string[];
}

export interface CompDetailPlan {
  planId: string;
  planName: string;
  factors: CompDetailFactor[];
  /** Todos os blocos de comissão do plano (bloco próprio no detalhamento). */
  commissions: CompDetailCommission[];
  /**
   * Bônus do lançamento. Não têm registros por trás (são valores manuais com
   * um motivo), mas ENTRAM no total do mês (`computeEntry`) — sem eles a aba
   * fechava com um "Total" que incluía um valor ausente da aba inteira, que é
   * justamente o documento onde se vai conferir. `[]` quando não há.
   */
  bonuses: { label: string; amount: number }[];
  /** Adicionais da comissão, pelo mesmo motivo: entram no total do mês. */
  extras: CompCommissionExtraBreakdown[];
}

export interface CompDetailMember {
  memberId: string;
  label: string;
  tabName: string;
  plans: CompDetailPlan[];
  monthTotal: number | null;
}

/** Plano já resolvido para o mês (período apurado, alvos e taxas). */
export interface DetailPlan {
  row: CompPlanRow;
  config: CompPlanConfig;
  period: DashboardPeriod;
  targetRates: Record<string, number | null>;
  entryByMember: Map<string, CompEntryRow>;
  /** Registros que contam em outro mês (de QUALQUER lançamento do plano). */
  movesByMember: Map<string, RecordMove[]>;
  targetsByMember: Map<string, Record<string, number | null>>;
  /**
   * Membros CONFIGURADOS do plano (memberIds ∪ operações resolvidas), ou null
   * quando o plano vale para todos os ativos. É o mesmo critério da Visão geral
   * (`explicitMemberIds`) — e não a presença de LANÇAMENTO: estreitar a
   * lista de membros não apaga os `comp_entries` já gravados, então quem saiu
   * do plano continua com entry e vazaria para o detalhe os indicadores de um
   * plano que não é dele.
   */
  memberIds: Set<string> | null;
}

export interface CompDetailContext {
  year: number;
  month: number;
  sources: SourceDef[];
  allFields: FieldDefinition[];
  available: AvailableField[];
  canon: ResponsibleCanon;
  nameById: Map<string, string | null>;
  // Rótulos de FK das linhas listadas. Só responsáveis (as demais colunas do
  // detalhe não são FK) e derivados do canon que o módulo já carrega — o
  // `collectRecordFkLabels` custaria uma consulta POR FATOR para chegar ao
  // mesmo resultado (apelido exibe o nome do principal).
  fkLabels: RecordLabels;
  plans: DetailPlan[];
  /** record_type → fonte RAIZ (rótulo/coluna de data da linha). */
  rootByRecordType: Map<string, SourceDef>;
}

/**
 * Carrega UMA vez o que todo detalhamento do mês precisa: catálogo de fontes,
 * campos, correspondências, canon, planos ativos (config parseado fail-closed),
 * lançamentos do mês e alvos/cotações por plano. `memberIds` é o conjunto de
 * membros que serão consultados — os alvos são carregados só para eles.
 */
export async function loadCompDetailContext(
  supabase: SupabaseClient,
  opts: {
    orgId: string | null;
    year: number;
    month: number;
    memberIds: string[];
    planIds?: string[];
    /**
     * Aceita plano DESLIGADO. O painel abre sobre a grade, que mostra o plano
     * esteja ele ativo ou não (cópia nasce desligada para ser conferida antes);
     * o export segue só com os ativos.
     */
    includeInactive?: boolean;
  }
): Promise<CompDetailContext> {
  const plansQuery = supabase
    .from("comp_plans")
    .select("id, name, active, base_amount_default, config");
  const [sources, correspondences, fieldsRes, rates, canon, respRes, plansRes] =
    await Promise.all([
      loadSources(supabase, opts.orgId),
      loadCorrespondences(supabase, opts.orgId),
      supabase
        .from("field_definitions")
        .select(
          "field_key, label, data_type, formula, applies_to, currency_code, currency_mode, allow_negative, show_as_percent"
        ),
      loadCurrencyRates(supabase, opts.orgId),
      loadResponsibleCanon(supabase),
      // TODOS os responsáveis (apelidos/inativos inclusos): o memberFilterFor
      // casa por CONJUNTO de nomes do grupo canônico.
      supabase.from("responsibles").select("id, display_name"),
      opts.includeInactive ? plansQuery : plansQuery.eq("active", true),
    ]);

  const allFields = (fieldsRes.data ?? []) as FieldDefinition[];
  const available = buildAvailableFields(allFields, correspondences, sources);
  const nameById = new Map(
    ((respRes.data ?? []) as { id: string; display_name: string | null }[]).map(
      (r) => [r.id, r.display_name]
    )
  );

  const planRows = ((plansRes.data ?? []) as CompPlanRow[]).filter(
    (p) => !opts.planIds || opts.planIds.includes(p.id)
  );
  const parsed = planRows
    .map((row) => ({ row, config: parseCompPlanConfig(row.config) }))
    .filter((p): p is { row: CompPlanRow; config: CompPlanConfig } =>
      Boolean(p.config)
    )
    // Vigência: o detalhamento do mês só considera planos que o cobrem.
    .filter((p) => planCoversMonth(p.config, opts.year, opts.month));

  const planIds = parsed.map((p) => p.row.id);
  const [entriesRes, moves] = await Promise.all([
    parsed.length
      ? supabase
          .from("comp_entries")
          .select(
            "id, plan_id, responsible_id, base_amount, inputs, computed, total, mirror_record_id, published_at"
          )
          .in("plan_id", planIds)
          .eq("period_year", opts.year)
          .eq("period_month", opts.month)
      : Promise.resolve({ data: [] as unknown[] }),
    loadRecordMoves(supabase, { planIds, memberIds: opts.memberIds }),
  ]);
  const entries = (entriesRes.data ?? []) as (CompEntryRow & {
    plan_id: string;
  })[];

  const plans: DetailPlan[] = await Promise.all(
    parsed.map(async ({ row, config }) => {
      // Janela APURADA (M-1 quando config.apuracao): o call site fala SEMPRE o
      // mês do lançamento — deslocar aqui fora leria M-2.
      const ref = apuracaoRef(opts.year, opts.month, config);
      const period = monthPeriod(ref.year, ref.month, sources);
      const targetsByMember = opts.memberIds.length
        ? await loadTargetsByMember(supabase, {
            year: opts.year,
            month: opts.month,
            config,
            memberIds: opts.memberIds,
            canon,
          })
        : new Map<string, Record<string, number | null>>();
      const entryByMember = new Map(
        entries
          .filter((e) => e.plan_id === row.id)
          .map((e) => [e.responsible_id, e as CompEntryRow])
      );
      // Membros configurados (subárvore de operações resolvida VIVA, como no
      // recompute e na Visão geral). null = plano de todos os ativos.
      const opScopes = config.memberOperationIds?.length
        ? await loadOperationScopes(supabase, config.memberOperationIds)
        : new Map<string, OperationScope>();
      const explicit = explicitMemberIds(
        config,
        Object.values(operationMembersFromScopes(opScopes, canon)).flat()
      );
      return {
        row,
        config,
        period,
        targetRates: resolveTargetRates(config, rates, yearQuarterOf(period.to)),
        entryByMember,
        movesByMember: movesByMember(moves.filter((m) => m.planId === row.id)),
        targetsByMember,
        memberIds: explicit === null ? null : new Set(explicit),
      };
    })
  );

  const responsibles: Record<string, string> = {};
  for (const [id] of nameById) {
    const label = nameById.get(canonicalOf(id, canon)) ?? nameById.get(id);
    if (label) responsibles[id] = label;
  }

  const rootByRecordType = new Map<string, SourceDef>();
  for (const s of sources) {
    if (s.parentKey) continue; // sub-fonte compartilha o record_type da pai
    if (!rootByRecordType.has(s.recordType)) rootByRecordType.set(s.recordType, s);
  }

  return {
    year: opts.year,
    month: opts.month,
    sources,
    allFields,
    available,
    canon,
    nameById,
    fkLabels: { responsibles },
    plans,
    rootByRecordType,
  };
}

/**
 * Um operando da fórmula, já resolvido para consulta. Espelha 1:1 uma chave de
 * basis do runCalculatedWidget — que é a unidade real de consulta do cálculo.
 */
export interface FactorOperand {
  /**
   * Chave ESTÁVEL do operando (1ª chave de basis do recorte) — é ela que a
   * engrenagem grava em `config.detailGrouping` para dizer quem fica separado.
   */
  key: string;
  /** Campo agregado ("*" = contagem de linhas). */
  field: string;
  /** Agregações que a fórmula pede sobre este campo (avg emite sum + count). */
  aggs: Set<Aggregation>;
  /** Condições do SOMASE/CONT.SE e/ou o predicado do escopo de fonte. */
  conds: AggCondition[];
  /** Fonte do operando escopado (`agg:…@<fonte>`), quando houver. */
  scope?: SourceKey;
  /** Rótulo do campo p/ a coluna de valor. */
  fieldLabel: string;
  /** "Soma de MRR do contrato" | "Contagem de registros". */
  label: string;
}

/** Agregação efetiva do operando: sum+count juntos vieram de uma MÉDIA. */
function effectiveAgg(aggs: Set<Aggregation>): Aggregation {
  if (aggs.has("sum") && aggs.has("count")) return "avg";
  return aggs.has("sum") ? "sum" : "count";
}

function operandLabel(field: string, agg: Aggregation, fieldLabel: string): string {
  if (agg === "count" && (field === "*" || !field)) return "Contagem de registros";
  return `${AGG_LABELS[agg]} de ${fieldLabel}`;
}

/**
 * OPERANDOS do fator, reproduzindo o lowering do runCalculatedWidget passo a
 * passo (expandAggFormula → lowerSourceScopedOperands → basisKeysFor). É o que
 * garante que a listagem enxergue o MESMO recorte do cálculo: campo calculado
 * agregado aninhado já expandido, operando com escopo de fonte já abaixado para
 * chave condicional, e as condições de SOMASE presentes.
 *
 * Chaves de basis do mesmo recorte (mesmo campo + mesmas condições + mesmo
 * escopo) colapsam num operando só — uma MÉDIA gera `sum:` e `count:` sobre a
 * mesma consulta e não deve virar dois blocos idênticos.
 */
export function factorOperands(
  ctx: CompDetailContext,
  factor: CompFactor
): FactorOperand[] {
  // Derivado: a fórmula fala de outros indicadores, não de registros.
  if (isDerivedFactor(factor)) return [];
  const fieldByKey = new Map(
    ctx.allFields.filter((f) => !isCoreDef(f)).map((f) => [f.field_key, f])
  );
  const expanded = expandAggFormula(factor.formula, (k) => fieldByKey.get(k));
  const lowered = lowerSourceScopedOperands(expanded, ctx.sources);

  const byRecorte = new Map<string, FactorOperand>();
  for (const key of basisKeysFor(lowered)) {
    // Base manual (0142): o detalhamento lista os REGISTROS que compõem o
    // realizado, e um número digitado não é composto por registro nenhum.
    // (Hoje a Remuneração nem oferta o operando — ver plan-editor.tsx —, mas
    // uma fórmula herdada poderia citá-lo.)
    if (isManualBasisKey(key)) continue;
    const cond = parseCondBasisKey(key);
    const metric = basisMetric(key);
    const field = metric.field || "*";
    const conds = cond?.conds ?? [];
    const scope = cond?.scope;
    const gk = JSON.stringify([field, conds, scope ?? null]);
    const cur = byRecorte.get(gk);
    if (cur) {
      cur.aggs.add(metric.agg);
      continue;
    }
    byRecorte.set(gk, {
      key,
      field,
      aggs: new Set([metric.agg]),
      conds,
      ...(scope ? { scope } : {}),
      fieldLabel: recordRefLabel(field, ctx.allFields),
      label: "",
    });
  }

  return [...byRecorte.values()].map((op) => {
    const agg = effectiveAgg(op.aggs);
    return { ...op, label: operandLabel(op.field, agg, op.fieldLabel) };
  });
}

/**
 * Condições do operando (SOMASE / predicado do escopo) como filtros que o MODO
 * LISTA sabe aplicar. NÃO dá para reusar o `condFilters` do RPC aqui: ele emite
 * operadores INTERNOS (`eq_ci`/`neq_ci`/`*_num`, normalizados na 0050) que o
 * funil da listagem não traduz e DESCARTA em silêncio — o filtro sumiria e o
 * recorte voltaria a ser "tudo do responsável", que é justamente o bug que este
 * módulo corrige. O mapeamento é direto e sem operador interno.
 *
 * Limitação assumida: o RPC compara texto normalizado (trim + minúsculas) e
 * número com cast; aqui a comparação é literal. Valor gravado fora do padrão
 * pode ficar de FORA da listagem — erra para menos, nunca para mais.
 */
function listCondFilters(conds: AggCondition[]): WidgetFilter[] {
  const OPS: Record<string, FilterOp> = {
    "=": "eq",
    "<>": "neq",
    "<": "lt",
    ">": "gt",
    "<=": "lte",
    ">=": "gte",
  };
  const out: WidgetFilter[] = [];
  for (const c of conds) {
    if (c.op === "or") {
      out.push(makeOrFilter(listCondFilters(c.any ?? [])));
      continue;
    }
    if (c.op === "is_null" || c.op === "not_null") {
      out.push({ field: c.ref, op: c.op });
      continue;
    }
    if (c.op === "in") {
      out.push({
        field: c.ref,
        op: "in",
        value: Array.isArray(c.value) ? c.value : [c.value],
      });
      continue;
    }
    const op = OPS[c.op];
    if (!op) continue;
    out.push({
      field: c.ref,
      op,
      value: typeof c.value === "boolean" ? String(c.value) : c.value,
    });
  }
  return out;
}

/**
 * Predicado de "registro útil" para um operando, derivado do SQL da RPC
 * (0054): `sum`/`avg` operam sobre `nullif(campo,'')::numeric` e `count(campo)`
 * conta `nullif(campo,'')` — ou seja, campo vazio/nulo NÃO contribui. Sem esse
 * recorte a listagem enche de linhas "R$ 0,00" que o cálculo ignorou.
 * `count(*)` (campo "*") não filtra nada: ali o recorte É a linha.
 */
function nonEmptyFilters(field: string): WidgetFilter[] {
  if (!field || field === "*") return [];
  if (!listFilterFieldSupported(field)) return [];
  const out: WidgetFilter[] = [{ field, op: "not_null" }];
  // custom:<k> mora como TEXTO no jsonb — string vazia existe e o RPC a
  // descarta. Coluna numérica do núcleo não leva o `neq ""` (o PostgREST
  // rejeitaria o literal vazio num numérico).
  if (field.startsWith("custom:")) out.push({ field, op: "neq", value: "" });
  return out;
}

export type FactorQuery =
  | {
      ok: true;
      // Uma config por alternativa DISJUNTA do recorte de membro (v1.10): a
      // união é o recorte. No caso clássico, exatamente uma.
      configs: WidgetConfig[];
      period: DashboardPeriod;
      warnings: string[];
    }
  | { ok: false; error: string };

/**
 * CHOKE POINT do recorte de UM operando — espelha a consulta que o
 * runCalculatedWidget dispara para a chave de basis correspondente:
 *  - universo: fontes do fator ∪ fontes dos operandos escopados; operando COM
 *    escopo roda como perna só da fonte dele (e com a coluna de data DELA);
 *  - filtros, nesta ordem: `factor.filters` → filtro de membro → condições do
 *    operando (SOMASE / predicado do escopo) → recorte de "campo preenchido".
 * A ordem dos dois primeiros é carregada: mantenha idêntica à do engine.
 */
export function operandRecordQuery(
  ctx: CompDetailContext,
  plan: DetailPlan,
  factor: CompFactor,
  operand: FactorOperand,
  memberId: string
): FactorQuery {
  const scope = memberScopeFor(factor, memberId, ctx.canon, ctx.nameById);
  if ("error" in scope) return { ok: false, error: scope.error };

  const warnings: string[] = [];
  const memberKey = canonicalOf(memberId, ctx.canon) ?? memberId;
  const credit = factor.memberCredit?.[memberKey];
  if (credit) {
    const field = memberCreditField(factor);
    const fieldLabel =
      field === "responsible_id"
        ? "Responsável"
        : (ctx.available.find((a) => a.field === field)?.label ?? field);
    warnings.push(detailCreditNote(credit, fieldLabel));
  }
  // Com crédito de equipe, a lista traz registros em nome de outras pessoas —
  // dizer de quem evita que o líder leia isso como erro de cálculo. Só nos
  // critérios que usam o próprio membro (os outros ignoram a equipe).
  const team =
    credit === "all" || credit === "unassigned"
      ? undefined
      : factor.memberTeams?.[memberKey];
  if (team && team.length > 0) {
    const nomes = team
      .map((id) => ctx.nameById.get(id))
      .filter((n): n is string => Boolean(n && n.trim() !== ""));
    if (nomes.length > 0) warnings.push(detailTeamNote(nomes));
  }
  if ((factor.filters ?? []).some((f) => !listFilterFieldSupported(f.field)))
    warnings.push(DETAIL_DROPPED_FILTER_NOTE);
  if (operand.field !== "*" && !listFilterFieldSupported(operand.field))
    warnings.push(DETAIL_UNSUPPORTED_FIELD_NOTE);

  const factorSources = factor.sources ?? [];
  const sources = operand.scope
    ? [operand.scope]
    : factorSources.length > 0
      ? [...new Set([...factorSources, ...scopedSourcesOf(ctx, factor)])]
      : factorSources;
  // Operando escopado janela pela coluna de data da PRÓPRIA fonte (mesma regra
  // da perna auxiliar do engine).
  const period = operand.scope
    ? (scopedAuxPeriod(plan.period, operand.scope, ctx.sources) ?? plan.period)
    : plan.period;

  return {
    ok: true,
    warnings,
    period,
    configs: scope.alternatives.map((memberFilters) => ({
      source: "records",
      sources,
      dimensions: [],
      metrics: [],
      filters: [
        ...(factor.filters ?? []),
        ...memberFilters,
        ...listCondFilters(operand.conds),
        ...nonEmptyFilters(operand.field),
      ],
      visual_type: "tabela",
      settings: { rowMode: "records" },
    })),
  };
}

/** Fontes citadas por operandos com escopo, já na fórmula EXPANDIDA. */
function scopedSourcesOf(
  ctx: CompDetailContext,
  factor: CompFactor
): SourceKey[] {
  const fieldByKey = new Map(
    ctx.allFields.filter((f) => !isCoreDef(f)).map((f) => [f.field_key, f])
  );
  return formulaScopedSources(
    expandAggFormula(factor.formula, (k) => fieldByKey.get(k))
  );
}

/** O que foge do padrão num indicador, visto do mês do contexto. */
function routeFor(
  ctx: CompDetailContext,
  plan: DetailPlan,
  memberId: string,
  factorId: string
): FactorRoute {
  return factorRoute({
    inputs: parseCompEntryInputs(plan.entryByMember.get(memberId)?.inputs),
    moves: plan.movesByMember.get(memberId) ?? [],
    factorId,
    ym: ymKey(ctx.year, ctx.month),
  });
}

/** Rotas que valem numa lista: a do indicador e a das comissões pagas sobre ele. */
interface ListRoutes {
  factorId: string;
  route: FactorRoute;
  commissions: {
    id: string;
    label: string;
    block: CompCommissionBlock;
    route: FactorRoute;
    /** Outro indicador também entra na conta dela: faltar num é normal. */
    shared: boolean;
  }[];
  origins: Map<string, RecordOrigin>;
  moves: RecordMove[];
}

function listRoutes(
  ctx: CompDetailContext,
  plan: DetailPlan,
  memberId: string,
  factorId: string
): ListRoutes {
  const moves = plan.movesByMember.get(memberId) ?? [];
  const route = routeFor(ctx, plan, memberId, factorId);
  return {
    factorId,
    route,
    commissions: (plan.config.commissions ?? []).flatMap((block, i) => {
      const quantities = commissionFactorIds(block);
      if (!quantities.includes(factorId)) return [];
      return [
        {
          id: block.id,
          label: commissionLabel(block, i),
          block,
          route: commissionRoute({
            moves,
            block,
            base: route,
            ym: ymKey(ctx.year, ctx.month),
          }),
          shared: quantities.length > 1,
        },
      ];
    }),
    origins: recordOrigins(moves),
    moves,
  };
}

/** Onde o registro conta no indicador e em cada comissão que difere dele. */
function rowTargets(
  routes: ListRoutes,
  recordId: string,
  origin: RecordOrigin | null
): { to: RouteTarget; commissions: CompDetailRecordRow["commissions"] } {
  const target = (route: FactorRoute, commissionId?: string) =>
    routeTargetOf({
      route,
      recordId,
      factorId: routes.factorId,
      commissionId,
      origin,
      moves: routes.moves,
    });
  const to = target(routes.route);
  return {
    to,
    commissions: routes.commissions
      .map((c) => ({
        id: c.id,
        label: c.label,
        to: target(c.route, c.id),
        ...(savedExtra(routes.moves, c.block, recordId)
          ? { extra: true as const }
          : {}),
      }))
      .filter((c) => c.to !== to || c.extra),
  };
}

/** O adicional gravado para o registro nesta comissão, em qualquer mês. */
function savedExtra(
  moves: readonly RecordMove[],
  block: CompCommissionBlock,
  recordId: string
): CompCommissionExtra | null {
  if (!commissionTakesExtra(block)) return null;
  return (
    moves.find((m) => m.commissionId === block.id && m.recordId === recordId)
      ?.extra ?? null
  );
}

/** R$ por unidade de um adicional com taxa própria; null = vale a da faixa. */
function extraUnit(routes: ListRoutes, recordId: string): UnitValue | null {
  for (const { block, route } of routes.commissions) {
    const rate = route.extras?.get(recordId)?.rate;
    if (rate == null || block.basisFactorId !== routes.factorId) continue;
    return {
      perUnit: block.kind === "per_unit" ? rate : rate / 100,
      kind: "commission",
      blockId: block.id,
    };
  }
  return null;
}

/**
 * R$ que a linha rende neste mês. O valor por unidade vem da comissão ou do
 * peso (unitValue); quando é da comissão, quem decide se a linha paga é a
 * escolha DELA, não a do indicador.
 */
function rowContribution(
  row: Pick<CompDetailRecordRow, "excluded" | "movedTo" | "commissions">,
  uv: UnitValue | null,
  value: number
): number | null {
  if (uv == null || !Number.isFinite(value)) return null;
  const own = row.commissions.find((c) => c.id === uv.blockId);
  const pays = own ? own.to === "here" : rowCounts(row);
  return pays ? roundMoney(uv.perUnit * value) : null;
}

function planStatement(plan: DetailPlan, memberId: string, label: string) {
  const entry = plan.entryByMember.get(memberId) ?? null;
  if (!entry) return null;
  return statementBreakdown({
    planName: plan.row.name,
    memberLabel: label,
    config: plan.config,
    baseAmountDefault: plan.row.base_amount_default,
    entry,
    targets: plan.targetsByMember.get(memberId) ?? {},
    targetRates: plan.targetRates,
  });
}

function toDetailRow(
  record: RecordRow,
  ctx: CompDetailContext,
  operand: FactorOperand,
  labels: RecordLabels,
  period: DashboardPeriod,
  // R$ por unidade do realizado; null = relação não linear (nada de inventar).
  uv: UnitValue | null,
  routes: ListRoutes,
  /** A data do registro é deste mês? (Não = foi buscado pelo id.) */
  own: boolean
): CompDetailRecordRow {
  const { route } = routes;
  const origin = own ? null : (routes.origins.get(record.id) ?? null);
  const { to, commissions } = rowTargets(routes, record.id, origin);
  const excluded = to === "none";
  const movedTo =
    route.movedOut.get(record.id) ?? (to === "here" || to === "none" ? null : to);
  const root = ctx.rootByRecordType.get(record.record_type);
  const dateRef =
    (root && period.fieldBySource?.[root.key]) ?? period.field ?? "closed_at";
  // `count(*)` não tem campo: cada linha vale 1 (é o que a contagem soma).
  const numeric =
    operand.field === "*" ? 1 : Number(resolveRecordRef(record, operand.field));
  return {
    id: record.id,
    date: recordCellValue(record, dateRef, ctx.allFields, labels),
    title: record.title ?? "—",
    sourceLabel: root?.label ?? record.record_type,
    responsibleLabel: recordCellValue(
      record,
      "responsible_id",
      ctx.allFields,
      labels
    ),
    stage: recordCellValue(record, "stage", ctx.allFields, labels),
    value: Number.isFinite(numeric) ? numeric : null,
    contribution: rowContribution(
      { excluded, movedTo, commissions },
      extraUnit(routes, record.id) ?? uv,
      numeric
    ),
    // recordColumnValue (não recordCellValue): resolve também `unified:` e
    // `match:`, que podem ser o campo do operando.
    valueText:
      operand.field === "*"
        ? ""
        : recordColumnValue(
            record,
            operand.field,
            ctx.allFields,
            labels,
            ctx.available
          ),
    // Preenchido só no colapso de bloco fundido (collapseRowsByRecord).
    parts: [],
    excluded,
    movedTo,
    movedFrom: route.movedIn.get(record.id) ?? null,
    origin: origin?.ym ?? null,
    commissions,
  };
}

/** Ids por consulta: a lista vai na URL do GET do PostgREST. */
const BROUGHT_IDS_CHUNK = 100;

/**
 * Registros trazidos de OUTRO mês: a janela de datas não os alcança, então são
 * buscados pelo id — com o MESMO recorte do operando (condições do indicador e
 * da pessoa), porque é assim que o cálculo os conta. Quem não atende mais às
 * condições não volta daqui, como não entra na conta.
 */
async function loadBroughtRecords(
  supabase: SupabaseClient,
  ctx: CompDetailContext,
  configs: WidgetConfig[],
  period: DashboardPeriod,
  ids: string[]
): Promise<RecordRow[]> {
  const chunks: string[][] = [];
  for (let i = 0; i < ids.length; i += BROUGHT_IDS_CHUNK)
    chunks.push(ids.slice(i, i + BROUGHT_IDS_CHUNK));
  const windows = await Promise.all(
    configs.flatMap((config) =>
      chunks.map((chunk) =>
        runRecordListWindow(
          supabase,
          { ...config, filters: [...config.filters, onlyRecordsFilter(chunk)] },
          anyMonthPeriod(period),
          ctx.available,
          ctx.sources,
          { offset: 0, maxRows: chunk.length }
        )
      )
    )
  );
  return windows.flatMap((w) => w.rows);
}

/** Registros de UM operando (janela + contagem exata do recorte). */
async function loadOperandRecords(
  supabase: SupabaseClient,
  ctx: CompDetailContext,
  plan: DetailPlan,
  factor: CompFactor,
  operand: FactorOperand,
  rowBudget: number,
  memberId: string,
  uv: UnitValue | null,
  routes: ListRoutes
): Promise<CompDetailOperand> {
  const { route } = routes;
  const valueLabel = operand.field === "*" ? "Registros" : operand.fieldLabel;
  const query = operandRecordQuery(ctx, plan, factor, operand, memberId);
  if (!query.ok) {
    return {
      label: operand.label,
      valueLabel,
      aggNote: operand.label,
      rows: [],
      listedSum: null,
      total: 0,
      truncated: false,
      excludedCount: 0,
      countedTotal: 0,
      mergedFrom: [],
      sumParts: [],
      warnings: [query.error],
    };
  }

  const maxRows = Math.max(0, Math.min(MAX_DETAIL_ROWS_PER_FACTOR, rowBudget));
  // Alternativas DISJUNTAS (v1.10): as listas se juntam sem duplicar e as
  // contagens exatas somam. Caso clássico = uma consulta só, como antes.
  const windows = await Promise.all(
    query.configs.map((config) =>
      runRecordListWindow(supabase, config, query.period, ctx.available, ctx.sources, {
        offset: 0,
        maxRows: maxRows + 1,
      })
    )
  );
  const own = windows.flatMap((w) => w.rows);
  // Os trazidos vêm PRIMEIRO: são a exceção que a pessoa quer conferir, e não
  // podem ser o pedaço cortado de uma lista longa. Quem já está na janela (a
  // data foi corrigida para dentro do mês) não se repete.
  const ownIds = new Set(own.map((r) => r.id));
  const broughtIds = [
    ...new Set(
      [route, ...routes.commissions.map((c) => c.route)].flatMap((r) => [
        ...r.movedIn.keys(),
      ])
    ),
  ].filter((id) => !ownIds.has(id));
  const brought =
    broughtIds.length > 0
      ? await loadBroughtRecords(
          supabase,
          ctx,
          query.configs,
          query.period,
          broughtIds
        )
      : [];
  const total = windows.reduce((a, w) => a + w.total, 0) + brought.length;
  const kept = [...brought, ...own].slice(0, maxRows);
  // A listagem NÃO tira os desmarcados nem os levados para outro mês (senão não
  // daria para desfazer): eles vêm na lista, marcados, e saem só da conta.
  const detailRows = kept.map((r) =>
    toDetailRow(
      r,
      ctx,
      operand,
      ctx.fkLabels,
      query.period,
      uv,
      routes,
      ownIds.has(r.id)
    )
  );
  // Campo que o modo lista não sabe resolver (unified:/match:) não vira Σ — um
  // número ali seria pior que a ausência dele.
  const summable =
    operand.field === "*" || listFilterFieldSupported(operand.field);
  const truncated = total > kept.length;
  const counted = detailRows.filter(rowCounts);
  // Lista cortada com registros fora da conta: parte deles pode estar além da
  // janela, e descontar só os visíveis daria uma contagem errada.
  const countedTotal =
    truncated && (route.excluded.size > 0 || route.movedOut.size > 0)
      ? null
      : total - (detailRows.length - counted.length);

  const warnings = [...query.warnings];
  if (truncated) warnings.push(detailTruncatedNote(kept.length, total));

  return {
    label: operand.label,
    valueLabel,
    aggNote: detailAggNote(operand.label, countedTotal ?? total),
    rows: detailRows,
    listedSum:
      summable && !truncated
        ? counted.reduce((a, r) => a + (r.value ?? 0), 0)
        : null,
    total,
    truncated,
    excludedCount: detailRows.filter((r) => r.excluded).length,
    countedTotal,
    mergedFrom: [],
    sumParts: [],
    warnings,
  };
}

/**
 * Agrupamento efetivo de um fator, já resolvido contra os operandos que existem
 * de fato. Traduz também o formato LEGADO (`separateByFactor`, chaves com bloco
 * próprio) — a conversão mora AQUI porque só aqui existe a lista de operandos:
 * o que não tinha bloco próprio passa a ser dobrado no PRIMEIRO que tinha, que
 * é o que o usuário esperava ao desmarcar.
 */
export function resolveFactorGrouping(
  operands: FactorOperand[],
  factorId: string,
  grouping: CompDetailGrouping | undefined
): CompFactorGrouping | null {
  const atual = grouping?.byFactor?.[factorId];
  if (atual) return atual;
  const legado = grouping?.separateByFactor?.[factorId];
  if (!legado || legado.length === 0) return null;
  const proprios = operands.filter((o) => legado.includes(o.key));
  const dobrados = operands.filter((o) => !legado.includes(o.key));
  if (proprios.length === 0 || dobrados.length === 0) return null;
  return { into: proprios[0].key, folded: dobrados.map((o) => o.key) };
}

/**
 * Agrupa os operandos para EXIBIÇÃO conforme `config.detailGrouping` (por
 * plano): o operando `into` vira o bloco PRINCIPAL e recebe os `folded`; quem
 * está fora dos dois mantém bloco próprio. Sem config, cada operando fica no
 * seu — o padrão. O principal sai na PRIMEIRA posição do grupo (é dele o
 * rótulo) e a ordem da fórmula é preservada entre os blocos.
 *
 * Isto é APRESENTAÇÃO: o recorte consultado de cada operando não muda, a fusão
 * acontece depois da consulta.
 */
export function groupOperands(
  operands: FactorOperand[],
  factorId: string,
  grouping: CompDetailGrouping | undefined
): FactorOperand[][] {
  const cfg = resolveFactorGrouping(operands, factorId, grouping);
  const soltos = () => operands.map((o) => [o]);
  if (!cfg || operands.length < 2) return soltos();
  const byKey = new Map(operands.map((o) => [o.key, o]));
  const principal = byKey.get(cfg.into);
  const dobrados = cfg.folded
    .filter((k) => k !== cfg.into)
    .map((k) => byKey.get(k))
    .filter((o): o is FactorOperand => o != null);
  // Config apontando para operando que não existe mais (fórmula editada):
  // volta ao padrão em vez de esconder bloco.
  if (!principal || dobrados.length === 0) return soltos();
  const dobradosKeys = new Set(dobrados.map((o) => o.key));
  const out: FactorOperand[][] = [];
  for (const o of operands) {
    if (dobradosKeys.has(o.key)) continue; // entra no principal, não em bloco próprio
    out.push(o.key === principal.key ? [principal, ...dobrados] : [o]);
  }
  return out;
}

/** Agregação efetiva soma um MONTANTE? (contagem não soma com dinheiro.) */
function operandSums(o: FactorOperand): boolean {
  return effectiveAgg(o.aggs) === "sum";
}

/**
 * Funde um grupo num bloco só: o PRINCIPAL (1º do grupo) empresta rótulo e
 * coluna de valor, e os dobrados entram nas linhas e no subtotal.
 *
 * O Σ só vira número único quando as partes compartilham a unidade. Misturar
 * uma soma em R$ com uma contagem daria um total sem significado (a contagem
 * entraria como zero), então nesse caso o bloco expõe as PARCELAS — nunca um
 * número silenciosamente errado, nem um "—" mudo.
 */
function mergeOperandBlocks(
  parts: { operand: FactorOperand; block: CompDetailOperand }[],
  money: boolean
): CompDetailOperand {
  if (parts.length === 1) return parts[0].block;
  const [principal, ...dobrados] = parts;
  const total = parts.reduce((a, p) => a + p.block.total, 0);

  const parcelas: { label: string; value: number; money: boolean }[] = [];
  let completo = true;
  for (const p of parts) {
    if (!operandSums(p.operand)) {
      parcelas.push({
        label: p.block.label,
        value: p.block.countedTotal ?? p.block.total,
        money: false,
      });
      continue;
    }
    // Soma sem Σ (lista truncada ou campo que o modo lista não recorta): não
    // dá para quantificar a parcela, e inventá-la seria pior.
    if (p.block.listedSum == null) {
      completo = false;
      continue;
    }
    parcelas.push({ label: p.block.label, value: p.block.listedSum, money });
  }
  const homogeneo = parts.every((p) => operandSums(p.operand));
  const somavel = homogeneo && completo;

  // UMA linha por REGISTRO. Os operandos consultam os MESMOS registros mudando
  // só o campo agregado, então concatenar as listas repetia a empresa uma vez
  // por operando; aqui o valor da linha vira a SOMA das partes em que ela
  // aparece (registro presente em um operando só entra com o que tem), e cada
  // parcela fica registrada para a coluna Descrição.
  const rows = collapseRowsByRecord(
    parts.map((p) => ({ label: p.block.valueLabel, rows: p.block.rows }))
  );
  const truncated = parts.some((p) => p.block.truncated);
  const counted = rows.filter(rowCounts).length;

  return {
    label: principal.block.label,
    valueLabel: principal.block.valueLabel,
    aggNote: detailMergedAggNote(
      principal.block.label,
      dobrados.map((p) => p.block.label),
      // Com lista truncada não dá para saber o distinto do recorte INTEIRO —
      // aí fica a soma das partes e o aviso de truncamento explica a lista.
      truncated ? total : counted
    ),
    rows,
    listedSum: somavel ? parcelas.reduce((a, x) => a + x.value, 0) : null,
    total: truncated ? total : rows.length,
    truncated,
    excludedCount: rows.filter((r) => r.excluded).length,
    countedTotal: truncated ? null : counted,
    mergedFrom: dobrados.map((p) => p.block.label),
    sumParts: somavel ? [] : parcelas,
    warnings: [...new Set(parts.flatMap((p) => p.block.warnings))],
  };
}

/**
 * Funde as linhas do MESMO registro somando valor e contribuição, guardando as
 * parcelas por CAMPO (a coluna Descrição). Preserva a ordem de primeira
 * aparição (a lista já vem ordenada pela consulta) e mantém `value` nulo quando
 * nenhuma parte tinha número — somar nada não vira zero.
 */
function collapseRowsByRecord(
  fontes: { label: string; rows: CompDetailRecordRow[] }[]
): CompDetailRecordRow[] {
  const byId = new Map<string, CompDetailRecordRow>();
  for (const fonte of fontes) {
    for (const row of fonte.rows) {
      // Parcela ZERO não descreve nada e enche a coluna de "R$ 0,00 de X" —
      // o mesmo ruído que fez os registros vazios saírem da lista.
      const parcela =
        row.value != null && row.value !== 0
          ? [{ label: fonte.label, value: row.value }]
          : [];
      const atual = byId.get(row.id);
      if (!atual) {
        byId.set(row.id, { ...row, parts: parcela });
        continue;
      }
      if (row.value != null) atual.value = (atual.value ?? 0) + row.value;
      if (row.contribution != null)
        atual.contribution = (atual.contribution ?? 0) + row.contribution;
      atual.parts = [...atual.parts, ...parcela];
    }
  }
  // Parcela única PERMANECE: num bloco fundido a coluna de valor mostra o
  // rótulo do principal, então dizer "R$ 100,00 de Valor" é o que revela de
  // qual campo veio aquele dinheiro. (Em bloco não fundido este colapso nem
  // roda — mergeOperandBlocks devolve o bloco intacto.)
  return [...byId.values()];
}

/** Memória de um bloco de comissão, com a escada completa. */
function commissionDetail(
  cb: CompCommissionBlockBreakdown,
  block: CompCommissionBlock,
  memberId: string,
  /** Breakdown do fator-GATILHO — é dele que sai a meta da escada. */
  trigger: CompFactorBreakdown | null
): CompDetailCommission {
  const mem = commissionMemory(cb);
  return {
    blockId: cb.blockId,
    label: cb.label,
    kind: cb.kind,
    tierBy: cb.tierBy,
    triggerMoney: cb.triggerMoney,
    triggerLabel: cb.triggerLabel,
    // targetBRL é o alvo já convertido (alvo em moeda estrangeira); sem
    // conversão os dois são o mesmo número.
    triggerTarget: trigger?.targetBRL ?? trigger?.target ?? null,
    triggerRealized: trigger?.realized ?? null,
    formula: mem.formula,
    tierNote: mem.tierNote,
    memberTiers: mem.memberTiers,
    value: cb.value,
    tiers: tierLadder(block, memberId, cb.triggerValue),
  };
}

/**
 * Registros de UM membro × fator, um bloco por GRUPO de operandos (a fórmula é
 * decomposta em operandos porque é assim que o cálculo consulta; o agrupamento
 * de EXIBIÇÃO vem da engrenagem). O `breakdown` vem de FORA — realizado, payout
 * e comissão continuam saindo do computeEntry, nunca das linhas.
 */
export async function loadFactorRecords(
  supabase: SupabaseClient,
  ctx: CompDetailContext,
  plan: DetailPlan,
  factor: CompFactor,
  memberId: string,
  breakdown: CompBreakdown | null,
  rowBudget = MAX_DETAIL_ROWS_PER_FACTOR,
  /**
   * Indicador cuja rota (desmarcados e registros de outro mês) vale nesta
   * lista. O derivado lê cada ORIGEM com a rota dele — como no cálculo.
   */
  routedBy = factor.id
): Promise<CompDetailFactor> {
  const fb = breakdown?.byFactor[factor.id] ?? null;
  const operands = factorOperands(ctx, factor);
  const routes = listRoutes(ctx, plan, memberId, routedBy);

  // ---- Memória de cálculo (o "como isso vira dinheiro") ----
  const roles = commissionRolesOf(plan.config, factor.id);
  const blocksById = new Map(
    (breakdown?.commissionBlocks ?? []).map((b) => [b.blockId, b])
  );
  const uv =
    fb && breakdown
      ? resolvedUnitValue(factor, fb, roles, blocksById, breakdown.base)
      : null;
  const payoutFormula =
    fb && breakdown && factor.weightPct > 0 && !fb.overridden.payout && fb.attainmentPct != null
      ? factorPayoutFormula(
          breakdown.base,
          factor.weightPct,
          fb.attainmentPct,
          fb.payout
        )
      : null;
  // A comissão sai UMA vez, no fator que a DISPARA — é o atingimento dele que
  // escolhe a faixa, então é ali que a escada e a meta fazem sentido. O fator
  // que serve só de BASE não repete o bloco (na aba da Gabriella o mesmo
  // "% sobre o valor" saía no gatilho, na base e no plano: três escadas
  // idênticas).
  const commissions = roles.flatMap((role) => {
    if (!role.isTrigger) return [];
    const cb = blocksById.get(role.block.id);
    const trigger = breakdown?.byFactor[role.block.triggerFactorId] ?? null;
    return cb ? [commissionDetail(cb, role.block, memberId, trigger)] : [];
  });

  const base = {
    factorId: factor.id,
    label: factor.label,
    money: factor.money,
    realized: fb?.realized ?? null,
    payoutFormula,
    commissions,
    manual: manualOverrides(factor.id, breakdown),
    warnings:
      isDerivedFactor(factor) && !linearOriginCoefficients(factor)
      ? [
          detailDerivedNote(
            derivedSourceFactorIds(factor).map(
              (id) => plan.config.factors.find((f) => f.id === id)?.label ?? id
            )
          ),
        ]
      : ([] as string[]),
  };
  const coefs = linearOriginCoefficients(factor);
  if (coefs) {
    return {
      ...base,
      ...(await derivedRecords(
        supabase,
        ctx,
        plan,
        factor,
        coefs,
        memberId,
        breakdown,
        rowBudget,
        uv,
        routes
      )),
    };
  }
  if (operands.length === 0) {
    return { ...base, operands: [], listedForCompare: null };
  }

  // Orçamento repartido entre os operandos do fator (o teto por fator continua
  // valendo p/ o conjunto).
  const perOperand = Math.max(
    1,
    Math.floor(Math.max(0, rowBudget) / operands.length)
  );
  const byKey = new Map<string, CompDetailOperand>();
  for (const operand of operands) {
    byKey.set(
      operand.key,
      await loadOperandRecords(
        supabase,
        ctx,
        plan,
        factor,
        operand,
        perOperand,
        memberId,
        uv,
        routes
      )
    );
  }
  const grupos = groupOperands(
    operands,
    factor.id,
    plan.config.detailGrouping
  );
  const blocks = grupos.map((g) =>
    mergeOperandBlocks(
      g.flatMap((operand) => {
        const block = byKey.get(operand.key);
        return block ? [{ operand, block }] : [];
      }),
      factor.money
    )
  );

  // Bloco sem registro não vira sub-bloco: uma linha "· 0 registros" por
  // operando é ruído. Quando NENHUM tem registro, `operands` fica vazio e os
  // consumidores emitem UMA declaração de vazio do fator inteiro (é o caminho
  // que eles já tratam). Os avisos do bloco descartado sobem para o fator —
  // aviso nunca some junto com o bloco.
  const comLinhas = blocks.filter((b) => b.rows.length > 0);
  const descartados = blocks.filter((b) => b.rows.length === 0);
  const visiveis = comLinhas.length > 0 ? comLinhas : [];
  // Trazido que não entrou em operando nenhum: aqui só quem é dono da rota
  // avisa (na leitura de uma origem pelo derivado, faltar numa delas é normal).
  const faltando =
    routedBy === factor.id
      ? broughtMissing(
          routes,
          [...byKey.values()].flatMap((b) => b.rows)
        )
      : [];

  return {
    ...base,
    warnings: [
      ...base.warnings,
      ...new Set(descartados.flatMap((b) => b.warnings)),
      ...faltando,
    ],
    operands: visiveis,
    // A conferência exige um operando puro E nenhuma fusão em jogo.
    listedForCompare:
      visiveis.length === 1
        ? comparableQuantity(ctx, factor, operands, visiveis)
        : null,
  };
}

/** O que está digitado à mão e vence a conta deste indicador no lançamento. */
function manualOverrides(
  factorId: string,
  breakdown: CompBreakdown | null
): string[] {
  const over = breakdown?.byFactor[factorId]?.overridden;
  return [
    ...(over?.realized ? ["Realizado"] : []),
    ...(over?.attainmentPct ? ["Atingimento"] : []),
    ...(over?.payout ? ["Valor"] : []),
    ...(breakdown?.commission?.overridden ? ["Comissão"] : []),
    ...(breakdown?.totalOverridden ? ["Total do mês"] : []),
  ];
}

/** Aviso dos trazidos que não apareceram em lista nenhuma; vazio = todos vieram. */
function broughtMissing(
  routes: ListRoutes,
  rows: { id: string }[]
): string[] {
  const listed = new Set(rows.map((r) => r.id));
  const missing = new Set(
    [
      routes.route,
      ...routes.commissions.filter((c) => !c.shared).map((c) => c.route),
    ]
      .flatMap(routeIncludeIds)
      .filter((id) => !listed.has(id))
  );
  return missing.size > 0 ? [detailBroughtMissingNote(missing.size)] : [];
}

/**
 * Registros de um derivado LINEAR: os das origens, com valor LÍQUIDO por
 * registro (Σ coeficiente × valor). Registro que se anula (está em Totais e em
 * Outbound, numa conta Totais − Outbound) NÃO é do derivado e sai — a menos
 * que o valor líquido sobre. O realizado segue do computeEntry; a soma das
 * linhas só é confrontada quando toda origem é confrontável e nada truncou.
 */
async function derivedRecords(
  supabase: SupabaseClient,
  ctx: CompDetailContext,
  plan: DetailPlan,
  factor: CompFactor,
  coefs: Map<string, number>,
  memberId: string,
  breakdown: CompBreakdown | null,
  rowBudget: number,
  uv: UnitValue | null,
  routes: ListRoutes
): Promise<Pick<CompDetailFactor, "operands" | "listedForCompare" | "warnings">> {
  const parts: { label: string; coef: number }[] = [];
  const net = new Map<string, CompDetailRecordRow>();
  const warnings = new Set<string>();
  let truncated = false;
  let comparable = true;
  let valueLabel = "";
  for (const [originId, coef] of coefs) {
    const origin = plan.config.factors.find((f) => f.id === originId);
    if (!origin || isDerivedFactor(origin)) {
      comparable = false;
      continue;
    }
    parts.push({ label: origin.label, coef });
    const od = await loadFactorRecords(
      supabase,
      ctx,
      plan,
      origin,
      memberId,
      breakdown,
      rowBudget,
      factor.id
    );
    if (od.listedForCompare == null) comparable = false;
    for (const w of od.warnings) warnings.add(w);
    for (const op of od.operands) {
      if (op.truncated) truncated = true;
      if (!valueLabel) valueLabel = op.valueLabel;
      for (const r of op.rows) {
        const add = coef * (r.value ?? 0);
        // Composição pelo valor CRU; a marcação da linha já é a do PRÓPRIO
        // derivado (a origem foi lida com a rota dele).
        const cur = net.get(r.id);
        if (cur) cur.value = (cur.value ?? 0) + add;
        else net.set(r.id, { ...r, value: add, parts: [], contribution: null });
      }
    }
  }
  if (!truncated)
    for (const w of broughtMissing(routes, [...net.values()])) warnings.add(w);
  const rows = [...net.values()]
    .filter((r) => Math.abs(r.value ?? 0) >= 0.005)
    .map((r) => {
      const value = roundMoney(r.value ?? 0);
      return {
        ...r,
        value,
        valueText: "",
        contribution: rowContribution(r, extraUnit(routes, r.id) ?? uv, value),
      };
    });
  if (rows.length === 0) return { operands: [], listedForCompare: null, warnings: [...warnings] };
  const counted = rows.filter(rowCounts);
  const listedSum = roundMoney(counted.reduce((a, r) => a + (r.value ?? 0), 0));
  const label = detailDerivedLabel(parts);
  const block: CompDetailOperand = {
    label,
    valueLabel: valueLabel || factor.label,
    aggNote: detailAggNote(label, counted.length),
    rows,
    listedSum,
    total: rows.length,
    truncated,
    excludedCount: rows.filter((r) => r.excluded).length,
    countedTotal: truncated ? null : counted.length,
    mergedFrom: [],
    sumParts: [],
    warnings: [],
  };
  return {
    operands: [block],
    listedForCompare: comparable && !truncated ? listedSum : null,
    warnings: [...warnings],
  };
}

/**
 * Quantidade listada confrontável com o realizado. Existe SÓ quando a fórmula
 * é um operando puro (um único token de campo): aí o valor do fator É a soma
 * (ou a contagem) daquele recorte e a conferência é exata. Qualquer combinação
 * — média, diferença de somas, constante — não tem um número único a comparar.
 */
function comparableQuantity(
  ctx: CompDetailContext,
  factor: CompFactor,
  operands: FactorOperand[],
  blocks: CompDetailOperand[]
): number | null {
  if (operands.length !== 1 || blocks.length !== 1) return null;
  const fieldByKey = new Map(
    ctx.allFields.filter((f) => !isCoreDef(f)).map((f) => [f.field_key, f])
  );
  const lowered = lowerSourceScopedOperands(
    expandAggFormula(factor.formula, (k) => fieldByKey.get(k)),
    ctx.sources
  );
  if (lowered.tokens.length !== 1 || lowered.tokens[0].kind !== "field")
    return null;
  const agg = effectiveAgg(operands[0].aggs);
  // null quando a lista truncada tem registros fora da conta (ver countedTotal):
  // melhor não confrontar que acusar uma diferença que não existe.
  if (agg === "count") return blocks[0].countedTotal;
  if (agg === "sum") return blocks[0].listedSum;
  return null; // média: o Σ das linhas não é o valor do operando
}

export interface CompDetailFactorOption {
  id: string;
  label: string;
  adjusted: number;
  /** Comissões cuja FAIXA sai do atingimento deste indicador. */
  tierOf: string[];
}

export interface CompDetailCommissionOption {
  id: string;
  label: string;
  /** Presente quando dá para pagar um registro à parte nela (adicional). */
  extra?: {
    kind: "pct" | "per_unit";
    /** Taxa da faixa atingida neste mês; null = nenhuma. */
    rate: number | null;
  };
}

/** Situação de um registro em tudo de que ele participa no plano. */
export interface CompDetailImpact {
  factors: Record<string, RouteTarget>;
  commissions: Record<string, RouteTarget>;
  /**
   * Comissões em que ele PODE ser pago como adicional; null = hoje conta junto
   * com os outros. Chave ausente = ele não soma no que ela multiplica.
   */
  extras: Record<string, CompCommissionExtra | null>;
}

export type FactorDetailResult =
  | {
      ok: true;
      detail: CompDetailFactor;
      planName: string;
      memberLabel: string;
      apuracaoShifted: boolean;
      /** Mês APURADO ("AAAA-MM") — difere do lançamento quando apuracaoShifted. */
      apurado: string;
      /** Indicadores do plano, com quantos registros fogem do padrão em cada um. */
      factors: CompDetailFactorOption[];
      /** Comissões do plano que contam registros (as que têm escolha própria). */
      commissions: CompDetailCommissionOption[];
      /**
       * Onde cada registro da lista conta hoje, em cada indicador e em cada
       * comissão de que ele participa. É a lista do que uma mudança afeta.
       */
      impact: Record<string, CompDetailImpact>;
      /** Adicionais da pessoa neste mês, com a conta feita. */
      extras: CompCommissionExtraBreakdown[];
      /** Meses que o plano cobre: fora deles o registro não tem onde contar. */
      vigencia: CompPlanVigencia | null;
    }
  | { ok: false; message: string };

/**
 * Quanto cada um destes registros soma num indicador de REGISTROS, em qualquer
 * mês; ausente = não é dele (outra origem, outra pessoa, campo vazio). Mesmo
 * recorte do cálculo, pelo mesmo caminho dos trazidos de outro mês.
 */
async function factorValues(
  supabase: SupabaseClient,
  ctx: CompDetailContext,
  plan: DetailPlan,
  factor: CompFactor,
  memberId: string,
  ids: string[]
): Promise<Map<string, number>> {
  const out = new Map<string, number>();
  await Promise.all(
    factorOperands(ctx, factor).map(async (operand) => {
      const query = operandRecordQuery(ctx, plan, factor, operand, memberId);
      if (!query.ok) return; // sem recorte de pessoa o indicador nem é calculado
      const records = await loadBroughtRecords(
        supabase,
        ctx,
        query.configs,
        query.period,
        ids
      );
      for (const r of records) {
        const v =
          operand.field === "*" ? 1 : Number(resolveRecordRef(r, operand.field));
        out.set(r.id, (out.get(r.id) ?? 0) + (Number.isFinite(v) ? v : 0));
      }
    })
  );
  return out;
}

/**
 * De que indicadores e comissões cada registro listado participa, e onde conta
 * hoje em cada um. É o que permite à tela perguntar só pelo que muda de fato —
 * uma venda que não é Outbound não oferece "Vendas Outbound".
 */
async function recordImpact(
  supabase: SupabaseClient,
  ctx: CompDetailContext,
  plan: DetailPlan,
  factor: CompFactor,
  memberId: string,
  detail: CompDetailFactor
): Promise<Record<string, CompDetailImpact>> {
  const rows = new Map<string, CompDetailRecordRow>();
  const listed = new Map<string, number>();
  for (const r of detail.operands.flatMap((o) => o.rows)) {
    if (!rows.has(r.id)) rows.set(r.id, r);
    listed.set(r.id, (listed.get(r.id) ?? 0) + (r.value ?? 0));
  }
  const ids = [...rows.keys()];
  if (ids.length === 0) return {};

  const { factors } = plan.config;
  const values = new Map<string, Map<string, number>>();
  await Promise.all(
    factors.map(async (f) => {
      if (isDerivedFactor(f)) return;
      values.set(
        f.id,
        f.id === factor.id
          ? listed
          : await factorValues(supabase, ctx, plan, f, memberId, ids)
      );
    })
  );
  const belongs = (f: CompFactor, id: string): boolean => {
    if (f.id === factor.id) return true;
    if (!isDerivedFactor(f)) return values.get(f.id)?.has(id) ?? false;
    const coefs = linearOriginCoefficients(f);
    // Conta que não é soma (uma razão, por exemplo): toda origem a afeta.
    if (!coefs)
      return derivedSourceFactorIds(f).some((o) => values.get(o)?.has(id));
    let net = 0;
    for (const [o, coef] of coefs) net += coef * (values.get(o)?.get(id) ?? 0);
    return Math.abs(net) >= 0.005;
  };

  const moves = plan.movesByMember.get(memberId) ?? [];
  const routesOf = new Map(
    factors.map((f) => [f.id, listRoutes(ctx, plan, memberId, f.id)])
  );
  return Object.fromEntries(
    [...rows].map(([id, row]) => {
      const impact: CompDetailImpact = {
        factors: {},
        commissions: {},
        extras: {},
      };
      const targets = new Map(
        factors
          .filter((f) => belongs(f, id))
          .map((f) => {
            const routes = routesOf.get(f.id) as ListRoutes;
            const origin = row.origin ? (routes.origins.get(id) ?? null) : null;
            return [f.id, rowTargets(routes, id, origin)] as const;
          })
      );
      for (const [fid, t] of targets) impact.factors[fid] = t.to;
      for (const block of plan.config.commissions ?? []) {
        const main = commissionFactorIds(block).find((fid) => targets.has(fid));
        const t = main != null ? targets.get(main) : undefined;
        if (t)
          impact.commissions[block.id] =
            t.commissions.find((c) => c.id === block.id)?.to ?? t.to;
        if (commissionTakesExtra(block) && targets.has(block.basisFactorId ?? ""))
          impact.extras[block.id] = savedExtra(moves, block, id);
      }
      return [id, impact];
    })
  );
}

/** Uma célula (diálogo de conferência da tela). */
export async function loadFactorDetail(
  supabase: SupabaseClient,
  ctx: CompDetailContext,
  opts: { planId: string; factorId: string; memberId: string; memberLabel: string }
): Promise<FactorDetailResult> {
  const plan = ctx.plans.find((p) => p.row.id === opts.planId);
  if (!plan)
    return { ok: false, message: "O plano não foi encontrado ou não vale neste mês." };
  const factor = plan.config.factors.find((f) => f.id === opts.factorId);
  if (!factor) return { ok: false, message: "Fator não encontrado no plano." };

  const derived = planStatement(plan, opts.memberId, opts.memberLabel);
  const detail = await loadFactorRecords(
    supabase,
    ctx,
    plan,
    factor,
    opts.memberId,
    derived?.breakdown ?? null
  );
  const inputs = parseCompEntryInputs(plan.entryByMember.get(opts.memberId)?.inputs);
  const moves = plan.movesByMember.get(opts.memberId) ?? [];
  const ym = ymKey(ctx.year, ctx.month);
  const impact = await recordImpact(
    supabase,
    ctx,
    plan,
    factor,
    opts.memberId,
    detail
  );
  const blocks = (plan.config.commissions ?? []).map((block, i) => ({
    block,
    label: commissionLabel(block, i),
    counts: commissionFactorIds(block),
  }));
  // A lista mostra TODA comissão de que o registro participa, não só as pagas
  // sobre o indicador aberto (é por ele que a pessoa chegou, não o assunto).
  for (const row of detail.operands.flatMap((o) => o.rows)) {
    const here = impact[row.id];
    row.commissions = blocks.flatMap(({ block, label }) => {
      const to = here?.commissions[block.id];
      const extra = here?.extras[block.id] != null;
      return to != null && (extra || to !== here.factors[factor.id])
        ? [{ id: block.id, label, to, ...(extra ? { extra: true as const } : {}) }]
        : [];
    });
  }
  const apurado = apuracaoRef(ctx.year, ctx.month, plan.config);
  return {
    ok: true,
    detail,
    planName: plan.row.name,
    memberLabel: opts.memberLabel,
    apuracaoShifted: plan.config.apuracao === "mes_anterior",
    apurado: ymKey(apurado.year, apurado.month),
    factors: plan.config.factors.map((f) => ({
      id: f.id,
      label: f.label,
      adjusted: adjustedRecordIds({
        inputs,
        moves,
        ym,
        factorIds: [f.id],
        commissionIds: blocks
          .filter((b) => b.counts.includes(f.id))
          .map((b) => b.block.id),
      }).size,
      tierOf: blocks
        .filter(
          ({ block }) =>
            block.tierBy !== "realized" && block.triggerFactorId === f.id
        )
        .map((b) => b.label),
    })),
    commissions: blocks
      .filter((b) => b.counts.length > 0)
      .map((b) => {
        const { kind } = b.block;
        const tier = derived?.breakdown.commissionBlocks.find(
          (cb) => cb.blockId === b.block.id
        )?.tier;
        return {
          id: b.block.id,
          label: b.label,
          ...(commissionTakesExtra(b.block)
            ? {
                extra:
                  kind === "per_unit"
                    ? { kind, rate: tier?.amount ?? null }
                    : { kind: "pct" as const, rate: tier?.ratePct ?? null },
              }
            : {}),
        };
      }),
    extras: derived?.breakdown.commissionExtras ?? [],
    impact,
    vigencia: plan.config.vigencia ?? null,
  };
}

/**
 * O membro participa deste plano no mês? Regra ÚNICA das duas passadas do
 * loadCompDetail (planejamento das consultas e montagem da saída) — separar as
 * duas condições em dois pontos foi o que deixou elas divergirem.
 *
 * São DUAS: ser membro CONFIGURADO (memberIds ∪ operações; null = todos os
 * ativos) e ter LANÇAMENTO. Só a segunda não basta — estreitar a lista de
 * membros não apaga os `comp_entries` já gravados, então quem saiu do plano
 * continuava levando os indicadores dele para o próprio detalhe.
 */
export function planAppliesToMember(plan: DetailPlan, memberId: string): boolean {
  if (plan.memberIds && !plan.memberIds.has(memberId)) return false;
  return plan.entryByMember.has(memberId);
}

/** Erro de TETO — o export degrada (sai sem detalhamento) em vez de falhar. */
export class CompDetailTooLargeError extends Error {}

/**
 * Matriz inteira do export: um bloco por membro × plano em que ele é MEMBRO
 * CONFIGURADO e tem lançamento no mês (sem lançamento não há realizado a
 * detalhar). Membro sem nenhum bloco sai de fora — a visão geral simplesmente
 * não ganha hiperlink para ele.
 *
 * As DUAS condições importam. Só a presença de lançamento não basta: estreitar
 * `memberIds` não apaga os `comp_entries` já gravados, e quem saiu do plano
 * continuava recebendo, no detalhe, os indicadores de um plano que não é dele
 * — enquanto a Visão geral (que filtra por membro configurado) já não o
 * mostrava. Duas metades do MESMO export discordando sobre quem está no plano.
 */
export async function loadCompDetail(
  supabase: SupabaseClient,
  ctx: CompDetailContext,
  members: { id: string; label: string; tabName: string }[]
): Promise<CompDetailMember[]> {
  const planned: {
    member: (typeof members)[number];
    plan: DetailPlan;
    factor: CompFactor;
  }[] = [];
  for (const member of members) {
    for (const plan of ctx.plans) {
      if (!planAppliesToMember(plan, member.id)) continue;
      for (const factor of plan.config.factors)
        planned.push({ member, plan, factor });
    }
  }
  if (planned.length > MAX_DETAIL_QUERIES) {
    throw new CompDetailTooLargeError(
      `Detalhamento grande demais para gerar de uma vez (máx. ${MAX_DETAIL_QUERIES} consultas).`
    );
  }

  // Orçamento de linhas COMPARTILHADO: os primeiros fatores levam o que
  // precisam e o resto degrada para lista truncada — nunca estoura o payload.
  // A reserva acontece ANTES do await (as consultas rodam concorrentes; ler o
  // saldo depois deixaria N tarefas gastarem o mesmo saldo) e o que sobrar
  // volta para o bolo.
  let budget = MAX_DETAIL_ROWS_BUDGET;
  const runLimited = createTaskLimiter(WIDGET_TASK_CONCURRENCY);
  const results = new Map<string, CompDetailFactor>();
  await Promise.all(
    planned.map(({ member, plan, factor }) =>
      runLimited(async () => {
        const derived = planStatement(plan, member.id, member.label);
        const take = Math.max(
          0,
          Math.min(MAX_DETAIL_ROWS_PER_FACTOR, budget - DETAIL_ROWS_OVERHEAD)
        );
        budget -= take + DETAIL_ROWS_OVERHEAD;
        const detail = await loadFactorRecords(
          supabase,
          ctx,
          plan,
          factor,
          member.id,
          derived?.breakdown ?? null,
          take
        );
        const usadas = detail.operands.reduce((a, o) => a + o.rows.length, 0);
        budget += take - usadas;
        results.set(`${member.id}:${plan.row.id}:${factor.id}`, detail);
      })
    )
  );

  const out: CompDetailMember[] = [];
  for (const member of members) {
    const plans: CompDetailPlan[] = [];
    let monthTotal: number | null = null;
    for (const plan of ctx.plans) {
      if (!planAppliesToMember(plan, member.id)) continue;
      const derived = planStatement(plan, member.id, member.label);
      if (derived?.breakdown.total != null)
        monthTotal = (monthTotal ?? 0) + derived.breakdown.total;
      const factors = plan.config.factors
        .map((f) => results.get(`${member.id}:${plan.row.id}:${f.id}`))
        .filter((f): f is CompDetailFactor => Boolean(f));
      const blockById = new Map(
        (plan.config.commissions ?? []).map((b) => [b.id, b])
      );
      // Bloco de plano é FALLBACK: só entra a comissão que nenhum fator exibiu
      // (fator-gatilho sem operandos, removido do detalhe...). Sem isso a
      // escada saía duas vezes; sem o fallback, sumiria da conferência.
      const jaExibidas = new Set(
        factors.flatMap((f) => f.commissions.map((c) => c.blockId))
      );
      const commissions = (derived?.breakdown.commissionBlocks ?? []).flatMap(
        (cb) => {
          if (jaExibidas.has(cb.blockId)) return [];
          const block = blockById.get(cb.blockId);
          const trigger =
            derived?.breakdown.byFactor[block?.triggerFactorId ?? ""] ?? null;
          return block ? [commissionDetail(cb, block, member.id, trigger)] : [];
        }
      );
      plans.push({
        planId: plan.row.id,
        planName: plan.row.name,
        factors,
        commissions,
        // Mesmo `derived` que alimentou o monthTotal acima — o bônus vem do
        // lançamento, sem consulta nova.
        bonuses: (derived?.inputs.bonuses ?? []).map((b) => ({
          label: b.label,
          amount: b.amount,
        })),
        extras: derived?.breakdown.commissionExtras ?? [],
      });
    }
    if (plans.length === 0) continue;
    out.push({
      memberId: member.id,
      label: member.label,
      tabName: member.tabName,
      plans,
      monthTotal,
    });
  }
  return out;
}
