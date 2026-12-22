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
  EXCLUDED_ALL_KEY,
  excludedRecordIds,
  parseCompEntryInputs,
  ymKey,
  type CompEntryInputs,
} from "./model";

/** Um registro que conta em outro mês, num indicador de um lançamento. */
export interface RecordMove {
  planId: string;
  memberId: string;
  factorId: string;
  recordId: string;
  /** Mês do lançamento de onde ele saiu (onde a escolha está guardada). */
  from: string;
  /** Mês do lançamento em que ele conta. */
  to: string;
}

/** Linha de comp_entries que pode carregar `inputs.moved`. */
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
    const moved = parseCompEntryInputs(row.inputs).moved;
    if (!moved) continue;
    const from = ymKey(row.period_year, row.period_month);
    for (const [factorId, byRecord] of Object.entries(moved)) {
      for (const [recordId, to] of Object.entries(byRecord)) {
        if (to === from) continue; // levar para o próprio mês é não levar
        byKey.set(
          [row.plan_id, row.responsible_id, factorId, recordId].join("|"),
          {
            planId: row.plan_id,
            memberId: row.responsible_id,
            factorId,
            recordId,
            from,
            to,
          }
        );
      }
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
    .not("inputs->>moved", "is", null);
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

/** O que foge do padrão num indicador, visto de UM mês. */
export interface FactorRoute {
  /** Desmarcados neste mês: não contam. */
  excluded: ReadonlySet<string>;
  /** Contam em OUTRO mês: id → "AAAA-MM" do destino. */
  movedOut: ReadonlyMap<string, string>;
  /** Trazidos para este mês: id → "AAAA-MM" de onde vieram. */
  movedIn: ReadonlyMap<string, string>;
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

/** Ids que a janela de datas do mês NÃO pode contar (ver cabeçalho). */
export function routeSkipIds(route: FactorRoute): string[] {
  return [
    ...new Set([
      ...route.excluded,
      ...route.movedOut.keys(),
      ...route.movedIn.keys(),
    ]),
  ];
}

/** Ids trazidos de outro mês que CONTAM aqui (trazido e desmarcado não conta). */
export function routeIncludeIds(route: FactorRoute): string[] {
  return [...route.movedIn.keys()].filter((id) => !route.excluded.has(id));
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
}): Set<string> {
  const out = new Set<string>();
  const known = new Set(args.factorIds);
  for (const factorId of args.factorIds)
    for (const id of excludedRecordIds(args.inputs, factorId)) out.add(id);
  for (const m of args.moves)
    if (known.has(m.factorId) && (m.from === args.ym || m.to === args.ym))
      out.add(m.recordId);
  return out;
}

// ===================== Gravação =====================

/** Onde o registro passa a contar: neste mês, em nenhum, ou num "AAAA-MM". */
export type RouteTarget = "here" | "none" | (string & {});

export interface RouteChange {
  recordId: string;
  to: RouteTarget;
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

/**
 * Aplica as escolhas da tela sobre os lançamentos do membro no plano — PURA.
 *
 * `ym` é o mês em tela e `scope` os indicadores em que a escolha vale. A
 * escolha é um DELTA (só os registros mexidos), então nada que não está na tela
 * se perde. O movimento mora sempre no lançamento de ORIGEM: mudar o destino de
 * um registro já levado reescreve a escolha original em vez de empilhar outra.
 */
export function applyRouteChanges(args: {
  /** Todos os indicadores do plano (para desfazer a chave legada "*"). */
  factorIds: readonly string[];
  scope: readonly string[];
  ym: string;
  entries: readonly RouteEntry[];
  changes: readonly RouteChange[];
}): RouteChangeResult {
  const { ym, factorIds } = args;
  const before = new Map(args.entries.map((e) => [e.ym, e.inputs]));
  const work = new Map(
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

  const setMoved = (
    month: string,
    fid: string,
    id: string,
    to: string | null
  ) => {
    const inputs = work.get(month);
    if (!inputs || (inputs.moved?.[fid]?.[id] ?? null) === to) return;
    const byRecord = { ...(inputs.moved?.[fid] ?? {}) };
    if (to == null) delete byRecord[id];
    else byRecord[id] = to;
    const moved = { ...(inputs.moved ?? {}) };
    if (Object.keys(byRecord).length > 0) moved[fid] = byRecord;
    else delete moved[fid];
    if (Object.keys(moved).length > 0) inputs.moved = moved;
    else delete inputs.moved;
    touched.add(month);
  };

  /** Situação do registro num mês: "in"/"out" por escolha, "own" = pela data. */
  const statusIn = (
    state: Map<string, CompEntryInputs>,
    month: string,
    fid: string,
    id: string
  ): "in" | "out" | "own" => {
    if (excludedRecordIds(state.get(month), fid).includes(id)) return "out";
    const home = [...order]
      .reverse()
      .concat(ym)
      .find((m) => {
        const to = state.get(m)?.moved?.[fid]?.[id];
        return to != null && to !== m;
      });
    if (home == null) return "own";
    return state.get(home)?.moved?.[fid]?.[id] === month ? "in" : "out";
  };

  for (const fid of args.scope) {
    for (const { recordId: id, to } of args.changes) {
      const target = to === "here" || to === "none" ? ym : to;
      const carriers = order.filter(
        (m) => work.get(m)?.moved?.[fid]?.[id] != null
      );
      const home = carriers.at(-1) ?? ym;
      const months = new Set([ym, home, target]);
      const previous = work.get(home)?.moved?.[fid]?.[id];
      if (previous) months.add(previous);

      for (const dup of carriers.slice(0, -1)) setMoved(dup, fid, id, null);
      setMoved(home, fid, id, target === home ? null : target);
      setExcluded(ym, fid, id, to === "none");
      // "Contar em janeiro" é uma ordem sobre janeiro também: um desmarcado
      // antigo de lá a anularia sem aviso.
      if (target !== ym) setExcluded(target, fid, id, false);

      for (const month of months)
        if (
          statusIn(before, month, fid, id) !== statusIn(work, month, fid, id)
        )
          affected.add(month);
    }
  }

  return {
    inputsByMonth: new Map(
      [...touched].map((m) => [m, work.get(m) as CompEntryInputs])
    ),
    affected: [...affected].sort(),
  };
}
