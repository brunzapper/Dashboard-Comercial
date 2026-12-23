// Versão: 2.3 | Data: 22/12/2026
// v2.3 (22/12/2026): ADICIONAIS DA COMISSÃO. A quantidade padrão do bloco pula os
// registros marcados (commissionRoute → extras) e cada um é medido sozinho, com
// as mesmas condições do indicador e da pessoa; vai para `computed.extras` com
// título, motivo e taxa, e o dinheiro sai de computeEntry como parcela própria.
// Versão: 2.2 | Data: 22/12/2026
// v2.2 (22/12/2026): COMISSÃO com escolha própria de registros. Depois dos
// indicadores, cada bloco com escolha que o separa do indicador consulta a
// quantidade dele de novo, com a rota da comissão (commissionRoute), e grava em
// computed.realized[commissionOriginKey(...)] — computeEntry paga sobre ela sem
// tocar no realizado nem no atingimento. Sem escolha própria (o caso comum) não
// há consulta a mais. Falha dessa consulta conta em queryErrors e vira aviso na
// própria comissão (commissionErrorKey), para um zero nunca passar em silêncio.
// Versão: 2.1 | Data: 22/12/2026
// v2.1 (22/12/2026): CONTAR EM OUTRO MÊS. O recompute lê os movimentos de
// registros do plano (inputs.moved de QUALQUER mês — é o destino que precisa
// saber o que foi levado para ele) e cada indicador segue a rota de
// lib/comp/record-routing.ts: a consulta do mês pula os desmarcados, os levados
// e os trazidos, e os trazidos entram como parcela extra (extraLegs) buscada
// pelo id, com o MESMO recorte do indicador e da pessoa e sem recorte de mês.
// O derivado usa a rota DELE sobre cada origem, como já fazia com os
// desmarcados. Sem movimento nenhum, as consultas são as de antes.
// Versão: 2.0 | Data: 28/11/2026
// v2.0: desmarcados de volta POR INDICADOR, e o derivado ganha consultas
// próprias: cada origem é lida de novo com os desmarcados DO DERIVADO
// (computed.realized[derivedOriginKey(D, O)]) — só quando eles diferem dos da
// origem; iguais (o caso comum, nenhum desmarcado) reaproveitam o resultado.
// Versão: 1.9 | Data: 28/11/2026
// v1.9: os desmarcados valem para TODO indicador do lançamento
// (excludedRecordFilters sem fator — união de inputs.excluded).
// Versão: 1.8 | Data: 27/11/2026
// v1.8: INDICADOR DERIVADO (factor.realizedFrom = "indicators") não é
// consultado — o realizado dele sai de computeEntry sobre as origens. Se uma
// origem falhou, o derivado herda o erro (errors[id]) para a grade avisar.
// Versão: 1.7 | Data: 27/11/2026
// v1.7: REGISTROS DESMARCADOS — o recompute acrescenta ao recorte de cada fator
// os `id neq` de `inputs.excluded[factorId]` do lançamento
// (excludedRecordFilters, model.ts), e aceita `memberIds` para recalcular um
// lançamento só. RPCs intocados (`id` é filtrável desde a 0153).
// Versão: 1.6 | Data: 28/09/2026
// v1.6: CRITÉRIO DE CRÉDITO POR MEMBRO (factor.memberCredit). memberScopeFor
// devolve o recorte do membro como ALTERNATIVAS DISJUNTAS de filtros (a união é
// o recorte): "próprio" = [[memberFilterFor]] (intocado), "all" = [[]] (sem
// filtro de membro), "unassigned" = campo de crédito vazio, e
// "own_and_unassigned" = as duas coisas. O recompute passa 2+ alternativas ao
// runCalculatedWidget (filterAlternatives), que dobra a basis — soma/contagem
// são aditivas, então até fórmula com divisão sai exata. RPCs intocados.
// Versão: 1.5 | Data: 28/08/2026
// v1.5: CRÉDITO DE EQUIPE (factor.memberTeams — id CANÔNICO do líder → ids dos
// liderados). memberFilterFor soma a equipe ao próprio membro nos DOIS modos:
// com memberField o conjunto de NOMES cresce; sem ele o filtro vira
// `responsible_id in [...]` (o choke point já expande `in` pelo canon —
// expandResponsibleFilters). SEM equipe configurada o ramo clássico devolve o
// MESMO `eq` de antes, byte-idêntico: nenhum plano existente muda. Serve à
// remuneração de LÍDER, cujas oportunidades ficam em nome do time.
// Versão: 1.4 | Data: 31/07/2026
// v1.4: APURAÇÃO SOBRE O MÊS ANTERIOR (config.apuracao) — o recompute do
// lançamento M consulta realizado/metas/taxas de M-1 via apuracaoRef. O
// deslocamento vive DENTRO de loadTargetsByMember/loadTargetRatesForConfig e
// no monthPeriod do recompute; os call sites falam SEMPRE o mês do
// lançamento (contrato anti-dupla-conversão). Entries (leitura/insert) e
// espelho seguem no mês de pagamento; computed.ref carimba a janela apurada.
// v1.3: match de membro por CAMPO do registro (factor.memberField) — o filtro
// injetado vira `<campo> in (display_names do grupo canônico)` via
// memberFilterFor (expansão por CONJUNTO DE NOMES; expandResponsibleFilters
// segue só p/ responsible_id, intocado); membro sem nome ⇒ errors[fid], nunca
// consulta sem filtro. Alvos em moeda estrangeira: resolveTargetRates (moeda →
// R$/unidade no trimestre do mês) alimenta o computeEntry — taxa ausente ⇒
// atingimento null (fail-closed no modelo).
// v1.2: membros por OPERAÇÃO — recompute resolve config.memberOperationIds
// via loadOperationScopes (subárvore viva) + operationMembersFromScopes
// (canonicaliza) e memberResponsibles ganha o 4º arg com os ids resolvidos.
// Engine I/O da remuneração variável (0112): recomputa o mês de um plano
// consultando o REALIZADO de cada membro×fator SÓ pelo choke point
// runCalculatedWidget (fórmula agregada + filtro `responsible_id eq`, que o
// próprio choke point expande para o grupo canônico — RPCs de widget
// INTOCADOS) e regravando em comp_entries APENAS o snapshot CRU
// (computed.realized) + o total efetivo derivado por computeEntry.
// Recompute NUNCA toca inputs/base_amount — overrides sobrevivem sempre.
// v1.1: member.id vai ao computeEntry (tabela de faixas de comissão do membro).
// Alvos vêm de `goals` (scope 'responsible'): batch único por mês/métricas,
// dobrado apelido→canônico (linha do canônico vence; apelido preenche
// ausência — meta digitada no apelido pela área Metas não some).
import type { SupabaseClient } from "@supabase/supabase-js";

import { loadSources } from "@/lib/config/sources";
import { loadCorrespondences } from "@/lib/correspondences";
import {
  loadOperationScopes,
  type OperationScope,
} from "@/lib/config/operation-scope";
import {
  canonicalOf,
  expandResponsibleIds,
  loadResponsibleCanon,
  type ResponsibleCanon,
} from "@/lib/config/responsible-canon";
import type { FieldDefinition } from "@/lib/records/types";
import {
  loadCurrencyRates,
  resolveRate,
  yearQuarterOf,
  type CurrencyRates,
} from "@/lib/widgets/currency";
import { runCalculatedWidget } from "@/lib/widgets/formula-metric";
import {
  createTaskLimiter,
  WIDGET_TASK_CONCURRENCY,
} from "@/lib/widgets/task-limiter";
import type { WidgetFilter } from "@/lib/widgets/types";

import {
  apuracaoRef,
  computeEntry,
  explicitMemberIds,
  factorTargetCurrencies,
  lastDayOfMonth,
  monthPeriod,
  commissionErrorKey,
  commissionFactorIds,
  commissionLabel,
  commissionOriginKey,
  derivedOriginKey,
  derivedSourceFactorIds,
  evaluateDerived,
  isDerivedFactor,
  parseCompEntryInputs,
  parseCompPlanConfig,
  resolveOperationMembers,
  ymKey,
  type CompComputedExtra,
  type CompComputedRaw,
  type CompFactor,
  type CompPlanConfig,
} from "./model";
import {
  anyMonthPeriod,
  commissionRoute,
  factorRoute,
  loadRecordMoves,
  movesByMember,
  onlyRecordsFilter,
  routeIncludeIds,
  sameRoute,
  skipRecordFilters,
  type FactorRoute,
  type RecordMove,
} from "./record-routing";

// Teto defensivo de consultas por recompute (membros × fatores).
export const MAX_RECOMPUTE_CELLS = 400;

/** Linha crua de comp_plans (o config é parseado fail-closed aqui dentro). */
export interface CompPlanRow {
  id: string;
  name: string;
  active: boolean;
  base_amount_default: number | null;
  config: unknown;
}

export interface CompEntryRow {
  id: string;
  responsible_id: string;
  base_amount: number | null;
  inputs: unknown;
  computed: unknown;
  total: number | null;
  mirror_record_id: string | null;
  published_at: string | null;
  updated_at?: string;
}

export interface RecomputeResult {
  ok: boolean;
  message?: string;
  members?: number;
  factors?: number;
  queryErrors?: number;
}

/**
 * Membros do plano: lista explícita (memberIds ∪ operações resolvidas, ∩
 * ativos) ou todos os responsáveis ATIVOS canônicos (apelido nunca vira linha
 * — mesma regra de collapseResponsibleOptions). `operationMemberIds` = ids já
 * CANÔNICOS resolvidos das operações do plano (operationMembersFromScopes);
 * segue pura — a resolução com I/O é do caller.
 */
export function memberResponsibles(
  responsibles: { id: string; display_name: string | null }[],
  canon: ResponsibleCanon,
  config: CompPlanConfig,
  operationMemberIds: string[] = []
): { id: string; display_name: string | null }[] {
  const explicit = explicitMemberIds(config, operationMemberIds);
  if (explicit !== null) {
    const byId = new Map(responsibles.map((r) => [r.id, r]));
    return explicit
      .map((id) => byId.get(id))
      .filter((r): r is { id: string; display_name: string | null } => !!r)
      // Defensivo: um apelido que escapou da canonicalização nunca vira linha.
      .filter((r) => !canon.canonicalById.has(r.id));
  }
  return responsibles.filter((r) => !canon.canonicalById.has(r.id));
}

/**
 * Filtro de MEMBRO de um fator: sem memberField é o clássico
 * `responsible_id eq` (o choke point expande para o grupo canônico); com
 * memberField o match é por NOME — `<campo> in (display_names do grupo
 * canônico do membro, apelidos inclusos)`, valores exatamente como o sync
 * grava (lookups.userName / responsibles.display_name). Membro sem nenhum
 * nome ⇒ erro (a célula isola como falha de consulta; NUNCA consultar sem o
 * filtro — vazaria o realizado global p/ todo membro).
 *
 * EQUIPE (factor.memberTeams): remuneração de LÍDER credita também os
 * registros dos liderados. A equipe entra nos DOIS modos; sem equipe
 * configurada o ramo clássico devolve o MESMO `eq` de sempre (byte-idêntico —
 * nenhum plano existente muda de comportamento). No ramo `responsible_id` a
 * expansão canônica de cada id fica com o choke point, que já trata `in` com
 * array (expandResponsibleFilters).
 */
export function memberFilterFor(
  factor: CompFactor,
  memberId: string,
  canon: ResponsibleCanon,
  nameById: Map<string, string | null>
): WidgetFilter | { error: string } {
  // Chave é o id CANÔNICO (convenção do memberTiers); o membro já chega
  // canonicalizado pelos callers, e o canonicalOf é a rede defensiva.
  const leaderId = canonicalOf(memberId, canon) ?? memberId;
  const team = factor.memberTeams?.[leaderId] ?? [];
  const ids = team.length > 0 ? [memberId, ...team] : [memberId];

  if (!factor.memberField) {
    return team.length === 0
      ? { field: "responsible_id", op: "eq", value: memberId }
      : { field: "responsible_id", op: "in", value: expandResponsibleIds(ids, canon) };
  }
  const names: string[] = [];
  for (const id of expandResponsibleIds(ids, canon)) {
    const name = nameById.get(id);
    if (name && name.trim() !== "" && !names.includes(name)) names.push(name);
  }
  if (names.length === 0) {
    return {
      error:
        "Membro sem nome de exibição para casar o campo do plano (memberField).",
    };
  }
  return { field: factor.memberField, op: "in", value: names };
}

/** Campo que identifica o membro no registro (default: Responsável). */
export function memberCreditField(factor: Pick<CompFactor, "memberField">): string {
  return factor.memberField || "responsible_id";
}

/**
 * Alternativas de "campo de crédito VAZIO" (disjuntas entre si e do filtro do
 * próprio, que casa só valores preenchidos). `custom:` mora como TEXTO no
 * jsonb: além do NULL existe a string vazia, que o `is null` não pega (mesmo
 * motivo do `neq ""` de nonEmptyFilters no detalhamento).
 */
function unassignedAlternatives(field: string): WidgetFilter[][] {
  const out: WidgetFilter[][] = [[{ field, op: "is_null" }]];
  if (field.startsWith("custom:")) out.push([{ field, op: "eq", value: "" }]);
  return out;
}

/**
 * Recorte de MEMBRO de um fator como ALTERNATIVAS DISJUNTAS de filtros — a
 * união delas é o que conta para o membro (cada alternativa entra em E com
 * `factor.filters`). Critério pelo `factor.memberCredit[id canônico]`:
 *  - ausente ("próprio"): `[[memberFilterFor(...)]]` — idêntico ao de sempre;
 *  - "all": `[[]]` — sem filtro de membro (sem exigir nome, inclusive);
 *  - "unassigned": só o campo de crédito vazio;
 *  - "own_and_unassigned": próprio (+ equipe) ∪ vazio (erro do próprio sobe).
 * Uma alternativa só ⇒ o caller usa os filtros direto; 2+ ⇒ a basis é
 * dobrada por alternativa (runCalculatedWidget.filterAlternatives).
 */
export function memberScopeFor(
  factor: CompFactor,
  memberId: string,
  canon: ResponsibleCanon,
  nameById: Map<string, string | null>
): { alternatives: WidgetFilter[][] } | { error: string } {
  const key = canonicalOf(memberId, canon) ?? memberId;
  const mode = factor.memberCredit?.[key];
  if (mode === "all") return { alternatives: [[]] };
  const empty = unassignedAlternatives(memberCreditField(factor));
  if (mode === "unassigned") return { alternatives: empty };
  const own = memberFilterFor(factor, memberId, canon, nameById);
  if ("error" in own) return own;
  return {
    alternatives: mode === "own_and_unassigned" ? [[own], ...empty] : [[own]],
  };
}

/**
 * Taxas de conversão dos ALVOS (moeda → R$/unidade) no trimestre do mês —
 * insumo do computeEntry p/ fatores com targetCurrency. Moeda sem taxa fica
 * null (o modelo falha fechado: atingimento null + targetRateMissing).
 */
export function resolveTargetRates(
  config: CompPlanConfig,
  rates: CurrencyRates,
  conv: { year: number; quarter: number }
): Record<string, number | null> {
  const out: Record<string, number | null> = {};
  for (const code of factorTargetCurrencies(config)) {
    out[code] = resolveRate(rates, code, conv.year, conv.quarter);
  }
  return out;
}

/**
 * Conveniência p/ os callers fora do recompute (deriveTotal/publish/pages):
 * fast path SEM consulta quando o plano não usa moeda de alvo; senão carrega
 * as taxas e resolve no trimestre do fim do mês APURADO (mesma regra do
 * recompute — yearQuarterOf(period.to)). `year`/`month` = mês do LANÇAMENTO;
 * o deslocamento de apuração acontece AQUI (apuracaoRef) — nunca no caller.
 */
export async function loadTargetRatesForConfig(
  supabase: SupabaseClient,
  config: CompPlanConfig,
  year: number,
  month: number
): Promise<Record<string, number | null>> {
  if (factorTargetCurrencies(config).length === 0) return {};
  const rates = await loadCurrencyRates(supabase);
  const ref = apuracaoRef(year, month, config);
  const monthEnd = `${ref.year}-${String(ref.month).padStart(2, "0")}-${String(
    lastDayOfMonth(ref.year, ref.month)
  ).padStart(2, "0")}`;
  return resolveTargetRates(config, rates, yearQuarterOf(monthEnd));
}

/**
 * opId → ids CANÔNICOS dedup a partir dos escopos de operação. O vínculo
 * (`responsible_operations`) pode apontar um APELIDO — canonicalizar aqui
 * garante linha na grade e alvo em goals no principal.
 */
export function operationMembersFromScopes(
  scopes: Map<string, OperationScope>,
  canon: ResponsibleCanon
): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const [opId, scope] of scopes) {
    const ids: string[] = [];
    const seen = new Set<string>();
    for (const raw of scope.responsibleIds) {
      const id = canonicalOf(raw, canon);
      if (seen.has(id)) continue;
      seen.add(id);
      ids.push(id);
    }
    out[opId] = ids;
  }
  return out;
}

/**
 * Alvos do mês por membro (chaveados por factorId), lidos de `goals` num batch
 * único: `responsible_id in (grupo canônico expandido)` + `metric in (chaves
 * dos fatores)`. Dobra apelido→canônico: linha do id CANÔNICO sempre vence;
 * apelido só preenche ausência. `opts.year/month` = mês do LANÇAMENTO
 * (pagamento); a janela apurada é derivada AQUI via apuracaoRef — call sites
 * nunca passam mês deslocado (contrato anti-dupla-conversão do model v1.4).
 */
export async function loadTargetsByMember(
  supabase: SupabaseClient,
  opts: {
    year: number;
    month: number;
    config: CompPlanConfig;
    memberIds: string[];
    canon: ResponsibleCanon;
  }
): Promise<Map<string, Record<string, number | null>>> {
  const out = new Map<string, Record<string, number | null>>();
  const metricKeys = opts.config.factors.map((f) => f.metricKey);
  if (metricKeys.length === 0 || opts.memberIds.length === 0) return out;
  const factorByMetric = new Map(
    opts.config.factors.map((f) => [f.metricKey, f.id])
  );
  const expanded = expandResponsibleIds(opts.memberIds, opts.canon);
  const ref = apuracaoRef(opts.year, opts.month, opts.config);
  const { data, error } = await supabase
    .from("goals")
    .select("responsible_id, metric, target")
    .eq("period_year", ref.year)
    .eq("period_month", ref.month)
    .eq("scope", "responsible")
    .in("metric", metricKeys)
    .in("responsible_id", expanded);
  if (error) return out;
  const rows = (data ?? []) as {
    responsible_id: string | null;
    metric: string;
    target: number | null;
  }[];
  const memberSet = new Set(opts.memberIds);
  for (const row of rows) {
    if (!row.responsible_id) continue;
    const canonId = canonicalOf(row.responsible_id, opts.canon);
    if (!memberSet.has(canonId)) continue;
    const factorId = factorByMetric.get(row.metric);
    if (!factorId) continue;
    const bucket = out.get(canonId) ?? {};
    const isCanonicalRow = row.responsible_id === canonId;
    if (isCanonicalRow || bucket[factorId] == null) {
      bucket[factorId] =
        typeof row.target === "number" && Number.isFinite(row.target)
          ? row.target
          : null;
    }
    out.set(canonId, bucket);
  }
  return out;
}

/** Ids por consulta: a lista vai na URL do GET do PostgREST. */
const TITLE_IDS_CHUNK = 100;

/**
 * Nome dos registros pagos como adicional, para a linha dizer de quem é o valor.
 * Quem não volta (excluído, na lixeira) fica sem nome aqui e sem valor na conta.
 */
async function loadRecordTitles(
  supabase: SupabaseClient,
  recordIds: string[]
): Promise<Map<string, string>> {
  const ids = [...new Set(recordIds)];
  const out = new Map<string, string>();
  for (let i = 0; i < ids.length; i += TITLE_IDS_CHUNK) {
    const { data } = await supabase
      .from("records")
      .select("id, title")
      .in("id", ids.slice(i, i + TITLE_IDS_CHUNK))
      .is("deleted_at", null);
    for (const r of (data ?? []) as { id: string; title: string | null }[])
      out.set(r.id, r.title?.trim() || "Registro sem nome");
  }
  return out;
}

/**
 * Recomputa o mês do plano: uma consulta runCalculatedWidget por membro×fator
 * (serializada pelo task-limiter compartilhado), snapshot CRU + total efetivo
 * regravados por entry. `supabase` = client RLS (tabelas); `rpcClient` = o
 * mesmo client embrulhado em memo/TTL para as consultas de widget.
 */
export async function recomputePlanMonth(
  supabase: SupabaseClient,
  rpcClient: SupabaseClient,
  opts: {
    plan: CompPlanRow;
    year: number;
    month: number;
    orgId: string | null;
    // Recalcula SÓ estes membros (ids canônicos) — o "Aplicar" da tela de
    // registros mexe numa pessoa só e não deve pagar a matriz inteira.
    // Ausente = todos, como sempre.
    memberIds?: string[];
  }
): Promise<RecomputeResult> {
  const config = parseCompPlanConfig(opts.plan.config);
  if (!config) {
    return {
      ok: false,
      message: "Configuração do plano inválida — reabra e salve o plano.",
    };
  }
  if (config.factors.length === 0) {
    return { ok: false, message: "O plano não tem fatores." };
  }

  const [sources, correspondences, fieldsRes, rates, canon, respRes, entriesRes, opScopes, moves] =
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
      // TODOS os responsáveis (apelidos/inativos inclusos): o nameById do
      // memberFilterFor precisa dos nomes do grupo canônico inteiro; a lista
      // de MEMBROS segue só o subset ativo (comportamento clássico).
      supabase.from("responsibles").select("id, display_name, active"),
      supabase
        .from("comp_entries")
        .select(
          "id, responsible_id, base_amount, inputs, computed, total, mirror_record_id, published_at"
        )
        .eq("plan_id", opts.plan.id)
        .eq("period_year", opts.year)
        .eq("period_month", opts.month),
      config.memberOperationIds?.length
        ? loadOperationScopes(supabase, config.memberOperationIds)
        : Promise.resolve(new Map<string, OperationScope>()),
      // Registros que contam em outro mês. Falhar aqui PARA o recálculo: sem
      // eles, o registro levado voltaria a contar no mês errado em silêncio.
      loadRecordMoves(supabase, {
        planIds: [opts.plan.id],
        ...(opts.memberIds ? { memberIds: opts.memberIds } : {}),
      }).catch((): RecordMove[] | null => null),
    ]);
  if (!moves) {
    return {
      ok: false,
      message:
        "Não deu para ler os registros que contam em outro mês. Tente recalcular de novo.",
    };
  }
  const allFields = (fieldsRes.data ?? []) as FieldDefinition[];
  const allResponsibles = (respRes.data ?? []) as {
    id: string;
    display_name: string | null;
    active: boolean;
  }[];
  const responsibles = allResponsibles.filter((r) => r.active);
  const nameById = new Map(allResponsibles.map((r) => [r.id, r.display_name]));
  const entries = (entriesRes.data ?? []) as CompEntryRow[];

  const operationMemberIds = resolveOperationMembers(
    config.memberOperationIds,
    operationMembersFromScopes(opScopes, canon)
  );
  const allMembers = memberResponsibles(responsibles, canon, config, operationMemberIds);
  const only = opts.memberIds ? new Set(opts.memberIds) : null;
  const members = only ? allMembers.filter((m) => only.has(m.id)) : allMembers;
  if (members.length === 0)
    return { ok: false, message: "O plano não tem membros ativos." };
  if (members.length * config.factors.length > MAX_RECOMPUTE_CELLS) {
    return {
      ok: false,
      message: `Plano grande demais para recalcular de uma vez (máx. ${MAX_RECOMPUTE_CELLS} células).`,
    };
  }

  const targetsByMember = await loadTargetsByMember(supabase, {
    year: opts.year,
    month: opts.month,
    config,
    memberIds: members.map((m) => m.id),
    canon,
  });

  // Janela APURADA (M-1 quando config.apuracao = "mes_anterior"): desloca SÓ
  // realizado/taxas — targets já deslocam DENTRO de loadTargetsByMember (não
  // deslocar lá em cima: dupla conversão leria M-2); entries/insert seguem no
  // mês de pagamento (opts.year/month).
  const ref = apuracaoRef(opts.year, opts.month, config);
  const period = monthPeriod(ref.year, ref.month, sources);
  const conversionPeriod = yearQuarterOf(period.to);
  const targetRates = resolveTargetRates(config, rates, conversionPeriod);
  const runLimited = createTaskLimiter(WIDGET_TASK_CONCURRENCY);
  const nowIso = new Date().toISOString();
  let queryErrors = 0;
  // Antes das consultas: os registros desmarcados do lançamento e os que mudam
  // de mês entram no recorte de cada fator (record-routing.ts).
  const entryByMember = new Map(entries.map((e) => [e.responsible_id, e]));
  const movesOf = movesByMember(moves);
  const ym = ymKey(opts.year, opts.month);
  const memberIds = new Set(members.map((m) => m.id));
  const titleById = await loadRecordTitles(
    supabase,
    moves
      .filter((m) => m.extra && m.to === ym && memberIds.has(m.memberId))
      .map((m) => m.recordId)
  );

  // Uma consulta por membro×fator; falha de UMA célula isola (realized null +
  // errors[fid]) — os demais fatores do membro seguem valendo.
  const perMember = await Promise.all(
    members.map(async (member) => {
      const memberInputs = parseCompEntryInputs(entryByMember.get(member.id)?.inputs);
      const memberMoves = movesOf.get(member.id) ?? [];
      const routeOf = (factorId: string) =>
        factorRoute({ inputs: memberInputs, moves: memberMoves, factorId, ym });
      const realized: Record<string, number | null> = {};
      const errors: Record<string, string> = {};
      // Consulta do realizado de UM indicador de registros: a pessoa e as
      // condições dele, mais o recorte de registros pedido (`own`) e os trazidos
      // de outro mês (`brought`).
      const runFactor = async (
        factor: CompFactor,
        own: WidgetFilter[],
        brought: string[],
        range = period
      ): Promise<{ value: number | null } | { error: string }> => {
        const scope = memberScopeFor(factor, member.id, canon, nameById);
        if ("error" in scope) return { error: scope.error };
        // Uma alternativa (o caso clássico) entra direto nos filtros — a
        // consulta sai idêntica à de antes; 2+ viram filterAlternatives.
        const single = scope.alternatives.length === 1;
        // Os que não contam por aqui ficam no recorte BASE: valem para toda
        // alternativa de crédito (o choke point faz E de `filters` com cada
        // uma).
        const filters: WidgetFilter[] = [
          ...(factor.filters ?? []),
          ...(single ? scope.alternatives[0] : []),
          ...own,
        ];
        // Trazidos de outro mês: uma parcela por alternativa de crédito, com as
        // mesmas condições — registro que deixou de atendê-las não conta.
        const extraLegs =
          brought.length === 0
            ? []
            : scope.alternatives.map((memberFilters) => ({
                filters: [
                  ...(factor.filters ?? []),
                  ...memberFilters,
                  onlyRecordsFilter(brought),
                ],
                period: anyMonthPeriod(period),
              }));
        try {
          const res = await runCalculatedWidget(rpcClient, {
            formula: factor.formula,
            sources: factor.sources,
            sourceDefs: sources,
            filters,
            ...(single ? {} : { filterAlternatives: scope.alternatives }),
            ...(extraLegs.length > 0 ? { extraLegs } : {}),
            period: range,
            correspondences,
            currencyMode: "fixed",
            currencyCode: "BRL",
            allowNegative: true,
            fields: allFields,
            rates,
            conversionPeriod,
          });
          return { value: res.value };
        } catch (e) {
          return { error: e instanceof Error ? e.message : "Falha na consulta." };
        }
      };
      // Com a rota dada: a do próprio indicador, a do derivado que o lê como
      // origem, ou a de uma comissão.
      const queryFactor = (factor: CompFactor, route: FactorRoute) =>
        runFactor(factor, skipRecordFilters(route), routeIncludeIds(route));
      await Promise.all(
        config.factors.filter((factor) => !isDerivedFactor(factor)).map((factor) =>
          runLimited(async () => {
            const res = await queryFactor(factor, routeOf(factor.id));
            if ("error" in res) {
              realized[factor.id] = null;
              errors[factor.id] = res.error;
              queryErrors += 1;
            } else realized[factor.id] = res.value;
          })
        )
      );
      // Derivado: cada origem COMO O DERIVADO A VÊ — a rota dele (desmarcados e
      // registros de outro mês), não a da origem. Mesma rota ⇒ reaproveita o
      // realizado da origem (nenhuma consulta a mais no caso comum).
      await Promise.all(
        config.factors.filter(isDerivedFactor).flatMap((derived) =>
          derivedSourceFactorIds(derived).map((originId) =>
            runLimited(async () => {
              const origin = config.factors.find((f) => f.id === originId);
              if (!origin || isDerivedFactor(origin)) return;
              const key = derivedOriginKey(derived.id, origin.id);
              if (sameRoute(routeOf(derived.id), routeOf(origin.id))) {
                realized[key] = realized[origin.id] ?? null;
                return;
              }
              const res = await queryFactor(origin, routeOf(derived.id));
              if ("error" in res) {
                realized[key] = null;
                errors[derived.id] = res.error;
                queryErrors += 1;
              } else realized[key] = res.value;
            })
          )
        )
      );
      // Derivado: computeEntry o avalia sobre as origens; herda a falha de
      // qualquer origem para a grade avisar.
      for (const factor of config.factors) {
        if (!isDerivedFactor(factor)) continue;
        const failed = derivedSourceFactorIds(factor).filter((id) => errors[id]);
        if (failed.length > 0) {
          const labels = failed.map(
            (id) => config.factors.find((f) => f.id === id)?.label ?? id
          );
          errors[factor.id] = `Indicador de origem sem resultado: ${labels.join(", ")}.`;
        }
      }
      // Comissão com escolha própria: a quantidade sobre a qual ela é paga, sem
      // tocar no indicador. Rota igual à dele ⇒ nenhuma chave (acompanha-o).
      await Promise.all(
        (config.commissions ?? []).flatMap((block, i) =>
          commissionFactorIds(block).flatMap((factorId) => {
            const factor = config.factors.find((f) => f.id === factorId);
            if (!factor) return [];
            const base = routeOf(factorId);
            const route = commissionRoute({
              moves: memberMoves,
              block,
              base,
              ym,
            });
            if (sameRoute(route, base)) return [];
            const origins = isDerivedFactor(factor)
              ? derivedSourceFactorIds(factor)
              : [factorId];
            return origins.map((originId) =>
              runLimited(async () => {
                const origin = config.factors.find((f) => f.id === originId);
                if (!origin || isDerivedFactor(origin)) return;
                const key = commissionOriginKey(block.id, factorId, originId);
                const res = await queryFactor(origin, route);
                if ("error" in res) {
                  realized[key] = null;
                  errors[commissionErrorKey(block.id)] = `${commissionLabel(block, i)}: ${res.error}`;
                  queryErrors += 1;
                } else realized[key] = res.value;
              })
            );
          })
        )
      );
      // Adicionais: quanto CADA registro marcado soma sozinho no indicador que a
      // comissão paga. Quem veio de outro mês é buscado sem recorte de data.
      const extras = await Promise.all(
        (config.commissions ?? []).flatMap((block, i) => {
          const factor = config.factors.find((f) => f.id === block.basisFactorId);
          if (!factor) return [];
          const route = commissionRoute({
            moves: memberMoves,
            block,
            base: routeOf(factor.id),
            ym,
          });
          return [...(route.extras ?? [])].map(
            async ([recordId, extra]): Promise<CompComputedExtra> => {
              const from = route.movedIn.get(recordId);
              const seen = new Map<string, number | null>();
              await Promise.all(
                (isDerivedFactor(factor)
                  ? derivedSourceFactorIds(factor)
                  : [factor.id]
                ).map((originId) =>
                  runLimited(async () => {
                    const origin = config.factors.find((f) => f.id === originId);
                    if (!origin || isDerivedFactor(origin)) return;
                    const res = await runFactor(
                      origin,
                      [onlyRecordsFilter([recordId])],
                      [],
                      from ? anyMonthPeriod(period) : period
                    );
                    if ("error" in res) {
                      errors[commissionErrorKey(block.id)] = `${commissionLabel(block, i)}: ${res.error}`;
                      queryErrors += 1;
                    } else seen.set(originId, res.value);
                  })
                )
              );
              return {
                ...extra,
                blockId: block.id,
                recordId,
                title: titleById.get(recordId) ?? "Registro não encontrado",
                ...(from ? { from } : {}),
                amount: isDerivedFactor(factor)
                  ? evaluateDerived(config, factor, (id) => seen.get(id) ?? null)
                  : (seen.get(factor.id) ?? null),
              };
            }
          );
        })
      );
      const computed: CompComputedRaw = {
        v: 1,
        at: nowIso,
        ref, // janela apurada (== opts.year/month sem apuração deslocada)
        realized,
        ...(Object.keys(errors).length > 0 ? { errors } : {}),
        ...(extras.length > 0 ? { extras } : {}),
      };
      return { member, computed };
    })
  );

  for (const { member, computed } of perMember) {
    const entry = entryByMember.get(member.id);
    const inputs = parseCompEntryInputs(entry?.inputs);
    const breakdown = computeEntry(
      config,
      entry?.base_amount ?? opts.plan.base_amount_default,
      inputs,
      computed.realized,
      targetsByMember.get(member.id) ?? {},
      member.id,
      targetRates,
      computed.extras
    );
    // Update NUNCA toca inputs/base_amount (overrides sobrevivem ao recompute);
    // insert novo carimba org (WITH CHECK falha alto em org errada).
    const { error } = entry
      ? await supabase
          .from("comp_entries")
          .update({ computed, total: breakdown.total })
          .eq("id", entry.id)
      : await supabase.from("comp_entries").insert({
          plan_id: opts.plan.id,
          responsible_id: member.id,
          period_year: opts.year,
          period_month: opts.month,
          computed,
          total: breakdown.total,
          ...(opts.orgId ? { organization_id: opts.orgId } : {}),
        });
    if (error) return { ok: false, message: error.message };
  }

  return {
    ok: true,
    members: members.length,
    factors: config.factors.length,
    queryErrors,
  };
}
