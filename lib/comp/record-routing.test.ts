// Versão: 1.2 | Data: 22/12/2026
// v1.2: ADICIONAL — conta no destino fora da conta padrão, com destino sempre
// gravado; e só some quando alguém diz, nunca por mexer no indicador.
// Versão: 1.1 | Data: 22/12/2026
// v1.1: a COMISSÃO com escolha própria — acompanha o indicador até alguém dizer
// o contrário, e mudar um sem marcar o outro nunca arrasta o outro junto.
// Versão: 1.0 | Data: 22/12/2026
// Em que mês cada registro conta na Remuneração (record-routing.ts). O que está
// pinado: o registro levado conta SÓ no destino (sai da janela de datas da
// origem E da do destino, e entra uma vez pelo id); a escolha mora no lançamento
// de origem e mudar de ideia a reescreve em vez de empilhar outra; aplicar é um
// DELTA (o que não foi mexido sobrevive); e o recálculo pega todo mês cuja conta
// mudou, e só eles.
import { describe, expect, it } from "vitest";

import { fakeSupabase, hasStep } from "@/tests/helpers/fake-supabase";

import {
  parseCompEntryInputs,
  type CompCommissionBlock,
  type CompEntryInputs,
} from "./model";
import {
  adjustedRecordIds,
  anyMonthPeriod,
  applyRouteChanges,
  commissionRoute,
  factorRoute,
  loadRecordMoves,
  movesByMember,
  onlyRecordsFilter,
  recordMovesFromRows,
  recordOrigins,
  routeIncludeIds,
  routeSkipIds,
  routeTargetOf,
  rowCounts,
  sameRoute,
  skipRecordFilters,
  type MoveCarrierRow,
  type RecordMove,
  type RouteChange,
  type RouteTarget,
} from "./record-routing";

const A = "aaaaaaaa-0000-4000-8000-000000000001";
const B = "bbbbbbbb-0000-4000-8000-000000000002";
const C = "cccccccc-0000-4000-8000-000000000003";

const NOV = "2026-11";
const DEZ = "2026-12";
const JAN = "2027-01";

const inputs = (over: Partial<CompEntryInputs> = {}): CompEntryInputs => ({
  ...parseCompEntryInputs(null),
  ...over,
});

const carrier = (over: Partial<MoveCarrierRow> = {}): MoveCarrierRow => ({
  plan_id: "p1",
  responsible_id: "ana",
  period_year: 2026,
  period_month: 11,
  inputs: { moved: { f_v: { [A]: DEZ } } },
  updated_at: "2026-11-10T00:00:00Z",
  ...over,
});

const move = (over: Partial<RecordMove> = {}): RecordMove => ({
  planId: "p1",
  memberId: "ana",
  factorId: "f_v",
  recordId: A,
  from: NOV,
  to: DEZ,
  ...over,
});

describe("recordMovesFromRows", () => {
  it("achata os lançamentos e ignora quem foi 'levado' para o próprio mês", () => {
    expect(
      recordMovesFromRows([
        carrier({ inputs: { moved: { f_v: { [A]: DEZ, [B]: NOV } } } }),
        carrier({ responsible_id: "bia", inputs: { excluded: { f_v: [C] } } }),
      ])
    ).toEqual([move()]);
  });

  it("o mesmo registro levado por dois lançamentos fica com a escolha mais recente", () => {
    // Contar as duas pagaria o registro em dobro.
    const antiga = carrier();
    const nova = carrier({
      period_month: 10,
      inputs: { moved: { f_v: { [A]: JAN } } },
      updated_at: "2026-11-20T00:00:00Z",
    });
    for (const rows of [
      [antiga, nova],
      [nova, antiga],
    ])
      expect(recordMovesFromRows(rows)).toEqual([
        move({ from: "2026-10", to: JAN }),
      ]);
  });
});

describe("loadRecordMoves", () => {
  it("lê os lançamentos de QUALQUER mês do plano que carregam a escolha", async () => {
    const { db, queries } = fakeSupabase({ tables: { comp_entries: [carrier()] } });
    expect(await loadRecordMoves(db, { planIds: ["p1"], memberIds: ["ana"] })).toEqual([
      move(),
    ]);
    expect(queries).toHaveLength(1);
    expect(hasStep(queries[0], "in", "plan_id", ["p1"])).toBe(true);
    expect(hasStep(queries[0], "in", "responsible_id", ["ana"])).toBe(true);
    expect(
      hasStep(
        queries[0],
        "or",
        "inputs->>moved.not.is.null,inputs->>commissionRoutes.not.is.null"
      )
    ).toBe(true);
    // Sem recorte de mês: é o destino que precisa saber o que veio.
    expect(queries[0].steps.some((s) => String(s.args[0]).startsWith("period_"))).toBe(false);
  });

  it("sem plano ou sem membro não consulta", async () => {
    const { db, queries } = fakeSupabase({});
    expect(await loadRecordMoves(db, { planIds: [] })).toEqual([]);
    expect(await loadRecordMoves(db, { planIds: ["p1"], memberIds: [] })).toEqual([]);
    expect(queries).toHaveLength(0);
  });

  it("falha de leitura LANÇA — calcular sem saber pagaria no mês errado", async () => {
    const { db } = fakeSupabase({
      tables: { comp_entries: () => ({ data: null, error: { message: "caiu" } }) },
    });
    await expect(loadRecordMoves(db, { planIds: ["p1"] })).rejects.toThrow("caiu");
  });
});

describe("rota de um indicador num mês", () => {
  const moves = [
    move({ recordId: A, from: NOV, to: DEZ }), // trazido para dezembro
    move({ recordId: B, from: DEZ, to: JAN }), // levado de dezembro
    move({ recordId: C, factorId: "f_outro", from: NOV, to: DEZ }),
  ];

  it("a janela do mês pula desmarcados, levados E trazidos; o trazido entra pelo id", () => {
    const D = "dddddddd-0000-4000-8000-000000000004";
    const route = factorRoute({
      inputs: inputs({ excluded: { f_v: [D] } }),
      moves,
      factorId: "f_v",
      ym: DEZ,
    });
    expect([...route.movedIn]).toEqual([[A, NOV]]);
    expect([...route.movedOut]).toEqual([[B, JAN]]);
    // O trazido sai da janela também: se a data dele for corrigida para dentro
    // do mês, ele contaria duas vezes.
    expect(new Set(routeSkipIds(route))).toEqual(new Set([A, B, D]));
    expect(routeIncludeIds(route)).toEqual([A]);
    expect(skipRecordFilters(route)).toHaveLength(3);
    expect(skipRecordFilters(route)).toContainEqual({ field: "id", op: "neq", value: B });
  });

  it("trazido e desmarcado não conta", () => {
    const route = factorRoute({
      inputs: inputs({ excluded: { f_v: [A] } }),
      moves,
      factorId: "f_v",
      ym: DEZ,
    });
    expect(routeIncludeIds(route)).toEqual([]);
    expect(routeSkipIds(route)).toContain(A);
  });

  it("quem conta em outro mês sai também de um TERCEIRO mês (data corrigida depois)", () => {
    const route = factorRoute({ inputs: null, moves, factorId: "f_v", ym: "2026-10" });
    expect(new Set(routeSkipIds(route))).toEqual(new Set([A, B]));
    expect(routeIncludeIds(route)).toEqual([]);
  });

  it("sem escolha nenhuma não há filtro (a consulta sai como sempre saiu)", () => {
    const route = factorRoute({ inputs: null, moves: [], factorId: "f_v", ym: DEZ });
    expect(skipRecordFilters(route)).toEqual([]);
    expect(routeIncludeIds(route)).toEqual([]);
  });

  it("desmarcado vale por indicador, somado ao legado '*'", () => {
    const antigos = inputs({ excluded: { f_v: [A], "*": [B] } });
    const de = (factorId: string) =>
      skipRecordFilters(factorRoute({ inputs: antigos, moves: [], factorId, ym: DEZ }));
    expect(de("f_v")).toEqual([
      { field: "id", op: "neq", value: A },
      { field: "id", op: "neq", value: B },
    ]);
    expect(de("f_outro")).toEqual([{ field: "id", op: "neq", value: B }]);
  });

  it("sameRoute compara o que CONTA, não de onde veio", () => {
    const de = (factorId: string, list: RecordMove[]) =>
      factorRoute({ inputs: null, moves: list, factorId, ym: DEZ });
    expect(sameRoute(de("f_v", moves), de("f_v", [...moves].reverse()))).toBe(true);
    expect(sameRoute(de("f_v", moves), de("f_outro", moves))).toBe(false);
    // Mesmos ids fora da janela, mas um deles entra: não é a mesma conta.
    expect(
      sameRoute(
        de("f_v", [move({ from: NOV, to: DEZ })]),
        de("f_v", [move({ from: DEZ, to: JAN })])
      )
    ).toBe(false);
  });

  it("trazidos são buscados pelo id, sem recorte de mês e com a mesma coluna de data", () => {
    expect(onlyRecordsFilter([A, B])).toEqual({ field: "id", op: "in", value: [A, B] });
    const period = {
      field: "closed_at",
      from: "2026-12-01",
      to: "2026-12-31",
      fieldBySource: { negocios: "closed_at", reunioes: "custom:data" },
    };
    expect(anyMonthPeriod(period)).toEqual({
      ...period,
      from: "1900-01-01",
      to: "2999-12-31",
    });
  });
});

describe("o que a tela mostra", () => {
  it("rowCounts: fora da conta = desmarcado ou levado para outro mês", () => {
    expect(rowCounts({ excluded: false, movedTo: null })).toBe(true);
    expect(rowCounts({ excluded: true, movedTo: null })).toBe(false);
    expect(rowCounts({ excluded: false, movedTo: JAN })).toBe(false);
  });

  it("ajustes do mês: desmarcados, levados e trazidos, sem repetir o registro", () => {
    const args = {
      inputs: inputs({ excluded: { f_v: [A], f_o: [A, B] } }),
      moves: [
        move({ recordId: C, factorId: "f_v", from: NOV, to: DEZ }),
        move({ recordId: C, factorId: "f_o", from: NOV, to: DEZ }),
      ],
      factorIds: ["f_v", "f_o"],
    };
    expect(adjustedRecordIds({ ...args, ym: DEZ })).toEqual(new Set([A, B, C]));
    // Na origem também conta como ajuste: foi de lá que ele saiu.
    expect(adjustedRecordIds({ ...args, inputs: null, ym: NOV })).toEqual(new Set([C]));
    expect(adjustedRecordIds({ ...args, inputs: null, ym: JAN }).size).toBe(0);
    // Indicador que saiu do plano não vira ajuste.
    expect(adjustedRecordIds({ ...args, factorIds: ["f_v"], ym: DEZ })).toEqual(
      new Set([A, C])
    );
  });

  it("movesByMember separa por pessoa", () => {
    const m = movesByMember([move(), move({ memberId: "bia", recordId: B })]);
    expect(m.get("ana")).toHaveLength(1);
    expect(m.get("bia")?.[0].recordId).toBe(B);
  });
});

describe("applyRouteChanges", () => {
  const run = (args: {
    ym: string;
    entries?: Record<string, CompEntryInputs>;
    changes: Pick<RouteChange, "recordId" | "to">[];
    scope?: string[];
  }) => {
    const out = applyRouteChanges({
      factorIds: ["f_v", "f_o"],
      commissions: [],
      ym: args.ym,
      entries: Object.entries(args.entries ?? {}).map(([ym, i]) => ({ ym, inputs: i })),
      changes: args.changes.map((c) => ({
        ...c,
        factorIds: args.scope ?? ["f_v"],
        commissionIds: [],
      })),
    });
    return { gravados: Object.fromEntries(out.inputsByMonth), affected: out.affected };
  };

  it("não contar: guarda no próprio mês e só ele muda", () => {
    const { gravados, affected } = run({
      ym: DEZ,
      entries: { [DEZ]: inputs({ note: "ok" }) },
      changes: [{ recordId: A, to: "none" }],
    });
    expect(gravados).toEqual({ [DEZ]: inputs({ note: "ok", excluded: { f_v: [A] } }) });
    expect(affected).toEqual([DEZ]);
  });

  it("voltar a contar: apaga a chave inteira quando era o último", () => {
    const { gravados, affected } = run({
      ym: DEZ,
      entries: { [DEZ]: inputs({ excluded: { f_v: [A] } }) },
      changes: [{ recordId: A, to: "here" }],
    });
    expect(gravados[DEZ]).toEqual(inputs());
    expect("excluded" in gravados[DEZ]).toBe(false);
    expect(affected).toEqual([DEZ]);
  });

  it("contar em outro mês: a escolha mora na origem e os DOIS meses mudam", () => {
    const { gravados, affected } = run({
      ym: NOV,
      entries: { [NOV]: inputs() },
      changes: [{ recordId: A, to: DEZ }],
    });
    expect(gravados).toEqual({ [NOV]: inputs({ moved: { f_v: { [A]: DEZ } } }) });
    expect(affected).toEqual([NOV, DEZ]);
  });

  it("mês sem lançamento ganha um com a escolha", () => {
    const { gravados } = run({ ym: NOV, changes: [{ recordId: A, to: DEZ }] });
    expect(gravados).toEqual({ [NOV]: inputs({ moved: { f_v: { [A]: DEZ } } }) });
  });

  it("trazido que muda de destino reescreve a escolha original, sem empilhar outra", () => {
    const { gravados, affected } = run({
      ym: DEZ,
      entries: {
        [NOV]: inputs({ moved: { f_v: { [A]: DEZ, [B]: DEZ } } }),
        [DEZ]: inputs(),
      },
      changes: [{ recordId: A, to: JAN }],
    });
    // O vizinho B segue como estava, e dezembro não ganha escolha própria.
    expect(gravados).toEqual({
      [NOV]: inputs({ moved: { f_v: { [A]: JAN, [B]: DEZ } } }),
    });
    // Novembro já não contava com ele: não precisa ser recalculado.
    expect(affected).toEqual([DEZ, JAN]);
  });

  it("devolver ao mês de origem desfaz a escolha", () => {
    const { gravados, affected } = run({
      ym: DEZ,
      entries: { [NOV]: inputs({ moved: { f_v: { [A]: DEZ } } }), [DEZ]: inputs() },
      changes: [{ recordId: A, to: NOV }],
    });
    expect(gravados).toEqual({ [NOV]: inputs() });
    expect(affected).toEqual([NOV, DEZ]);
  });

  it("trazido que não deve contar continua sendo de dezembro, só que fora da conta", () => {
    const entries = {
      [NOV]: inputs({ moved: { f_v: { [A]: DEZ } } }),
      [DEZ]: inputs(),
    };
    const { gravados, affected } = run({
      ym: DEZ,
      entries,
      changes: [{ recordId: A, to: "none" }],
    });
    // Sem isso ele voltaria a contar em novembro sozinho.
    expect(gravados).toEqual({ [DEZ]: inputs({ excluded: { f_v: [A] } }) });
    expect(affected).toEqual([DEZ]);
  });

  it("levado que passa a não contar em lugar nenhum: sai do destino também", () => {
    const { gravados, affected } = run({
      ym: NOV,
      entries: { [NOV]: inputs({ moved: { f_v: { [A]: DEZ } } }), [DEZ]: inputs() },
      changes: [{ recordId: A, to: "none" }],
    });
    expect(gravados).toEqual({ [NOV]: inputs({ excluded: { f_v: [A] } }) });
    expect(affected).toEqual([DEZ]);
  });

  it("levar para um mês em que ele estava desmarcado tira o desmarcado de lá", () => {
    const { gravados, affected } = run({
      ym: NOV,
      entries: { [NOV]: inputs(), [DEZ]: inputs({ excluded: { f_v: [A, B] } }) },
      changes: [{ recordId: A, to: DEZ }],
    });
    expect(gravados[DEZ]).toEqual(inputs({ excluded: { f_v: [B] } }));
    expect(gravados[NOV]).toEqual(inputs({ moved: { f_v: { [A]: DEZ } } }));
    expect(affected).toEqual([NOV, DEZ]);
  });

  it("escopo: só o indicador escolhido, ou todos", () => {
    const changes = [{ recordId: A, to: DEZ }];
    const so = run({ ym: NOV, changes });
    expect(so.gravados[NOV].moved).toEqual({ f_v: { [A]: DEZ } });
    const todos = run({ ym: NOV, changes, scope: ["f_v", "f_o"] });
    expect(todos.gravados[NOV].moved).toEqual({ f_v: { [A]: DEZ }, f_o: { [A]: DEZ } });
    expect(todos.affected).toEqual([NOV, DEZ]);
  });

  it("voltar a contar num indicador desfaz o legado '*' sem mexer nos outros", () => {
    const { gravados } = run({
      ym: DEZ,
      entries: { [DEZ]: inputs({ excluded: { "*": [A, B] } }) },
      changes: [{ recordId: A, to: "here" }],
    });
    expect(gravados[DEZ].excluded).toEqual({ f_v: [B], f_o: [A, B] });
  });

  it("escolha igual à que já valia não grava nem recalcula nada", () => {
    const entries = {
      [NOV]: inputs({ moved: { f_v: { [A]: DEZ } } }),
      [DEZ]: inputs({ excluded: { f_v: [B] } }),
    };
    const { gravados, affected } = run({
      ym: DEZ,
      entries,
      changes: [
        { recordId: A, to: "here" },
        { recordId: B, to: "none" },
      ],
    });
    expect(gravados).toEqual({});
    expect(affected).toEqual([]);
  });

  it("não altera os lançamentos recebidos (quem grava é o chamador)", () => {
    const original = inputs({ excluded: { f_v: [A] }, moved: { f_v: { [B]: DEZ } } });
    const copia = structuredClone(original);
    run({
      ym: NOV,
      entries: { [NOV]: original },
      changes: [
        { recordId: A, to: "here" },
        { recordId: B, to: JAN },
      ],
    });
    expect(original).toEqual(copia);
  });

  it("duas escolhas para o mesmo registro viram uma (a mais recente manda)", () => {
    const out = applyRouteChanges({
      factorIds: ["f_v"],
      commissions: [],
      ym: DEZ,
      entries: [
        {
          ym: NOV,
          inputs: inputs({ moved: { f_v: { [A]: DEZ } } }),
          updatedAt: "2026-12-02T00:00:00Z",
        },
        {
          ym: "2026-10",
          inputs: inputs({ moved: { f_v: { [A]: JAN } } }),
          updatedAt: "2026-12-01T00:00:00Z",
        },
      ],
      changes: [{ recordId: A, to: JAN, factorIds: ["f_v"], commissionIds: [] }],
    });
    const gravados = Object.fromEntries(out.inputsByMonth);
    expect(gravados["2026-10"]).toEqual(inputs());
    expect(gravados[NOV].moved).toEqual({ f_v: { [A]: JAN } });
    expect(out.affected).toEqual([DEZ, JAN]);
  });
});

// ============ Comissão com escolha própria ============

/** % sobre Vendas, com a faixa saindo do atingimento de Vendas. */
const SOBRE_VENDAS: CompCommissionBlock = {
  id: "c_v",
  triggerFactorId: "f_v",
  basisKind: "factor",
  basisFactorId: "f_v",
  tierBy: "attainment",
  kind: "pct",
  tiers: [{ fromPct: 0, ratePct: 10 }],
};
/** % sobre Outbound, com a faixa saindo do realizado de Outbound. */
const SOBRE_OUTBOUND: CompCommissionBlock = {
  ...SOBRE_VENDAS,
  id: "c_o",
  triggerFactorId: "f_o",
  basisFactorId: "f_o",
  tierBy: "realized",
};
/** Valor fixo pelo atingimento de Vendas: não conta registro nenhum. */
const FIXO: CompCommissionBlock = {
  id: "c_fixo",
  triggerFactorId: "f_v",
  basisKind: "base",
  tierBy: "attainment",
  kind: "flat",
  tiers: [{ fromPct: 100, amount: 500 }],
};

describe("rota de uma comissão", () => {
  const route = (moves: RecordMove[], ym: string, base = moves) => {
    const factor = factorRoute({
      inputs: null,
      moves: base,
      factorId: "f_v",
      ym,
    });
    return {
      factor,
      commission: commissionRoute({ moves, block: SOBRE_VENDAS, base: factor, ym }),
    };
  };
  const own = (to: string, over: Partial<RecordMove> = {}): RecordMove => ({
    planId: "p1",
    memberId: "ana",
    commissionId: "c_v",
    recordId: A,
    from: NOV,
    to,
    ...over,
  });

  it("sem escolha própria é a MESMA rota do indicador (nenhuma consulta a mais)", () => {
    const { factor, commission } = route([move(), own(JAN, { commissionId: "c_o" })], DEZ);
    expect(commission).toBe(factor);
    expect(sameRoute(factor, commission)).toBe(true);
  });

  it("paga em outro mês: sai da origem, entra no destino, e o indicador não se mexe", () => {
    const moves = [own(DEZ)];
    expect(routeSkipIds(route(moves, NOV).commission)).toEqual([A]);
    expect(routeIncludeIds(route(moves, DEZ).commission)).toEqual([A]);
    for (const ym of [NOV, DEZ]) {
      expect(routeSkipIds(route(moves, ym).factor)).toEqual([]);
      expect(routeIncludeIds(route(moves, ym).factor)).toEqual([]);
    }
  });

  it("'não conta' vale em todo mês, não só na origem", () => {
    // Se a data do registro for corrigida, ele não pode voltar a ser pago.
    for (const ym of [NOV, DEZ]) {
      const { commission } = route([own("none")], ym);
      expect(routeSkipIds(commission)).toEqual([A]);
      expect(routeIncludeIds(commission)).toEqual([]);
    }
  });

  it("fixada na origem: ignora o que o indicador fez com o registro", () => {
    const moves = [move({ from: NOV, to: DEZ }), own(NOV)];
    expect(routeSkipIds(route(moves, NOV).commission)).toEqual([]);
    expect(routeIncludeIds(route(moves, DEZ).commission)).toEqual([]);
    expect(routeSkipIds(route(moves, DEZ).commission)).toEqual([]);
  });

  it("os outros registros do indicador continuam valendo para ela", () => {
    const moves = [own("none"), move({ recordId: B, from: NOV, to: DEZ })];
    const { commission } = route(moves, DEZ);
    expect(routeIncludeIds(commission)).toEqual([B]);
    expect(new Set(routeSkipIds(commission))).toEqual(new Set([A, B]));
  });

  it("adicional: conta no destino, mas fora da conta padrão", () => {
    const extra = { reason: "Atraso" };
    const moves = [own(DEZ, { extra })];
    const { commission, factor } = route(moves, DEZ);
    expect(commission.extras).toEqual(new Map([[A, extra]]));
    expect(commission.movedIn.get(A)).toBe(NOV);
    // Pulado na janela (se a data for corrigida) e fora dos somados pelo id.
    expect(routeSkipIds(commission)).toEqual([A]);
    expect(routeIncludeIds(commission)).toEqual([]);
    expect(routeSkipIds(factor)).toEqual([]);
    // Na origem ele só deixou de contar.
    expect(route(moves, NOV).commission.extras).toBeUndefined();
    expect(routeSkipIds(route(moves, NOV).commission)).toEqual([A]);
  });

  it("adicional no próprio mês: sai da conta padrão sem ir a lugar nenhum", () => {
    const { commission } = route([own(NOV, { extra: {} })], NOV);
    expect(commission.extras?.has(A)).toBe(true);
    expect(commission.movedIn.has(A)).toBe(false);
    expect(routeSkipIds(commission)).toEqual([A]);
  });

  it("comissão que virou valor fixo volta a contar o registro como os outros", () => {
    const moves = [own(DEZ, { extra: {} })];
    const factor = factorRoute({ inputs: null, moves, factorId: "f_v", ym: DEZ });
    const fixa = { ...SOBRE_VENDAS, kind: "flat" as const };
    const commission = commissionRoute({ moves, block: fixa, base: factor, ym: DEZ });
    expect(commission.extras).toBeUndefined();
    expect(routeIncludeIds(commission)).toEqual([A]);
  });
});

describe("escolhas da comissão gravadas nos lançamentos", () => {
  it("vêm junto das do indicador, com o próprio mês valendo como escolha", () => {
    expect(
      recordMovesFromRows([
        carrier({
          inputs: {
            moved: { f_v: { [B]: DEZ } },
            commissionRoutes: { c_v: { [A]: "none", [B]: NOV, [C]: DEZ } },
            excluded: { f_v: [C], f_o: [A] },
          },
        }),
      ])
    ).toEqual([
      move({ recordId: B }),
      expect.objectContaining({ commissionId: "c_v", recordId: A, to: "none", notCounted: ["f_o"] }),
      { planId: "p1", memberId: "ana", commissionId: "c_v", recordId: B, from: NOV, to: NOV },
      // Visto do destino, é o que diz que o indicador não o conta nem na origem.
      expect.objectContaining({ commissionId: "c_v", recordId: C, to: DEZ, notCounted: ["f_v"] }),
    ]);
  });

  it("entram no número de ajustes do mês quando se pergunta por comissões", () => {
    const moves = recordMovesFromRows([
      carrier({ inputs: { commissionRoutes: { c_v: { [A]: DEZ, [B]: "none" } } } }),
    ]);
    const base = { inputs: null, moves, factorIds: ["f_v"] };
    expect(adjustedRecordIds({ ...base, ym: NOV }).size).toBe(0);
    expect(adjustedRecordIds({ ...base, ym: NOV, commissionIds: ["c_v"] }).size).toBe(2);
    expect(adjustedRecordIds({ ...base, ym: DEZ, commissionIds: ["c_v"] }).size).toBe(1);
    expect(adjustedRecordIds({ ...base, ym: NOV, commissionIds: ["c_o"] }).size).toBe(0);
  });

  it("onde o registro conta hoje, visto do destino", () => {
    const moves = recordMovesFromRows([
      carrier({
        inputs: {
          commissionRoutes: { c_v: { [A]: DEZ, [B]: DEZ } },
          excluded: { f_v: [B] },
        },
      }),
    ]);
    const factor = factorRoute({ inputs: null, moves, factorId: "f_v", ym: DEZ });
    const at = (recordId: string, commissionId?: string) =>
      routeTargetOf({
        route: commissionId
          ? commissionRoute({ moves, block: SOBRE_VENDAS, base: factor, ym: DEZ })
          : factor,
        recordId,
        factorId: "f_v",
        commissionId,
        origin: recordOrigins(moves).get(recordId) ?? null,
        moves,
      });
    expect([at(A), at(A, "c_v")]).toEqual([NOV, "here"]);
    // Desmarcado na origem: o indicador não conta em mês nenhum.
    expect([at(B), at(B, "c_v")]).toEqual(["none", "here"]);
  });
});

describe("applyRouteChanges — indicador e comissão, cada um no seu", () => {
  const run = (args: {
    ym: string;
    entries?: Record<string, CompEntryInputs>;
    to: RouteTarget;
    factorIds?: string[];
    commissionIds?: string[];
    commissions?: CompCommissionBlock[];
    extra?: RouteChange["extra"];
  }) => {
    const out = applyRouteChanges({
      factorIds: ["f_v", "f_o"],
      commissions: args.commissions ?? [SOBRE_VENDAS, SOBRE_OUTBOUND, FIXO],
      ym: args.ym,
      entries: Object.entries(args.entries ?? {}).map(([ym, i]) => ({ ym, inputs: i })),
      changes: [
        {
          recordId: A,
          to: args.to,
          factorIds: args.factorIds ?? [],
          commissionIds: args.commissionIds ?? [],
          ...(args.extra ? { extra: args.extra } : {}),
        },
      ],
    });
    return { gravados: Object.fromEntries(out.inputsByMonth), affected: out.affected };
  };

  describe("adicional", () => {
    const ADICIONAL = {
      [NOV]: inputs({
        commissionRoutes: { c_v: { [A]: DEZ } },
        commissionExtras: { c_v: { [A]: { reason: "Atraso", rate: 5 } } },
      }),
    };

    it("guarda destino, motivo e taxa na origem; o indicador não muda", () => {
      const { gravados, affected } = run({
        ym: NOV,
        to: DEZ,
        commissionIds: ["c_v"],
        extra: { reason: " Atraso ", rates: { c_v: 5, c_o: 9 } },
      });
      expect(gravados).toEqual(ADICIONAL);
      expect(affected).toEqual([NOV, DEZ]);
    });

    it("no próprio mês, o destino fica gravado mesmo igual ao do indicador", () => {
      const { gravados, affected } = run({
        ym: NOV,
        to: "here",
        commissionIds: ["c_v"],
        extra: {},
      });
      expect(gravados).toEqual({
        [NOV]: inputs({
          commissionRoutes: { c_v: { [A]: NOV } },
          commissionExtras: { c_v: { [A]: {} } },
        }),
      });
      expect(affected).toEqual([NOV]);
    });

    it("trocar só o motivo ou a taxa regrava a origem e recalcula o destino", () => {
      const { gravados, affected } = run({
        ym: DEZ,
        entries: { ...ADICIONAL, [DEZ]: inputs() },
        to: "here",
        commissionIds: ["c_v"],
        extra: { reason: "Outro", rates: { c_v: 5 } },
      });
      expect(gravados[NOV].commissionExtras).toEqual({
        c_v: { [A]: { reason: "Outro", rate: 5 } },
      });
      expect(Object.keys(gravados)).toEqual([NOV]);
      expect(affected).toEqual([DEZ]);
      const igual = run({
        ym: DEZ,
        entries: { ...ADICIONAL, [DEZ]: inputs() },
        to: "here",
        commissionIds: ["c_v"],
        extra: { reason: "Atraso", rates: { c_v: 5 } },
      });
      expect(igual).toEqual({ gravados: {}, affected: [] });
    });

    it("deixar de ser adicional: conta junto; devolvido à origem, some a escolha", () => {
      const entries = { ...ADICIONAL, [DEZ]: inputs() };
      const junto = run({ ym: DEZ, entries, to: "here", commissionIds: ["c_v"] });
      expect(junto.gravados[NOV]).toEqual(inputs({ commissionRoutes: { c_v: { [A]: DEZ } } }));
      expect(junto.affected).toEqual([DEZ]);
      const volta = run({ ym: DEZ, entries, to: NOV, commissionIds: ["c_v"] });
      expect(volta.gravados[NOV]).toEqual(inputs());
      expect(volta.affected).toEqual([NOV, DEZ]);
      const fora = run({ ym: DEZ, entries, to: "none", commissionIds: ["c_v"], extra: {} });
      expect(fora.gravados[NOV].commissionExtras).toBeUndefined();
    });

    it("mexer só no indicador não desfaz o adicional", () => {
      const { gravados } = run({
        ym: DEZ,
        entries: { ...ADICIONAL, [DEZ]: inputs() },
        to: "here",
        factorIds: ["f_v"],
      });
      expect(gravados[NOV]).toEqual(
        inputs({ ...ADICIONAL[NOV], moved: { f_v: { [A]: DEZ } } })
      );
    });

    it("comissão que não multiplica cada registro ignora o pedido de adicional", () => {
      const fixa: CompCommissionBlock = { ...FIXO, id: "c_f", tierBy: "realized" };
      const { gravados } = run({
        ym: NOV,
        to: DEZ,
        commissionIds: ["c_f"],
        commissions: [fixa],
        extra: { reason: "x" },
      });
      expect(gravados[NOV]).toEqual(inputs({ commissionRoutes: { c_f: { [A]: DEZ } } }));
    });
  });

  it("só a comissão: o indicador não ganha escolha nenhuma", () => {
    const { gravados, affected } = run({ ym: NOV, to: DEZ, commissionIds: ["c_v"] });
    expect(gravados).toEqual({
      [NOV]: inputs({ commissionRoutes: { c_v: { [A]: DEZ } } }),
    });
    expect(affected).toEqual([NOV, DEZ]);
  });

  it("não ser pago: guarda na origem e só ela muda", () => {
    const { gravados, affected } = run({ ym: NOV, to: "none", commissionIds: ["c_o"] });
    expect(gravados).toEqual({
      [NOV]: inputs({ commissionRoutes: { c_o: { [A]: "none" } } }),
    });
    expect(affected).toEqual([NOV]);
  });

  it("só o indicador: a comissão que o acompanhava fica FIXADA onde estava", () => {
    // Sem isso, tirar a venda da meta tiraria o pagamento junto, sem aviso.
    const { gravados, affected } = run({ ym: NOV, to: DEZ, factorIds: ["f_v"] });
    expect(gravados).toEqual({
      [NOV]: inputs({
        moved: { f_v: { [A]: DEZ } },
        commissionRoutes: { c_v: { [A]: NOV } },
      }),
    });
    expect(affected).toEqual([NOV, DEZ]);
  });

  it("os dois juntos: a comissão acompanha, sem escolha própria (como sempre foi)", () => {
    for (const to of [DEZ, "none"] as const) {
      const { gravados } = run({
        ym: NOV,
        to,
        factorIds: ["f_v", "f_o"],
        commissionIds: ["c_v", "c_o"],
      });
      expect(gravados[NOV].commissionRoutes).toBeUndefined();
    }
  });

  it("comissão marcada que passa a bater com o indicador volta a acompanhá-lo", () => {
    const { gravados, affected } = run({
      ym: NOV,
      entries: { [NOV]: inputs({ commissionRoutes: { c_v: { [A]: "none", [B]: DEZ } } }) },
      to: "here",
      commissionIds: ["c_v"],
    });
    expect(gravados).toEqual({
      [NOV]: inputs({ commissionRoutes: { c_v: { [B]: DEZ } } }),
    });
    expect(affected).toEqual([NOV]);
  });

  it("comissão com escolha própria não se mexe quando só o indicador muda", () => {
    const { gravados, affected } = run({
      ym: NOV,
      entries: { [NOV]: inputs({ commissionRoutes: { c_v: { [A]: JAN } } }) },
      to: "none",
      factorIds: ["f_v"],
    });
    expect(gravados[NOV]).toEqual(
      inputs({ excluded: { f_v: [A] }, commissionRoutes: { c_v: { [A]: JAN } } })
    );
    expect(affected).toEqual([NOV]);
  });

  it("mudar no destino reescreve a escolha da ORIGEM, sem empilhar outra", () => {
    const entries = {
      [NOV]: inputs({ commissionRoutes: { c_v: { [A]: DEZ } } }),
      [DEZ]: inputs(),
    };
    const jan = run({ ym: DEZ, entries, to: JAN, commissionIds: ["c_v"] });
    expect(jan.gravados).toEqual({
      [NOV]: inputs({ commissionRoutes: { c_v: { [A]: JAN } } }),
    });
    expect(jan.affected).toEqual([DEZ, JAN]);
    // Devolver à origem é voltar a acompanhar o indicador.
    const nov = run({ ym: DEZ, entries, to: NOV, commissionIds: ["c_v"] });
    expect(nov.gravados).toEqual({ [NOV]: inputs() });
    expect(nov.affected).toEqual([NOV, DEZ]);
  });

  it("trazido só pela comissão e depois também pelo indicador: a origem é a mesma", () => {
    // O indicador nunca tinha escolha para ele; gravar em dezembro diria que a
    // venda É de dezembro, e novembro continuaria contando com ela.
    const { gravados, affected } = run({
      ym: DEZ,
      entries: { [NOV]: inputs({ commissionRoutes: { c_v: { [A]: DEZ } } }), [DEZ]: inputs() },
      to: "here",
      factorIds: ["f_v"],
      commissionIds: ["c_v"],
    });
    expect(gravados).toEqual({ [NOV]: inputs({ moved: { f_v: { [A]: DEZ } } }) });
    expect(affected).toEqual([NOV, DEZ]);
  });

  it("exclusão antiga do indicador sem marcar a comissão: ela segue sem pagar", () => {
    const { gravados } = run({
      ym: NOV,
      entries: { [NOV]: inputs({ excluded: { f_o: [A] } }) },
      to: "here",
      factorIds: ["f_o"],
    });
    expect(gravados[NOV]).toEqual(inputs({ commissionRoutes: { c_o: { [A]: "none" } } }));
  });

  it("comissão que não conta registro (valor fixo pela meta) segue o indicador", () => {
    const { gravados } = run({
      ym: NOV,
      to: "none",
      factorIds: ["f_v"],
      commissionIds: ["c_fixo"],
      commissions: [FIXO],
    });
    expect(gravados[NOV]).toEqual(inputs({ excluded: { f_v: [A] } }));
  });

  it("faixa pelo realizado de OUTRO indicador: a escolha própria fica até os dois baterem", () => {
    const mista: CompCommissionBlock = { ...SOBRE_VENDAS, triggerFactorId: "f_o", tierBy: "realized" };
    const so = run({
      ym: NOV,
      to: "none",
      factorIds: ["f_v"],
      commissionIds: ["c_v"],
      commissions: [mista],
    });
    expect(so.gravados[NOV].commissionRoutes).toEqual({ c_v: { [A]: "none" } });
    const ambos = run({
      ym: NOV,
      to: "none",
      factorIds: ["f_v", "f_o"],
      commissionIds: ["c_v"],
      commissions: [mista],
    });
    expect(ambos.gravados[NOV].commissionRoutes).toBeUndefined();
  });
});
