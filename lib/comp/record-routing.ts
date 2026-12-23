// Versão: 1.2 | Data: 22/12/2026
// v1.2 (22/12/2026): o registro pode contar numa comissão como ADICIONAL
// (`inputs.commissionExtras`), à parte dos outros. Ele segue tendo um destino em
// `commissionRoutes` — sempre gravado, mesmo quando é o do indicador —, e no mês
// em que é pago vai para `FactorRoute.extras`: a conta padrão da comissão o pula
// (routeSkipIds) e o engine o mede sozinho.
// Versão: 1.1 | Data: 22/12/2026
// v1.1 (22/12/2026): a COMISSÃO escolhe os próprios registros
// (`inputs.commissionRoutes`). Dá para pagar uma venda em outro mês sem mexer na
// meta nem no atingimento, que são do indicador. As regras:
//  - sem escolha própria, a comissão ACOMPANHA o indicador (o de sempre);
//  - a escolha própria é uma só por registro × comissão — "none", outro mês, ou
//    o próprio mês da origem, que quer dizer "conta aqui, mesmo que o indicador
//    diga outra coisa" (commissionRoute);
//  - cada escolha da tela diz ONDE vale (RouteChange.factorIds/commissionIds), e
//    quem não foi marcado continua contando como contava: mudar só o indicador
//    FIXA a comissão que o acompanhava, senão o pagamento mudaria junto sem
//    ninguém ter pedido (applyRouteChanges).
// Versão: 1.0 | Data: 22/12/2026
// v1.0 (22/12/2026): EM QUE MÊS cada registro conta na Remuneração — dono
// ÚNICO da regra (engine, detalhamento, gravação e tela derivam daqui).
//
// Por padrão todo registro conta no mês da data dele. Por indicador, dá para:
//  - NÃO CONTAR (`inputs.excluded` do lançamento do mês);
//  - CONTAR EM OUTRO MÊS (`inputs.moved`: registro → "AAAA-MM"), guardado no
//    lançamento onde a escolha foi feita (o mês de ORIGEM do registro).
//
// A regra do "outro mês": registro levado conta SÓ no destino, seja qual for a
// data dele. Por isso, visto de um mês M:
//  - a janela de datas de M ignora os desmarcados, os levados para qualquer
//    outro mês E os trazidos para M (a data pode ter sido corrigida para dentro
//    de M depois — sem isso ele contaria duas vezes);
//  - os trazidos entram à parte, buscados pelo ID, com as mesmas condições do
//    indicador e da pessoa e sem recorte de mês (anyMonthPeriod).
// O mês é sempre o do LANÇAMENTO (o do seletor da tela), nunca o apurado: plano
// que apura sobre o mês anterior desloca sozinho (apuracaoRef).
//
// Client-safe: sem server-only — a tela usa os mesmos helpers puros.
import type { SupabaseClient } from "@supabase/supabase-js";

import type { DashboardPeriod } from "@/lib/widgets/period";
import type { WidgetFilter } from "@/lib/widgets/types";

import {
  COMMISSION_NONE,
  EXCLUDED_ALL_KEY,
  commissionFactorIds,
  commissionTakesExtra,
  excludedRecordIds,
  parseCommissionExtra,
  parseCompEntryInputs,
  ymKey,
  type CompCommissionBlock,
  type CompCommissionExtra,
  type CompEntryInputs,
} from "./model";

/**
 * Um registro que conta fora do padrão, num lançamento. Vale para UM indicador
 * (`factorId`) ou para UMA comissão (`commissionId`), nunca os dois.
 */
export interface RecordMove {
  planId: string;
  memberId: string;
  factorId?: string;
  commissionId?: string;
  recordId: string;
  /** Mês do lançamento de onde ele saiu (onde a escolha está guardada). */
  from: string;
  /**
   * Mês do lançamento em que ele conta. Na comissão pode ser também
   * COMMISSION_NONE (não é pago) ou o próprio `from` (conta na origem, mesmo que
   * o indicador diga outra coisa).
   */
  to: string;
  /**
   * Indicadores em que o registro está DESMARCADO no mês de origem. Só nas
   * escolhas de comissão: visto do destino, é o que separa "o indicador conta
   * em novembro" de "o indicador não conta em mês nenhum".
   */
  notCounted?: string[];
  /** Pago como adicional da comissão, e não junto dos outros registros. */
  extra?: CompCommissionExtra;
}

/** Linha de comp_entries que pode carregar `inputs.moved`/`commissionRoutes`. */
export interface MoveCarrierRow {
  plan_id: string;
  responsible_id: string;
  period_year: number;
  period_month: number;
  inputs: unknown;
  updated_at?: string | null;
}

/**
 * Achata os lançamentos em movimentos. O mesmo registro × indicador levado por
 * DOIS lançamentos (não acontece pela tela, que grava num só) fica com a
 * escolha mais recente — nunca com as duas, que o contariam em dobro.
 */
export function recordMovesFromRows(rows: MoveCarrierRow[]): RecordMove[] {
  const byKey = new Map<string, RecordMove>();
  const sorted = [...rows].sort((a, b) =>
    String(a.updated_at ?? "").localeCompare(String(b.updated_at ?? ""))
  );
  for (const row of sorted) {
    const { moved, commissionRoutes, commissionExtras, excluded } =
      parseCompEntryInputs(row.inputs);
    const from = ymKey(row.period_year, row.period_month);
    const add = (
      where: { factorId: string } | { commissionId: string },
      recordId: string,
      to: string,
      rest: Pick<RecordMove, "notCounted" | "extra"> = {}
    ) =>
      byKey.set(
        [row.plan_id, row.responsible_id, JSON.stringify(where), recordId].join("|"),
        {
          planId: row.plan_id,
          memberId: row.responsible_id,
          ...where,
          recordId,
          from,
          to,
          ...rest,
        }
      );
    for (const [factorId, byRecord] of Object.entries(moved ?? {}))
      for (const [recordId, to] of Object.entries(byRecord))
        // Num indicador, levar para o próprio mês é não levar.
        if (to !== from) add({ factorId }, recordId, to);
    for (const [commissionId, byRecord] of Object.entries(commissionRoutes ?? {}))
      for (const [recordId, to] of Object.entries(byRecord)) {
        const notCounted = Object.keys(excluded ?? {}).filter((f) =>
          excluded?.[f].includes(recordId)
        );
        const extra = commissionExtras?.[commissionId]?.[recordId];
        add({ commissionId }, recordId, to, {
          ...(notCounted.length > 0 ? { notCounted } : {}),
          ...(extra ? { extra } : {}),
        });
      }
  }
  return [...byKey.values()];
}

/**
 * Movimentos dos planos dados, de QUALQUER mês: é o destino que precisa saber
 * o que foi levado para ele. Só os lançamentos que carregam a chave (são
 * poucos). Erro de leitura LANÇA — calcular sem saber dos movimentos pagaria o
 * registro no mês errado em silêncio.
 */
export async function loadRecordMoves(
  supabase: SupabaseClient,
  opts: { planIds: string[]; memberIds?: string[] }
): Promise<RecordMove[]> {
  if (opts.planIds.length === 0 || opts.memberIds?.length === 0) return [];
  let q = supabase
    .from("comp_entries")
    .select(
      "plan_id, responsible_id, period_year, period_month, inputs, updated_at"
    )
    .in("plan_id", opts.planIds)
    .or("inputs->>moved.not.is.null,inputs->>commissionRoutes.not.is.null");
  if (opts.memberIds) q = q.in("responsible_id", opts.memberIds);
  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return recordMovesFromRows((data ?? []) as MoveCarrierRow[]);
}

/** Movimentos agrupados por membro (os lançamentos são por membro). */
export function movesByMember(moves: RecordMove[]): Map<string, RecordMove[]> {
  const out = new Map<string, RecordMove[]>();
  for (const m of moves) {
    const list = out.get(m.memberId);
    if (list) list.push(m);
    else out.set(m.memberId, [m]);
  }
  return out;
}

/** O que foge do padrão num indicador (ou comissão), visto de UM mês. */
export interface FactorRoute {
  /** Desmarcados neste mês: não contam. */
  excluded: ReadonlySet<string>;
  /** Contam em OUTRO mês: id → "AAAA-MM" do destino. */
  movedOut: ReadonlyMap<string, string>;
  /** Trazidos para este mês: id → "AAAA-MM" de onde vieram. */
  movedIn: ReadonlyMap<string, string>;
  /**
   * Só na rota de uma comissão: os que ela paga neste mês como adicional. Contam
   * aqui, mas fora da conta padrão — quem veio de outro mês está também em
   * `movedIn`.
   */
  extras?: ReadonlyMap<string, CompCommissionExtra>;
}

/** `moves` = os do membro NESTE plano (os demais indicadores são ignorados). */
export function factorRoute(args: {
  inputs: Pick<CompEntryInputs, "excluded"> | null | undefined;
  moves: readonly RecordMove[];
  factorId: string;
  ym: string;
}): FactorRoute {
  const movedOut = new Map<string, string>();
  const movedIn = new Map<string, string>();
  for (const m of args.moves) {
    if (m.factorId !== args.factorId) continue;
    if (m.to === args.ym) movedIn.set(m.recordId, m.from);
    else movedOut.set(m.recordId, m.to);
  }
  return {
    excluded: new Set(excludedRecordIds(args.inputs, args.factorId)),
    movedOut,
    movedIn,
  };
}

/**
 * A rota de uma COMISSÃO: a do indicador sobre o qual ela é paga (`base`), com
 * as escolhas próprias dela por cima, registro a registro. `moves` = os do
 * membro neste plano.
 */
export function commissionRoute(args: {
  moves: readonly RecordMove[];
  block: CompCommissionBlock;
  base: FactorRoute;
  ym: string;
}): FactorRoute {
  const own = args.moves.filter((m) => m.commissionId === args.block.id);
  if (own.length === 0) return args.base;
  const excluded = new Set(args.base.excluded);
  const movedOut = new Map(args.base.movedOut);
  const movedIn = new Map(args.base.movedIn);
  const extras = new Map<string, CompCommissionExtra>();
  for (const m of own) {
    excluded.delete(m.recordId);
    movedOut.delete(m.recordId);
    movedIn.delete(m.recordId);
    // Bloco que virou valor fixo depois da escolha: não há o que separar, e o
    // registro volta a contar como os outros.
    if (m.extra && m.to === args.ym && commissionTakesExtra(args.block))
      extras.set(m.recordId, m.extra);
    if (m.to === COMMISSION_NONE) excluded.add(m.recordId);
    // Conta na origem: volta a valer a data do registro, sem exceção nenhuma.
    else if (m.to === m.from) continue;
    else if (m.to === args.ym) movedIn.set(m.recordId, m.from);
    else movedOut.set(m.recordId, m.to);
  }
  return {
    excluded,
    movedOut,
    movedIn,
    ...(extras.size > 0 ? { extras } : {}),
  };
}

/** De onde um registro com alguma escolha veio. */
export interface RecordOrigin {
  ym: string;
  /** Indicadores em que ele não conta nem lá. */
  notCounted: readonly string[];
}

/**
 * Mês de ORIGEM de cada registro com alguma escolha: onde ele conta quando nada
 * diz o contrário. A tela precisa disso para o registro que está na lista só
 * porque a comissão (ou outro indicador) o trouxe.
 */
export function recordOrigins(
  moves: readonly RecordMove[]
): Map<string, RecordOrigin> {
  const out = new Map<string, RecordOrigin>();
  for (const m of moves)
    out.set(m.recordId, {
      ym: m.from,
      notCounted: m.notCounted ?? out.get(m.recordId)?.notCounted ?? [],
    });
  return out;
}

/**
 * Onde o registro conta HOJE num indicador (ou, com `commissionId`, numa
 * comissão paga sobre ele), visto do mês em tela. `route` é a do indicador ou a
 * da comissão; `origin` só para registro cuja data NÃO é do mês em tela.
 */
export function routeTargetOf(args: {
  route: FactorRoute;
  recordId: string;
  factorId: string;
  commissionId?: string;
  origin: RecordOrigin | null;
  moves: readonly RecordMove[];
}): RouteTarget {
  const { route, recordId, origin } = args;
  if (route.excluded.has(recordId)) return "none";
  const out = route.movedOut.get(recordId);
  if (out != null) return out;
  if (route.movedIn.has(recordId) || origin == null) return "here";
  // Conta na origem — a menos que o indicador o tenha desmarcado lá e a
  // comissão, se for ela, não tenha escolha própria.
  const chosen =
    args.commissionId != null &&
    args.moves.some(
      (m) => m.commissionId === args.commissionId && m.recordId === recordId
    );
  return !chosen &&
    [args.factorId, EXCLUDED_ALL_KEY].some((f) => origin.notCounted.includes(f))
    ? "none"
    : origin.ym;
}

/** Ids que a janela de datas do mês NÃO pode contar (ver cabeçalho). */
export function routeSkipIds(route: FactorRoute): string[] {
  return [
    ...new Set([
      ...route.excluded,
      ...route.movedOut.keys(),
      ...route.movedIn.keys(),
      ...(route.extras?.keys() ?? []),
    ]),
  ];
}

/**
 * Ids trazidos de outro mês que CONTAM aqui (trazido e desmarcado não conta; o
 * adicional é medido sozinho).
 */
export function routeIncludeIds(route: FactorRoute): string[] {
  return [...route.movedIn.keys()].filter(
    (id) => !route.excluded.has(id) && !route.extras?.has(id)
  );
}

/** Os dois recortes contam exatamente os mesmos registros? */
export function sameRoute(a: FactorRoute, b: FactorRoute): boolean {
  const same = (x: string[], y: string[]) => {
    const set = new Set(y);
    return x.length === y.length && x.every((id) => set.has(id));
  };
  return (
    same(routeSkipIds(a), routeSkipIds(b)) &&
    same(routeIncludeIds(a), routeIncludeIds(b))
  );
}

/**
 * Filtros que tiram registros da janela do mês: um `id neq` por registro,
 * combinados em E pelo RPC (que aceita `id` desde a 0153 e não tem "not in").
 */
export function skipRecordFilters(route: FactorRoute): WidgetFilter[] {
  return routeSkipIds(route).map((id) => ({
    field: "id",
    op: "neq",
    value: id,
  }));
}

/** Filtro que busca registros pelo id (os trazidos de outro mês). */
export function onlyRecordsFilter(ids: string[]): WidgetFilter {
  return { field: "id", op: "in", value: ids };
}

/**
 * O MESMO período, sem recorte de mês: é como se buscam os registros trazidos,
 * cuja data é de outro mês. Continua sendo um período (e não "sem filtro") de
 * propósito: a coluna de data por fonte segue valendo — registro sem data
 * continua fora, e os mocks de Data Reunião só contam em consulta que a
 * referencia.
 */
export function anyMonthPeriod(period: DashboardPeriod): DashboardPeriod {
  return { ...period, from: "1900-01-01", to: "2999-12-31" };
}

/** Situação de uma linha listada, no mês em tela. */
export interface RoutedRow {
  excluded: boolean;
  /** Mês em que ela conta, quando não é o da tela. */
  movedTo: string | null;
}

/** A linha entra na conta do mês em tela? */
export function rowCounts(row: RoutedRow): boolean {
  return !row.excluded && row.movedTo == null;
}

/**
 * Registros que fogem do padrão no mês (desmarcados, levados daqui ou trazidos
 * para cá), sem repetir quem aparece em mais de um indicador. É o número de
 * "ajustes" que a grade mostra ao lado da pessoa.
 */
export function adjustedRecordIds(args: {
  inputs: Pick<CompEntryInputs, "excluded"> | null | undefined;
  moves: readonly RecordMove[];
  ym: string;
  factorIds: readonly string[];
  /** Comissões a considerar; ausente = só os indicadores. */
  commissionIds?: readonly string[];
}): Set<string> {
  const out = new Set<string>();
  const known = new Set(args.factorIds);
  const commissions = new Set(args.commissionIds ?? []);
  for (const factorId of args.factorIds)
    for (const id of excludedRecordIds(args.inputs, factorId)) out.add(id);
  for (const m of args.moves)
    if (
      (m.factorId != null
        ? known.has(m.factorId)
        : m.commissionId != null && commissions.has(m.commissionId)) &&
      (m.from === args.ym || m.to === args.ym)
    )
      out.add(m.recordId);
  return out;
}

// ===================== Gravação =====================

/** Onde o registro passa a contar: neste mês, em nenhum, ou num "AAAA-MM". */
export type RouteTarget = "here" | "none" | (string & {});

export interface RouteChange {
  recordId: string;
  to: RouteTarget;
  /** Indicadores em que a escolha vale (mudam meta e atingimento). */
  factorIds: string[];
  /** Comissões em que a escolha vale (muda só o que é pago). */
  commissionIds: string[];
  /**
   * Nas comissões marcadas, pagar como adicional: o motivo vale para todas e a
   * taxa é por comissão. Ausente = conta junto com os outros registros.
   */
  extra?: { reason?: string; rates?: Record<string, number> };
}

/** Lançamento de um mês do membro no plano, como a gravação o enxerga. */
export interface RouteEntry {
  ym: string;
  inputs: CompEntryInputs;
  updatedAt?: string | null;
}

export interface RouteChangeResult {
  /** Lançamentos cujos `inputs` mudaram, prontos para gravar. */
  inputsByMonth: Map<string, CompEntryInputs>;
  /** Meses cuja CONTA muda (e só eles): são os que precisam ser recalculados. */
  affected: string[];
}

/** Identidade de um adicional para comparação (a ordem das chaves não conta). */
const extraKey = (x: CompCommissionExtra | null): string =>
  x == null ? "" : JSON.stringify([x.reason ?? "", x.rate ?? null]);

/** Situação do registro num mês: dentro/fora por escolha, ou pela data dele. */
type RouteStatus = "in" | "out" | "own";

/**
 * Aplica as escolhas da tela sobre os lançamentos do membro no plano — PURA.
 *
 * `ym` é o mês em tela. As escolhas são um DELTA (só os registros mexidos),
 * então nada que não está na tela se perde. Elas moram sempre no lançamento de
 * ORIGEM do registro: mudar o destino de um já levado reescreve a escolha
 * original em vez de empilhar outra.
 */
export function applyRouteChanges(args: {
  /** Todos os indicadores do plano (para desfazer a chave legada "*"). */
  factorIds: readonly string[];
  /** Todas as comissões do plano: as não marcadas precisam ficar como estão. */
  commissions: readonly CompCommissionBlock[];
  ym: string;
  entries: readonly RouteEntry[];
  changes: readonly RouteChange[];
}): RouteChangeResult {
  const { ym, factorIds } = args;
  type State = Map<string, CompEntryInputs>;
  const before: State = new Map(args.entries.map((e) => [e.ym, e.inputs]));
  const work: State = new Map(
    args.entries.map((e) => [e.ym, structuredClone(e.inputs)])
  );
  if (!work.has(ym)) work.set(ym, parseCompEntryInputs(null));
  // Do mais antigo ao mais recente: com a escolha duplicada em dois
  // lançamentos vale a última (mesma precedência de recordMovesFromRows).
  const order = [...args.entries]
    .sort((a, b) =>
      String(a.updatedAt ?? "").localeCompare(String(b.updatedAt ?? ""))
    )
    .map((e) => e.ym);
  const touched = new Set<string>();
  const affected = new Set<string>();

  const setExcluded = (month: string, fid: string, id: string, on: boolean) => {
    const inputs = work.get(month);
    if (!inputs || excludedRecordIds(inputs, fid).includes(id) === on) return;
    // A chave legada "*" (valia para todo indicador) é desfeita na primeira
    // mudança: cada indicador herda a lista e ela some — senão o registro
    // seguiria fora de todos mesmo depois de voltar a contar num deles.
    const lists: Record<string, string[]> = {};
    for (const f of inputs.excluded?.[EXCLUDED_ALL_KEY]
      ? new Set([...factorIds, ...Object.keys(inputs.excluded)])
      : Object.keys(inputs.excluded ?? {})) {
      if (f !== EXCLUDED_ALL_KEY) lists[f] = excludedRecordIds(inputs, f);
    }
    const next = (lists[fid] ?? []).filter((x) => x !== id);
    if (on) next.push(id);
    if (next.length > 0) lists[fid] = next;
    else delete lists[fid];
    if (Object.keys(lists).length > 0) inputs.excluded = lists;
    else delete inputs.excluded;
    touched.add(month);
  };

  /** Grava (ou apaga, com `to` nulo) o destino numa chave de `moved`/comissão. */
  const setTarget = (
    field: "moved" | "commissionRoutes",
    month: string,
    key: string,
    id: string,
    to: string | null
  ) => {
    const inputs = work.get(month);
    if (!inputs || (inputs[field]?.[key]?.[id] ?? null) === to) return;
    const byRecord = { ...(inputs[field]?.[key] ?? {}) };
    if (to == null) delete byRecord[id];
    else byRecord[id] = to;
    const all = { ...(inputs[field] ?? {}) };
    if (Object.keys(byRecord).length > 0) all[key] = byRecord;
    else delete all[key];
    if (Object.keys(all).length > 0) inputs[field] = all;
    else delete inputs[field];
    touched.add(month);
  };

  /** Marca (ou desmarca, com `extra` nulo) o registro como adicional. */
  const setExtra = (
    month: string,
    key: string,
    id: string,
    extra: CompCommissionExtra | null
  ) => {
    const inputs = work.get(month);
    const current = inputs?.commissionExtras?.[key]?.[id] ?? null;
    if (!inputs || extraKey(current) === extraKey(extra)) return;
    const byRecord = { ...(inputs.commissionExtras?.[key] ?? {}) };
    if (extra == null) delete byRecord[id];
    else byRecord[id] = extra;
    const all = { ...(inputs.commissionExtras ?? {}) };
    if (Object.keys(byRecord).length > 0) all[key] = byRecord;
    else delete all[key];
    if (Object.keys(all).length > 0) inputs.commissionExtras = all;
    else delete inputs.commissionExtras;
    touched.add(month);
  };

  /** Lançamentos que guardam o destino do registro nesta chave. */
  const carriers = (
    state: State,
    field: "moved" | "commissionRoutes",
    key: string,
    id: string
  ) =>
    [...new Set([...order, ym])].filter(
      (m) => state.get(m)?.[field]?.[key]?.[id] != null
    );

  /** Mês de origem do registro: o de qualquer escolha dele, senão o da tela. */
  const originOf = (id: string): string =>
    order
      .filter((m) => {
        const i = before.get(m);
        return [
          ...Object.values(i?.moved ?? {}),
          ...Object.values(i?.commissionRoutes ?? {}),
        ].some((byRecord) => byRecord[id] != null);
      })
      .at(-1) ?? ym;

  const factorStatus = (
    state: State,
    month: string,
    fid: string,
    id: string
  ): RouteStatus => {
    if (excludedRecordIds(state.get(month), fid).includes(id)) return "out";
    const home = carriers(state, "moved", fid, id)
      .filter((m) => state.get(m)?.moved?.[fid]?.[id] !== m)
      .at(-1);
    if (home == null) return "own";
    return state.get(home)?.moved?.[fid]?.[id] === month ? "in" : "out";
  };

  const commissionStatus = (
    state: State,
    month: string,
    block: CompCommissionBlock,
    fid: string,
    id: string
  ): string => {
    const home = carriers(state, "commissionRoutes", block.id, id).at(-1);
    if (home == null) return factorStatus(state, month, fid, id);
    const to = state.get(home)?.commissionRoutes?.[block.id]?.[id];
    // Motivo e taxa fazem parte da situação: trocar qualquer um muda o que o mês
    // mostra, e ele precisa ser recalculado.
    const extra = state.get(home)?.commissionExtras?.[block.id]?.[id];
    if (extra && to === month) return `extra:${extraKey(extra)}`;
    if (to === home) return "own";
    return to === month ? "in" : "out";
  };

  /** Destino do registro num indicador: "none", o mês, ou a própria origem. */
  const factorTarget = (state: State, fid: string, id: string, origin: string) => {
    const home = carriers(state, "moved", fid, id).at(-1);
    const target = home ? (state.get(home)?.moved?.[fid]?.[id] ?? origin) : origin;
    return excludedRecordIds(state.get(target), fid).includes(id)
      ? COMMISSION_NONE
      : target;
  };

  for (const change of args.changes) {
    const { recordId: id, to, factorIds: scope, commissionIds } = change;
    const target = to === "here" || to === "none" ? ym : to;
    const origin = originOf(id);
    const months = new Set([ym, origin, target]);

    for (const fid of scope) {
      const from = carriers(work, "moved", fid, id);
      const home = from.at(-1) ?? origin;
      months.add(home);
      const previous = work.get(home)?.moved?.[fid]?.[id];
      if (previous) months.add(previous);
      for (const dup of from.slice(0, -1)) setTarget("moved", dup, fid, id, null);
      setTarget("moved", home, fid, id, target === home ? null : target);
      setExcluded(ym, fid, id, to === "none");
      // "Contar em janeiro" é uma ordem sobre janeiro também: um desmarcado
      // antigo de lá a anularia sem aviso.
      if (target !== ym) setExcluded(target, fid, id, false);
    }

    for (const block of args.commissions) {
      const quantities = commissionFactorIds(block);
      const [main] = quantities;
      if (main == null) continue; // só depende da meta: segue o indicador
      const from = carriers(work, "commissionRoutes", block.id, id);
      const home = from.at(-1) ?? origin;
      const own = work.get(home)?.commissionRoutes?.[block.id]?.[id];
      months.add(home);
      if (own && own !== COMMISSION_NONE) months.add(own);
      // Marcada: vai para onde a pessoa mandou. Não marcada: fica como contava,
      // mesmo que o indicador que ela acompanhava tenha mudado agora.
      const marked = commissionIds.includes(block.id);
      const wanted = marked
        ? to === "none"
          ? COMMISSION_NONE
          : target
        : (own ?? factorTarget(before, main, id, origin));
      const extra =
        wanted === COMMISSION_NONE || !commissionTakesExtra(block)
          ? null
          : marked
            ? change.extra
              ? parseCommissionExtra({
                  reason: change.extra.reason,
                  rate: change.extra.rates?.[block.id],
                })
              : null
            : (work.get(home)?.commissionExtras?.[block.id]?.[id] ?? null);
      // Só o que DIFERE do indicador vira escolha própria — igual a ele, ela
      // volta a acompanhá-lo. O adicional difere sempre: guarda o destino.
      const follows =
        extra == null &&
        quantities.every(
          (fid) => factorTarget(work, fid, id, origin) === wanted
        );
      for (const dup of from.slice(0, -1)) {
        setTarget("commissionRoutes", dup, block.id, id, null);
        setExtra(dup, block.id, id, null);
      }
      setTarget("commissionRoutes", home, block.id, id, follows ? null : wanted);
      setExtra(home, block.id, id, extra);
    }

    for (const month of months) {
      const changed =
        scope.some(
          (fid) =>
            factorStatus(before, month, fid, id) !==
            factorStatus(work, month, fid, id)
        ) ||
        args.commissions.some((block) =>
          commissionFactorIds(block).some(
            (fid) =>
              commissionStatus(before, month, block, fid, id) !==
              commissionStatus(work, month, block, fid, id)
          )
        );
      if (changed) affected.add(month);
    }
  }

  return {
    inputsByMonth: new Map(
      [...touched].map((m) => [m, work.get(m) as CompEntryInputs])
    ),
    affected: [...affected].sort(),
  };
}
