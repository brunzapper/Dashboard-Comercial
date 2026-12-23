// Versão: 2.1 | Data: 22/12/2026
// v2.1: COMISSÃO com escolha própria — consulta à parte, só quando há escolha.
// Versão: 1.7 | Data: 22/12/2026 (v1.7: registros que contam em OUTRO mês — o
// levado sai da janela, o trazido entra uma vez pelo id com o mesmo recorte do
// indicador, o derivado segue a escolha dele e falha de leitura não calcula)
// Versão: 1.6 | Data: 01/08/2026 (v1.6: recorte do fator — factor.filters
// chega ao RPC em TODA consulta do fator, junto do filtro de membro clássico
// E do memberField, sem vazar p/ os demais fatores)
// Versão: 1.5 | Data: 01/08/2026 (v1.5: regressão do realizado zerado — fator
// money com perna escopada VAZIA soma as pernas preenchidas; a aux monetária
// sem linhas não pode virar operando null)
// Versão: 1.4 | Data: 31/07/2026 (v1.4: apuração sobre o mês anterior —
// @period/goals deslocam p/ M-1 com rollover de janeiro, entry segue no mês
// de pagamento e computed.ref carimba a janela apurada)
// Versão: 1.3 | Data: 31/07/2026 (v1.3: memberField — filtro `in` com o
// CONJUNTO DE NOMES do grupo canônico no lugar do responsible_id, membro sem
// nome isola como erro de célula; targetCurrency — alvo convertido pela taxa
// do trimestre chega ao total gravado; config LEGADO com `commission` objeto
// segue recomputando idêntico via normalização do parse)
// v1.2: membros por operação — 4º arg de memberResponsibles,
// operationMembersFromScopes canonicaliza e o recompute resolve a subárvore
// viva; asserções de QUERY porque loadOperationScopes degrada p/ vazio em erro.
// Testes do engine I/O da remuneração (fake-supabase fail-closed): uma
// consulta runCalculatedWidget por membro×fator com o filtro de responsável
// chegando EXPANDIDO ao RPC (canon no choke point); alvos lidos de `goals`
// em batch e dobrados apelido→canônico (canônico vence); update de entry
// existente NUNCA regrava inputs/base_amount; insert novo carimba org; falha
// de consulta de UM fator isola (errors[fid]) sem derrubar o resto.
import { describe, expect, it } from "vitest";

import type { Formula } from "@/lib/records/formulas";
import { fakeSupabase, type RecordedQuery } from "@/tests/helpers/fake-supabase";

import {
  memberFilterFor,
  memberResponsibles,
  memberScopeFor,
  operationMembersFromScopes,
  recomputePlanMonth,
} from "./engine";
import { parseCompPlanConfig, type CompFactor } from "./model";

const f = (...refs: string[]): Formula => ({
  tokens: refs.map((ref) => ({ kind: "field", ref })),
});

// Ids UUID-shaped (31/07/2026): o filtro `responsible_id` injetado pelo engine
// passa por resolveFkFilterNames no runCalculatedWidget — valor não-UUID agora
// é NOME. Em produção os ids são sempre UUID; "m1"/"m1a"/"m2" dos comentários
// referem-se a estas constantes.
const M1 = "11111111-1111-4111-8111-111111111111"; // m1 (canônico)
const M1A = "1a1a1a1a-1a1a-41a1-81a1-1a1a1a1a1a1a"; // m1a (apelido de m1)
const M2 = "22222222-2222-4222-8222-222222222222"; // m2

const CONFIG = {
  v: 1,
  factors: [
    {
      id: "f_v",
      label: "Vendas",
      weightPct: 60,
      metricKey: "comp_vendas",
      formula: f("agg:sum:value"),
      sources: [],
    },
    {
      id: "f_r",
      label: "Reuniões",
      weightPct: 40,
      metricKey: "comp_reunioes",
      money: false,
      formula: f("agg:count:*"),
      sources: [],
    },
  ],
};

const PLAN = {
  id: "plan-1",
  name: "Comercial",
  active: true,
  base_amount_default: 1000,
  config: CONFIG,
};

// Handler de responsibles que serve o loader do canon (select id, canonical_id)
// E a lista completa (select id, display_name, active — o engine filtra os
// ativos p/ membros e usa TODOS os nomes no nameById do memberField).
function responsiblesHandler(q: RecordedQuery) {
  const sel = q.steps.find((s) => s.method === "select");
  if (sel && String(sel.args[0]).includes("canonical_id")) {
    return {
      data: [
        { id: M1, canonical_id: null },
        { id: M1A, canonical_id: M1 },
        { id: M2, canonical_id: null },
      ],
    };
  }
  return {
    data: [
      { id: M1, display_name: "Um", active: true },
      // Apelido INATIVO de propósito: o nome dele ainda entra no conjunto do
      // memberField (nameById cobre o grupo canônico inteiro).
      { id: M1A, display_name: "Um (apelido)", active: false },
      { id: M2, display_name: "Dois", active: true },
    ],
  };
}

const GOALS_ROWS = [
  // Apelido preenche ausência (m1 não tem linha canônica de vendas)…
  { responsible_id: M1A, metric: "comp_vendas", target: 100 },
  // …mas a linha do CANÔNICO vence a do apelido (999 é ignorado).
  { responsible_id: M1A, metric: "comp_reunioes", target: 999 },
  { responsible_id: M1, metric: "comp_reunioes", target: 10 },
  { responsible_id: M2, metric: "comp_vendas", target: 100 },
];

function respFilterOf(args: Record<string, unknown>): unknown {
  const filters = (args.p_filters ?? []) as { field: string; value?: unknown }[];
  return filters.find((x) => x.field === "responsible_id")?.value;
}

describe("memberFilterFor", () => {
  const canon = {
    canonicalById: new Map([[M1A, M1]]),
    groupById: new Map([
      [M1, [M1, M1A]],
      [M1A, [M1, M1A]],
    ]),
  };
  const nameById = new Map([
    [M1, "Líder"],
    [M1A, "Líder (apelido)"],
    [M2, "Liderado"],
  ]);
  const fator = (over: Partial<CompFactor> = {}): CompFactor => ({
    id: "f1",
    label: "Vendas",
    weightPct: 100,
    metricKey: "comp_vendas",
    money: true,
    formula: { tokens: [{ kind: "field", ref: "agg:sum:value" }] },
    sources: [],
    ...over,
  });

  it("sem equipe: filtro byte-idêntico ao clássico (nenhum plano existente muda)", () => {
    // É a invariante que protege todo plano já configurado — o ramo sem
    // memberField tem de continuar devolvendo o MESMO `eq` de sempre.
    expect(memberFilterFor(fator(), M1, canon, nameById)).toEqual({
      field: "responsible_id",
      op: "eq",
      value: M1,
    });
    // Com memberField, só os nomes do próprio grupo canônico.
    expect(
      memberFilterFor(fator({ memberField: "custom:sdr" }), M1, canon, nameById)
    ).toEqual({
      field: "custom:sdr",
      op: "in",
      value: ["Líder", "Líder (apelido)"],
    });
  });

  it("com equipe e memberField: nomes do líder E dos liderados", () => {
    const f = fator({
      memberField: "custom:sdr",
      memberTeams: { [M1]: [M2] },
    });
    expect(memberFilterFor(f, M1, canon, nameById)).toEqual({
      field: "custom:sdr",
      op: "in",
      // O líder segue contando o próprio nome; a equipe entra ALÉM dele.
      value: ["Líder", "Líder (apelido)", "Liderado"],
    });
  });

  it("com equipe e sem memberField: responsible_id in, expandido pelo canon", () => {
    const f = fator({ memberTeams: { [M1]: [M2] } });
    expect(memberFilterFor(f, M1, canon, nameById)).toEqual({
      field: "responsible_id",
      op: "in",
      value: [M1, M1A, M2],
    });
  });

  it("equipe é do LÍDER: membro sem entrada segue só com o próprio", () => {
    const f = fator({
      memberField: "custom:sdr",
      memberTeams: { [M1]: [M2] },
    });
    expect(memberFilterFor(f, M2, canon, nameById)).toEqual({
      field: "custom:sdr",
      op: "in",
      value: ["Liderado"],
    });
  });

  it("apelido do líder resolve para a equipe do canônico", () => {
    const f = fator({
      memberField: "custom:sdr",
      memberTeams: { [M1]: [M2] },
    });
    // A chave do mapa é o id CANÔNICO; chamar com o apelido não pode perder a
    // equipe (o canonicalOf é a rede defensiva).
    expect(memberFilterFor(f, M1A, canon, nameById)).toEqual({
      field: "custom:sdr",
      op: "in",
      value: ["Líder", "Líder (apelido)", "Liderado"],
    });
  });

  it("ninguém com nome ⇒ erro, nunca consulta sem filtro", () => {
    const f = fator({ memberField: "custom:sdr", memberTeams: { [M1]: [M2] } });
    const res = memberFilterFor(f, M1, canon, new Map());
    expect(res).toHaveProperty("error");
  });
});

// v1.6 (28/09/2026): critério de crédito por membro — alternativas DISJUNTAS.
describe("memberScopeFor", () => {
  const canon = {
    canonicalById: new Map([[M1A, M1]]),
    groupById: new Map([
      [M1, [M1, M1A]],
      [M1A, [M1, M1A]],
    ]),
  };
  const nameById = new Map([
    [M1, "Líder"],
    [M1A, "Líder (apelido)"],
    [M2, "Liderado"],
  ]);
  const fator = (over: Partial<CompFactor> = {}): CompFactor => ({
    id: "f1",
    label: "Vendas",
    weightPct: 100,
    metricKey: "comp_vendas",
    money: true,
    formula: { tokens: [{ kind: "field", ref: "agg:sum:value" }] },
    sources: [],
    ...over,
  });

  it("sem critério configurado: uma alternativa com o filtro clássico", () => {
    expect(memberScopeFor(fator(), M1, canon, nameById)).toEqual({
      alternatives: [[{ field: "responsible_id", op: "eq", value: M1 }]],
    });
  });

  it("'all': sem filtro de membro — nem exige nome", () => {
    const f = fator({ memberField: "custom:sdr", memberCredit: { [M1]: "all" } });
    expect(memberScopeFor(f, M1, canon, new Map())).toEqual({ alternatives: [[]] });
  });

  it("'unassigned': Responsável vazio; campo custom cobre NULL e texto vazio", () => {
    expect(
      memberScopeFor(fator({ memberCredit: { [M1]: "unassigned" } }), M1, canon, nameById)
    ).toEqual({ alternatives: [[{ field: "responsible_id", op: "is_null" }]] });
    expect(
      memberScopeFor(
        fator({ memberField: "custom:sdr", memberCredit: { [M1]: "unassigned" } }),
        M1,
        canon,
        nameById
      )
    ).toEqual({
      alternatives: [
        [{ field: "custom:sdr", op: "is_null" }],
        [{ field: "custom:sdr", op: "eq", value: "" }],
      ],
    });
  });

  it("'own_and_unassigned': próprio + equipe ∪ vazio; apelido acha o critério", () => {
    const f = fator({
      memberTeams: { [M1]: [M2] },
      memberCredit: { [M1]: "own_and_unassigned" },
    });
    expect(memberScopeFor(f, M1A, canon, nameById)).toEqual({
      alternatives: [
        [{ field: "responsible_id", op: "in", value: [M1, M1A, M2] }],
        [{ field: "responsible_id", op: "is_null" }],
      ],
    });
  });

  it("critério é do membro: outro membro do mesmo fator segue no clássico", () => {
    const f = fator({ memberCredit: { [M1]: "all" } });
    expect(memberScopeFor(f, M2, canon, nameById)).toEqual({
      alternatives: [[{ field: "responsible_id", op: "eq", value: M2 }]],
    });
  });

  it("'own_and_unassigned' sem nome para o campo ⇒ erro (nunca consulta aberta)", () => {
    const f = fator({
      memberField: "custom:sdr",
      memberCredit: { [M1]: "own_and_unassigned" },
    });
    expect(memberScopeFor(f, M1, canon, new Map())).toHaveProperty("error");
  });
});

describe("memberResponsibles", () => {
  it("sem memberIds = ativos canônicos; com memberIds = interseção ordenada", () => {
    const config = parseCompPlanConfig(JSON.parse(JSON.stringify(CONFIG)))!;
    const canon = {
      canonicalById: new Map([[M1A, M1]]),
      groupById: new Map([[M1, [M1, M1A]]]),
    };
    const all = [
      { id: M1, display_name: "Um" },
      { id: M1A, display_name: "Apelido" },
      { id: M2, display_name: "Dois" },
    ];
    expect(memberResponsibles(all, canon, config).map((r) => r.id)).toEqual([
      M1,
      M2,
    ]);
    expect(
      memberResponsibles(all, canon, {
        ...config,
        memberIds: [M2, "sumido"],
      }).map((r) => r.id)
    ).toEqual([M2]);
  });

  it("4º arg soma membros de operação (dedup, manual primeiro); op-only vazio ⇒ []", () => {
    const config = parseCompPlanConfig(JSON.parse(JSON.stringify(CONFIG)))!;
    const canon = {
      canonicalById: new Map([[M1A, M1]]),
      groupById: new Map([[M1, [M1, M1A]]]),
    };
    const all = [
      { id: M1, display_name: "Um" },
      { id: M1A, display_name: "Apelido" },
      { id: M2, display_name: "Dois" },
    ];
    // Operação traz m1 além do manual m2 — manual primeiro, dedup.
    expect(
      memberResponsibles(
        all,
        canon,
        { ...config, memberIds: [M2], memberOperationIds: ["opA"] },
        [M1, M2]
      ).map((r) => r.id)
    ).toEqual([M2, M1]);
    // Só operações com resolução vazia ⇒ NENHUM membro (nunca "todos").
    expect(
      memberResponsibles(
        all,
        canon,
        { ...config, memberOperationIds: ["opA"] },
        []
      )
    ).toEqual([]);
    // Apelido que escapasse da canonicalização nunca vira linha.
    expect(
      memberResponsibles(
        all,
        canon,
        { ...config, memberOperationIds: ["opA"] },
        [M1A, M2]
      ).map((r) => r.id)
    ).toEqual([M2]);
  });
});

describe("operationMembersFromScopes", () => {
  it("canonicaliza apelidos e deduplica por operação", () => {
    const canon = {
      canonicalById: new Map([[M1A, M1]]),
      groupById: new Map([[M1, [M1, M1A]]]),
    };
    const scopes = new Map([
      [
        "opA",
        { responsibleIds: [M1A, M1, M2], profile: [], subtreeProfiles: [] },
      ],
      ["opB", { responsibleIds: [], profile: [], subtreeProfiles: [] }],
    ]);
    expect(operationMembersFromScopes(scopes, canon)).toEqual({
      opA: [M1, M2],
      opB: [],
    });
  });
});

describe("recomputePlanMonth", () => {
  it("config inválido falha fechado sem tocar o banco", async () => {
    const fake = fakeSupabase({});
    const out = await recomputePlanMonth(fake.db, fake.db, {
      plan: { ...PLAN, config: { v: 99 } },
      year: 2026,
      month: 7,
      orgId: "org-1",
    });
    expect(out.ok).toBe(false);
    expect(fake.queries).toHaveLength(0);
  });

  it("1 RPC por membro×fator, filtro de responsável expandido, alvos de goals dobrados, escritas corretas", async () => {
    const writes: { table: string; q: RecordedQuery }[] = [];
    const fake = fakeSupabase({
      rpc: {
        run_widget_query: (args) => {
          const metric = (args.p_metrics as { field: string }[])[0].field;
          const resp = JSON.stringify(respFilterOf(args) ?? "");
          const m1 = resp.includes(M1);
          if (metric === "value") {
            return { data: [{ metric_1: m1 ? 80 : 40 }], error: null };
          }
          return { data: [{ metric_1: m1 ? 10 : 5 }], error: null };
        },
      },
      tables: {
        responsibles: responsiblesHandler,
        field_definitions: [],
        field_correspondences: [],
        currency_rates: [],
        goals: GOALS_ROWS,
        comp_entries: (q) => {
          if (q.steps.some((s) => s.method === "update" || s.method === "insert")) {
            writes.push({ table: "comp_entries", q });
            return { data: null };
          }
          return {
            data: [
              {
                id: "e1",
                responsible_id: M1,
                base_amount: null,
                // Override de payout de Vendas sobrevive ao recompute.
                inputs: { overrides: { factors: { f_v: { payout: 111 } } } },
                computed: null,
                total: null,
                mirror_record_id: null,
                published_at: null,
              },
            ],
          };
        },
      },
    });

    const out = await recomputePlanMonth(fake.db, fake.db, {
      plan: PLAN,
      year: 2026,
      month: 7,
      orgId: "org-1",
    });
    expect(out).toEqual({ ok: true, members: 2, factors: 2, queryErrors: 0 });

    // 2 membros × 2 fatores = 4 consultas PRINCIPAIS (o operando monetário em
    // modo fixed dispara ainda a auxiliar de moeda — dims currency/@rate_date —
    // que ignoramos aqui); as de m1 chegam com o grupo canônico EXPANDIDO
    // (apelido m1a incluso) — canon no choke point.
    const mains = fake.rpcCalls.filter(
      (c) => ((c.args.p_dimensions as unknown[]) ?? []).length === 0
    );
    expect(mains).toHaveLength(4);
    const m1Calls = mains.filter((c) =>
      JSON.stringify(respFilterOf(c.args)).includes(M1A)
    );
    expect(m1Calls.length).toBe(2);

    // Batch de goals: métricas dos fatores + responsáveis expandidos.
    const goalsQuery = fake.queries.find((q) => q.table === "goals")!;
    const inMetric = goalsQuery.steps.find(
      (s) => s.method === "in" && s.args[0] === "metric"
    )!;
    expect(inMetric.args[1]).toEqual(["comp_vendas", "comp_reunioes"]);
    const inResp = goalsQuery.steps.find(
      (s) => s.method === "in" && s.args[0] === "responsible_id"
    )!;
    expect(new Set(inResp.args[1] as string[])).toEqual(
      new Set([M1, M1A, M2])
    );

    // m1 (entry existente): UPDATE só {computed, total} — inputs/base intactos.
    const update = writes.find((w) =>
      w.q.steps.some((s) => s.method === "update")
    )!;
    const updatePayload = update.q.steps.find((s) => s.method === "update")!
      .args[0] as Record<string, unknown>;
    expect(Object.keys(updatePayload).sort()).toEqual(["computed", "total"]);
    const computed = updatePayload.computed as {
      realized: Record<string, number | null>;
    };
    expect(computed.realized).toEqual({ f_v: 80, f_r: 10 });
    // Vendas: override 111 vence (não 1000×60%×80%=480); Reuniões: alvo 10 do
    // CANÔNICO (999 do apelido ignorado) ⇒ 10/10 = 100% ⇒ 400. Total 511.
    expect(updatePayload.total).toBe(511);

    // m2 (sem entry): INSERT com carimbo de org; sem alvo de Reuniões ⇒
    // payout 0; Vendas 40% ⇒ 240.
    const insert = writes.find((w) =>
      w.q.steps.some((s) => s.method === "insert")
    )!;
    const insertPayload = insert.q.steps.find((s) => s.method === "insert")!
      .args[0] as Record<string, unknown>;
    expect(insertPayload.organization_id).toBe("org-1");
    expect(insertPayload.responsible_id).toBe(M2);
    expect(insertPayload.plan_id).toBe("plan-1");
    expect(insertPayload.period_year).toBe(2026);
    expect(insertPayload.period_month).toBe(7);
    expect(insertPayload.total).toBe(240);
  });

  it("memberOperationIds: subárvore viva resolve membros (apelido → canônico) e o recompute os processa", async () => {
    const writes: Record<string, unknown>[] = [];
    const fake = fakeSupabase({
      rpc: {
        run_widget_query: (args) => {
          const metric = (args.p_metrics as { field: string }[])[0].field;
          const m1 = JSON.stringify(respFilterOf(args) ?? "").includes(M1);
          if (metric === "value")
            return { data: [{ metric_1: m1 ? 80 : 40 }], error: null };
          return { data: [{ metric_1: m1 ? 10 : 5 }], error: null };
        },
      },
      tables: {
        responsibles: responsiblesHandler,
        field_definitions: [],
        field_correspondences: [],
        currency_rates: [],
        goals: GOALS_ROWS,
        // Catálogo de operações: opA raiz com filha opB (subárvore conta).
        operations: [
          { id: "opA", parent_operation_id: null, filter: [], active: true },
          { id: "opB", parent_operation_id: "opA", filter: [], active: true },
        ],
        // Vínculos: apelido m1a na raiz; m2 na FILHA (entra pela subárvore).
        responsible_operations: [
          { responsible_id: M1A, operation_id: "opA" },
          { responsible_id: M2, operation_id: "opB" },
        ],
        comp_entries: (q) => {
          const ins = q.steps.find((s) => s.method === "insert");
          if (ins) {
            writes.push(ins.args[0] as Record<string, unknown>);
            return { data: null };
          }
          return { data: [] };
        },
      },
    });
    const out = await recomputePlanMonth(fake.db, fake.db, {
      plan: { ...PLAN, config: { ...CONFIG, memberOperationIds: ["opA"] } },
      year: 2026,
      month: 7,
      orgId: "org-1",
    });
    expect(out).toEqual({ ok: true, members: 2, factors: 2, queryErrors: 0 });
    // Guarda contra o degrade silencioso do loadOperationScopes (catch ⇒
    // vazio): as DUAS queries do resolver precisam ter acontecido.
    expect(fake.queries.some((q) => q.table === "operations")).toBe(true);
    expect(fake.queries.some((q) => q.table === "responsible_operations")).toBe(true);
    // Apelido m1a canonicalizado ⇒ entry no m1; m2 veio da sub-operação.
    expect(writes.map((w) => w.responsible_id).sort()).toEqual([M1, M2]);
  });

  it("memberField: filtro `in` com os NOMES do grupo canônico; sem responsible_id; membro sem nome isola", async () => {
    const writes: Record<string, unknown>[] = [];
    const seen: { metric: string; filters: { field: string; op: string; value?: unknown }[] }[] = [];
    const fake = fakeSupabase({
      rpc: {
        run_widget_query: (args) => {
          seen.push({
            metric: (args.p_metrics as { field: string }[])[0].field,
            filters: (args.p_filters ?? []) as {
              field: string;
              op: string;
              value?: unknown;
            }[],
          });
          return { data: [{ metric_1: 7 }], error: null };
        },
      },
      tables: {
        responsibles: (q: RecordedQuery) => {
          const sel = q.steps.find((s) => s.method === "select");
          if (sel && String(sel.args[0]).includes("canonical_id")) {
            return {
              data: [
                { id: M1, canonical_id: null },
                { id: M1A, canonical_id: M1 },
                { id: "m3", canonical_id: null },
              ],
            };
          }
          return {
            data: [
              { id: M1, display_name: "Um", active: true },
              { id: M1A, display_name: "Um (apelido)", active: false },
              // m3 SEM nome: fator com memberField vira erro de célula.
              { id: "m3", display_name: "  ", active: true },
            ],
          };
        },
        field_definitions: [],
        field_correspondences: [],
        currency_rates: [],
        goals: [],
        comp_entries: (q) => {
          const ins = q.steps.find((s) => s.method === "insert");
          if (ins) {
            writes.push(ins.args[0] as Record<string, unknown>);
            return { data: null };
          }
          return { data: [] };
        },
      },
    });
    const config = {
      ...CONFIG,
      factors: [
        CONFIG.factors[0], // f_v sem memberField (clássico responsible_id eq)
        { ...CONFIG.factors[1], memberField: "custom:sdr_reuniao" },
      ],
    };
    const out = await recomputePlanMonth(fake.db, fake.db, {
      plan: { ...PLAN, config },
      year: 2026,
      month: 7,
      orgId: "org-1",
    });
    // m3 sem nome: SÓ o fator com memberField falha (1 erro por membro sem nome).
    expect(out.ok).toBe(true);
    expect(out.queryErrors).toBe(1);
    // f_r de m1: filtro no CAMPO com os nomes canônico+apelido; NENHUM
    // responsible_id nessa consulta.
    const reunioes = seen.filter((c) => c.metric === "*");
    const m1Call = reunioes.find((c) =>
      JSON.stringify(c.filters).includes("sdr_reuniao")
    )!;
    const mf = m1Call.filters.find((x) => x.field === "custom:sdr_reuniao")!;
    expect(mf.op).toBe("in");
    expect(mf.value).toEqual(["Um", "Um (apelido)"]);
    expect(m1Call.filters.some((x) => x.field === "responsible_id")).toBe(false);
    // f_v segue com responsible_id (expandido pelo choke point).
    const vendas = seen.filter((c) => c.metric === "value");
    expect(
      vendas.every((c) => c.filters.some((x) => x.field === "responsible_id"))
    ).toBe(true);
    // O erro do m3 ficou registrado no computed.
    const m3 = writes.find((w) => w.responsible_id === "m3") as {
      computed: { realized: Record<string, number | null>; errors?: Record<string, string> };
    };
    expect(m3.computed.realized.f_r).toBeNull();
    expect(m3.computed.errors?.f_r).toContain("memberField");
    expect(m3.computed.realized.f_v).toBe(7);
  });

  it("factor.filters chega ao RPC em toda consulta do fator — com responsible_id e com memberField", async () => {
    const seen: {
      metric: string;
      filters: { field: string; op: string; value?: unknown }[];
    }[] = [];
    const fake = fakeSupabase({
      rpc: {
        run_widget_query: (args) => {
          seen.push({
            metric: (args.p_metrics as { field: string }[])[0].field,
            filters: (args.p_filters ?? []) as {
              field: string;
              op: string;
              value?: unknown;
            }[],
          });
          return { data: [{ metric_1: 7 }], error: null };
        },
      },
      tables: {
        responsibles: responsiblesHandler,
        field_definitions: [],
        field_correspondences: [],
        currency_rates: [],
        goals: [],
        comp_entries: () => ({ data: [] }),
      },
    });
    const config = {
      ...CONFIG,
      factors: [
        // f_v: recorte próprio + filtro clássico de responsável.
        {
          ...CONFIG.factors[0],
          filters: [{ field: "custom:fonte", op: "eq", value: "Inbound" }],
        },
        // f_r: recorte próprio + memberField (os dois na MESMA consulta).
        {
          ...CONFIG.factors[1],
          memberField: "custom:sdr_reuniao",
          filters: [{ field: "stage", op: "eq", value: "Lead Qualificado" }],
        },
      ],
    };
    const out = await recomputePlanMonth(fake.db, fake.db, {
      plan: { ...PLAN, config },
      year: 2026,
      month: 7,
      orgId: "org-1",
    });
    expect(out.ok).toBe(true);
    expect(out.queryErrors).toBe(0);
    const vendas = seen.filter((c) => c.metric === "value");
    expect(vendas.length).toBeGreaterThan(0);
    for (const c of vendas) {
      expect(c.filters).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            field: "custom:fonte",
            op: "eq",
            value: "Inbound",
          }),
          expect.objectContaining({ field: "responsible_id" }),
        ])
      );
      // O recorte do OUTRO fator nunca vaza p/ esta consulta.
      expect(c.filters.some((x) => x.field === "stage")).toBe(false);
    }
    const reunioes = seen.filter((c) => c.metric === "*");
    expect(reunioes.length).toBeGreaterThan(0);
    for (const c of reunioes) {
      expect(c.filters).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            field: "stage",
            op: "eq",
            value: "Lead Qualificado",
          }),
          expect.objectContaining({ field: "custom:sdr_reuniao", op: "in" }),
        ])
      );
      expect(c.filters.some((x) => x.field === "responsible_id")).toBe(false);
      expect(c.filters.some((x) => x.field === "custom:fonte")).toBe(false);
    }
  });

  it("registros desmarcados: `id neq` só no indicador dele; memberIds recalcula só aquele membro", async () => {
    const REC = "11111111-2222-4333-8444-555555555555";
    const seen: {
      metric: string;
      filters: { field: string; op: string; value?: unknown }[];
    }[] = [];
    const writes: RecordedQuery[] = [];
    const fake = fakeSupabase({
      rpc: {
        run_widget_query: (args) => {
          seen.push({
            metric: (args.p_metrics as { field: string }[])[0].field,
            filters: (args.p_filters ?? []) as {
              field: string;
              op: string;
              value?: unknown;
            }[],
          });
          return { data: [{ metric_1: 7 }], error: null };
        },
      },
      tables: {
        responsibles: responsiblesHandler,
        field_definitions: [],
        field_correspondences: [],
        currency_rates: [],
        goals: [],
        comp_entries: (q) => {
          if (q.steps.some((s) => s.method === "update" || s.method === "insert")) {
            writes.push(q);
            return { data: null };
          }
          return {
            data: [
              {
                id: "e1",
                responsible_id: M1,
                base_amount: null,
                inputs: { excluded: { f_v: [REC] } },
                computed: null,
                total: null,
                mirror_record_id: null,
                published_at: null,
              },
            ],
          };
        },
      },
    });
    const out = await recomputePlanMonth(fake.db, fake.db, {
      plan: PLAN,
      year: 2026,
      month: 7,
      orgId: "org-1",
      memberIds: [M1],
    });
    expect(out).toEqual({ ok: true, members: 1, factors: 2, queryErrors: 0 });
    // Só o membro pedido é consultado e gravado.
    expect(writes).toHaveLength(1);
    const vendas = seen.filter((c) => c.metric === "value");
    expect(vendas.length).toBeGreaterThan(0);
    for (const c of vendas)
      expect(c.filters).toEqual(
        expect.arrayContaining([{ field: "id", op: "neq", value: REC }])
      );
    const reunioes = seen.filter((c) => c.metric === "*");
    expect(reunioes.length).toBeGreaterThan(0);
    for (const c of reunioes)
      expect(c.filters.some((x) => x.field === "id")).toBe(false);
  });

  it("targetCurrency: alvo digitado em USD converte pela taxa do trimestre; sem taxa ⇒ atingimento null", async () => {
    const writes: Record<string, unknown>[] = [];
    const fake = fakeSupabase({
      rpc: {
        run_widget_query: () => ({ data: [{ metric_1: 100 }], error: null }),
      },
      tables: {
        responsibles: responsiblesHandler,
        field_definitions: [],
        field_correspondences: [],
        // Q3/2026 = 5 R$/US$ (o mês 7 cai no trimestre 3).
        currency_rates: [{ code: "USD", year: 2026, quarter: 3, rate: 5 }],
        // Alvo digitado em DÓLARES (10) — vale p/ os dois membros.
        goals: [
          { responsible_id: M1, metric: "comp_vendas", target: 10 },
          { responsible_id: M2, metric: "comp_vendas", target: 10 },
        ],
        comp_entries: (q) => {
          const ins = q.steps.find((s) => s.method === "insert");
          if (ins) {
            writes.push(ins.args[0] as Record<string, unknown>);
            return { data: null };
          }
          return { data: [] };
        },
      },
    });
    const config = {
      ...CONFIG,
      factors: [
        { ...CONFIG.factors[0], targetCurrency: "USD" },
        // 2º fator em EUR SEM taxa cadastrada: atingimento null ⇒ payout 0.
        { ...CONFIG.factors[1], targetCurrency: "EUR", defaultTarget: 4 },
      ],
    };
    const out = await recomputePlanMonth(fake.db, fake.db, {
      plan: { ...PLAN, config },
      year: 2026,
      month: 7,
      orgId: "org-1",
    });
    expect(out.ok).toBe(true);
    // Vendas: realizado 100 / (10 US$ × 5) = 200% ⇒ 1000×60%×200% = 1200.
    // Reuniões: EUR sem taxa ⇒ atingimento null ⇒ 0. Total 1200.
    const m1 = writes.find((w) => w.responsible_id === M1)!;
    expect(m1.total).toBe(1200);
  });

  it("comissão por faixas: total gravado reflete a tabela do MEMBRO (member.id chega ao computeEntry)", async () => {
    const writes: Record<string, unknown>[] = [];
    const fake = fakeSupabase({
      rpc: {
        run_widget_query: (args) => {
          const metric = (args.p_metrics as { field: string }[])[0].field;
          const m1 = JSON.stringify(respFilterOf(args) ?? "").includes(M1);
          if (metric === "value")
            return { data: [{ metric_1: m1 ? 80 : 40 }], error: null };
          return { data: [{ metric_1: m1 ? 10 : 5 }], error: null };
        },
      },
      tables: {
        responsibles: responsiblesHandler,
        field_definitions: [],
        field_correspondences: [],
        currency_rates: [],
        goals: GOALS_ROWS,
        comp_entries: (q) => {
          const ins = q.steps.find((s) => s.method === "insert");
          if (ins) {
            writes.push(ins.args[0] as Record<string, unknown>);
            return { data: null };
          }
          return { data: [] };
        },
      },
    });
    const out = await recomputePlanMonth(fake.db, fake.db, {
      plan: {
        ...PLAN,
        config: {
          ...CONFIG,
          commission: {
            triggerFactorId: "f_r",
            basisKind: "factor",
            basisFactorId: "f_v",
            tiers: [{ fromPct: 100, ratePct: 10 }],
            memberTiers: { [M1]: [{ fromPct: 0, ratePct: 50 }] },
          },
        },
      },
      year: 2026,
      month: 7,
      orgId: "org-1",
    });
    expect(out.ok).toBe(true);
    // m1: fatores 880 + comissão pela tabela do MEMBRO (50% de 80 = 40) — a do
    // plano (10% ⇒ 8) daria 888. m2: gatilho sem alvo ⇒ comissão 0 ⇒ 240.
    const m1 = writes.find((w) => w.responsible_id === M1)!;
    expect(m1.total).toBe(920);
    const m2 = writes.find((w) => w.responsible_id === M2)!;
    expect(m2.total).toBe(240);
  });

  it("falha de consulta de UM fator isola: realized null + errors[fid]", async () => {
    const fake = fakeSupabase({
      rpc: {
        run_widget_query: (args) => {
          const metric = (args.p_metrics as { field: string }[])[0].field;
          if (metric === "*") return { data: null, error: { message: "boom" } };
          return { data: [{ metric_1: 50 }], error: null };
        },
      },
      tables: {
        responsibles: responsiblesHandler,
        field_definitions: [],
        field_correspondences: [],
        currency_rates: [],
        goals: GOALS_ROWS,
        comp_entries: (q) => {
          if (q.steps.some((s) => s.method === "insert")) return { data: null };
          return { data: [] };
        },
      },
    });
    const out = await recomputePlanMonth(fake.db, fake.db, {
      plan: PLAN,
      year: 2026,
      month: 7,
      orgId: null,
    });
    expect(out.ok).toBe(true);
    expect(out.queryErrors).toBe(2); // Reuniões falhou p/ os 2 membros
    const insert = fake.queries.find((q) =>
      q.steps.some((s) => s.method === "insert")
    )!;
    const payload = insert.steps.find((s) => s.method === "insert")!
      .args[0] as {
      computed: { realized: Record<string, number | null>; errors?: Record<string, string> };
    };
    expect(payload.computed.realized.f_r).toBeNull();
    expect(payload.computed.realized.f_v).toBe(50);
    expect(payload.computed.errors?.f_r).toContain("boom");
  });

  it("fator money com perna escopada VAZIA: realized = soma das pernas preenchidas (nunca null)", async () => {
    // Regressão (01/08/2026, shape de produção): fórmula de operandos com
    // escopo de sub-base + modo moeda fixa BRL. A perna @vendas_site não tem
    // linhas p/ o membro (venda do site sem responsável AE) — a aux monetária
    // devolvia breakdown VAZIO ⇒ operando null ⇒ realized null ⇒ tudo zerado,
    // SEM erro registrado (não é falha de consulta).
    const writes: Record<string, unknown>[] = [];
    const fake = fakeSupabase({
      rpc: {
        run_widget_query: (args) => {
          const dims = (args.p_dimensions as unknown[]) ?? [];
          const site = JSON.stringify(args.p_filters ?? []).includes(
            "venda_site"
          );
          if (dims.length === 0) {
            // Principal: vendas_site sem linhas (sum SQL de 0 linhas = null).
            return { data: [{ metric_1: site ? null : 14510 }], error: null };
          }
          // Aux monetária: vendas_assinadas tudo BRL; vendas_site SEM linhas.
          if (site) return { data: [], error: null };
          return {
            data: [{ dim_1: "BRL", metric_1: 14510, metric_2: 2 }],
            error: null,
          };
        },
      },
      tables: {
        responsibles: responsiblesHandler,
        data_sources: [
          { key: "deals", record_type: "negocio", label: "Negócios", short_label: "Negócios", default_period_field: "closed_at", builtin: true, manual_entry: false, timezone: "Europe/Moscow", folder_id: null, sort_order: 0 },
          { key: "estudo", record_type: "venda_site", label: "Estudo", short_label: "Estudo", default_period_field: "source_created_at", builtin: true, manual_entry: false, timezone: null, folder_id: null, sort_order: 0 },
        ],
        sub_sources: [
          { key: "vendas_assinadas", parent_key: "deals", label: "Vendas Assinadas", short_label: "Vendas", default_period_field: "custom:data_assinatura", filter: [{ op: "eq", field: "stage", value: "Contrato assinado" }], sort_order: 0 },
          { key: "vendas_site", parent_key: "estudo", label: "Vendas do Site", short_label: "Site", default_period_field: "source_created_at", filter: [{ op: "gt", field: "mrr", value: 0 }], sort_order: 0 },
        ],
        field_definitions: [
          { field_key: "mrr_contrato", label: "MRR do contrato", data_type: "calculado", formula: { tokens: [] }, applies_to: ["negocio"], currency_code: null, currency_mode: "inherit", allow_negative: true, show_as_percent: false },
        ],
        field_correspondences: [],
        currency_rates: [],
        goals: [],
        comp_entries: (q) => {
          const ins = q.steps.find((s) => s.method === "insert");
          if (ins) {
            writes.push(ins.args[0] as Record<string, unknown>);
            return { data: null };
          }
          return { data: [] };
        },
      },
    });
    const out = await recomputePlanMonth(fake.db, fake.db, {
      plan: {
        ...PLAN,
        config: {
          v: 1,
          memberIds: [M2],
          factors: [
            {
              id: "valor",
              label: "Valor gerado",
              weightPct: 100,
              metricKey: "comp_valor",
              money: true,
              formula: {
                tokens: [
                  { kind: "field", ref: "agg:sum:custom:mrr_contrato@vendas_assinadas" },
                  { kind: "op", op: "+" },
                  { kind: "field", ref: "agg:sum:mrr@vendas_site" },
                ],
              },
              sources: [],
            },
          ],
        },
      },
      year: 2026,
      month: 7,
      orgId: "org-1",
    });
    expect(out).toEqual({ ok: true, members: 1, factors: 1, queryErrors: 0 });
    const entry = writes.find((w) => w.responsible_id === M2)!;
    const computed = entry.computed as {
      realized: Record<string, number | null>;
      errors?: Record<string, string>;
    };
    expect(computed.errors).toBeUndefined();
    expect(computed.realized.valor).toBe(14510);
  });

  // Fábrica do cenário de apuração M-1: um membro (m2), asserta @period das
  // consultas, mês da query de goals e entry/computed.ref gravados.
  async function runApuracao(year: number, month: number) {
    const writes: Record<string, unknown>[] = [];
    const fake = fakeSupabase({
      rpc: {
        run_widget_query: () => ({ data: [{ metric_1: 100 }], error: null }),
      },
      tables: {
        responsibles: responsiblesHandler,
        field_definitions: [],
        field_correspondences: [],
        currency_rates: [],
        goals: [{ responsible_id: M2, metric: "comp_vendas", target: 100 }],
        comp_entries: (q) => {
          const ins = q.steps.find((s) => s.method === "insert");
          if (ins) {
            writes.push(ins.args[0] as Record<string, unknown>);
            return { data: null };
          }
          return { data: [] };
        },
      },
    });
    const out = await recomputePlanMonth(fake.db, fake.db, {
      plan: {
        ...PLAN,
        config: { ...CONFIG, memberIds: [M2], apuracao: "mes_anterior" },
      },
      year,
      month,
      orgId: "org-1",
    });
    expect(out.ok).toBe(true);
    const goalsQuery = fake.queries.find((q) => q.table === "goals")!;
    const goalsEq = (field: string) =>
      goalsQuery.steps.find((s) => s.method === "eq" && s.args[0] === field)!
        .args[1];
    const mains = fake.rpcCalls.filter(
      (c) => ((c.args.p_dimensions as unknown[]) ?? []).length === 0
    );
    expect(mains.length).toBeGreaterThan(0);
    const periods = mains.map(
      (c) =>
        ((c.args.p_filters ?? []) as { field: string; value?: unknown }[]).find(
          (x) => x.field === "@period"
        )!.value as { from: string; to: string }
    );
    return { writes, goalsEq, periods };
  }

  it("apuracao mes_anterior: realizado/metas de M-1; entry no mês de pagamento com computed.ref apurado", async () => {
    const { writes, goalsEq, periods } = await runApuracao(2026, 7);
    // Metas do mês APURADO (Junho), não do lançamento.
    expect(goalsEq("period_year")).toBe(2026);
    expect(goalsEq("period_month")).toBe(6);
    // @period de TODAS as consultas principais cobre Junho inteiro.
    for (const p of periods) {
      expect(p.from.startsWith("2026-06-01")).toBe(true);
      expect(p.to.startsWith("2026-06-30")).toBe(true);
    }
    // Entry segue chaveada no mês de PAGAMENTO; ref carimba a janela apurada.
    const entry = writes.find((w) => w.responsible_id === M2)!;
    expect(entry.period_year).toBe(2026);
    expect(entry.period_month).toBe(7);
    expect((entry.computed as { ref?: unknown }).ref).toEqual({
      year: 2026,
      month: 6,
    });
    // Alvo de Junho encontrado ⇒ 100/100 = 100% ⇒ 1000×60% = 600 (f_r sem alvo).
    expect(entry.total).toBe(600);
  });

  it("apuracao mes_anterior: lançamento de janeiro apura dezembro do ano anterior", async () => {
    const { writes, goalsEq, periods } = await runApuracao(2026, 1);
    expect(goalsEq("period_year")).toBe(2025);
    expect(goalsEq("period_month")).toBe(12);
    for (const p of periods) {
      expect(p.from.startsWith("2025-12-01")).toBe(true);
      expect(p.to.startsWith("2025-12-31")).toBe(true);
    }
    const entry = writes.find((w) => w.responsible_id === M2)!;
    expect(entry.period_year).toBe(2026);
    expect(entry.period_month).toBe(1);
    expect((entry.computed as { ref?: unknown }).ref).toEqual({
      year: 2025,
      month: 12,
    });
  });
});

describe("recomputePlanMonth — indicador derivado", () => {
  it("não consulta o derivado; o total sai da conta sobre as origens", async () => {
    const writes: Record<string, unknown>[] = [];
    const fake = fakeSupabase({
      rpc: {
        run_widget_query: (args) => {
          const metric = (args.p_metrics as { field: string }[])[0].field;
          if (metric === "value") return { data: [{ metric_1: 80 }], error: null };
          return { data: [{ metric_1: 10 }], error: null };
        },
      },
      tables: {
        responsibles: responsiblesHandler,
        field_definitions: [],
        field_correspondences: [],
        currency_rates: [],
        goals: [],
        comp_entries: (q) => {
          const ins = q.steps.find((s) => s.method === "insert");
          if (ins) writes.push(ins.args[0] as Record<string, unknown>);
          return { data: ins ? null : [] };
        },
      },
    });
    const config = {
      ...CONFIG,
      factors: [
        ...CONFIG.factors,
        {
          id: "f_d",
          label: "Vendas − Reuniões",
          weightPct: 0,
          metricKey: "comp_d",
          money: true,
          realizedFrom: "indicators",
          formula: {
            tokens: [
              { kind: "field", ref: "comp:f:f_v:realizado" },
              { kind: "op", op: "-" },
              { kind: "field", ref: "comp:f:f_r:realizado" },
            ],
          },
          sources: [],
        },
      ],
    };
    const out = await recomputePlanMonth(fake.db, fake.db, {
      plan: { ...PLAN, config },
      year: 2026,
      month: 7,
      orgId: "org-1",
    });
    expect(out.ok).toBe(true);
    const mains = fake.rpcCalls.filter(
      (c) => ((c.args.p_dimensions as unknown[]) ?? []).length === 0
    );
    // 2 membros × 2 fatores DE REGISTROS — o derivado não consulta (sem
    // desmarcados, as origens como o derivado as vê reaproveitam o resultado).
    expect(mains).toHaveLength(4);
    const computed = writes[0].computed as { realized: Record<string, number> };
    expect(computed.realized).toEqual({
      f_v: 80,
      f_r: 10,
      "f_d@f_v": 80,
      "f_d@f_r": 10,
    });
  });
});

describe("recomputePlanMonth — derivado com desmarcado na ORIGEM", () => {
  it("a origem desmarcada é lida de novo SEM o desmarcado dela para o derivado", async () => {
    const REC = "11111111-2222-4333-8444-555555555555";
    const writes: Record<string, unknown>[] = [];
    const fake = fakeSupabase({
      rpc: {
        run_widget_query: (args) => {
          const metric = (args.p_metrics as { field: string }[])[0].field;
          const excl = JSON.stringify(args.p_filters ?? []).includes(REC);
          if (metric === "value") return { data: [{ metric_1: 80 }], error: null };
          // Reuniões: 10 no recorte; 7 sem o registro desmarcado.
          return { data: [{ metric_1: excl ? 7 : 10 }], error: null };
        },
      },
      tables: {
        responsibles: responsiblesHandler,
        field_definitions: [],
        field_correspondences: [],
        currency_rates: [],
        goals: [],
        comp_entries: (q) => {
          const upd = q.steps.find((s) => s.method === "update" || s.method === "insert");
          if (upd) {
            writes.push(upd.args[0] as Record<string, unknown>);
            return { data: null };
          }
          return {
            data: [
              {
                id: "e1",
                responsible_id: M1,
                base_amount: null,
                inputs: { excluded: { f_r: [REC] } },
                computed: null,
                total: null,
                mirror_record_id: null,
                published_at: null,
              },
            ],
          };
        },
      },
    });
    const config = {
      ...CONFIG,
      factors: [
        ...CONFIG.factors,
        {
          id: "f_d",
          label: "Vendas − Reuniões",
          weightPct: 0,
          metricKey: "comp_d",
          money: true,
          realizedFrom: "indicators",
          formula: {
            tokens: [
              { kind: "field", ref: "comp:f:f_v:realizado" },
              { kind: "op", op: "-" },
              { kind: "field", ref: "comp:f:f_r:realizado" },
            ],
          },
          sources: [],
        },
      ],
    };
    const out = await recomputePlanMonth(fake.db, fake.db, {
      plan: { ...PLAN, config },
      year: 2026,
      month: 7,
      orgId: "org-1",
      memberIds: [M1],
    });
    expect(out.ok).toBe(true);
    const computed = writes[0].computed as { realized: Record<string, number> };
    // A origem paga SEM o desmarcado; o derivado a lê COM ele (o registro não
    // migra de um indicador para o outro).
    expect(computed.realized.f_r).toBe(7);
    expect(computed.realized["f_d@f_r"]).toBe(10);
    expect(computed.realized["f_d@f_v"]).toBe(80);
  });
});

describe("recomputePlanMonth — registros que contam em outro mês", () => {
  const LEVADO = "aaaaaaaa-0000-4000-8000-000000000001"; // julho → agosto
  const TRAZIDO = "bbbbbbbb-0000-4000-8000-000000000002"; // junho → julho
  type F = { field: string; op: string; value?: unknown };
  const filtersOf = (args: Record<string, unknown>) => (args.p_filters ?? []) as F[];
  const isLeg = (args: Record<string, unknown>) =>
    filtersOf(args).some((x) => x.field === "id" && x.op === "in");
  const entryRow = (month: number, inputs: unknown) => ({
    id: `e-${month}`,
    plan_id: PLAN.id,
    responsible_id: M1,
    period_year: 2026,
    period_month: month,
    base_amount: null,
    inputs,
    computed: null,
    total: null,
    mirror_record_id: null,
    published_at: null,
    updated_at: `2026-0${month}-28T00:00:00Z`,
  });
  const JUNHO = entryRow(6, { moved: { f_v: { [TRAZIDO]: "2026-07" } } });
  const JULHO = entryRow(7, { moved: { f_v: { [LEVADO]: "2026-08" } } });

  /** Banco de mentira que distingue a leitura do MÊS da leitura das escolhas. */
  function setup(opts: {
    entries: ReturnType<typeof entryRow>[];
    movesError?: boolean;
    /** A busca dos registros trazidos falha. */
    failLegs?: boolean;
    config?: unknown;
    /** Registros que a busca de nomes encontra. */
    titles?: { id: string; title: string }[];
  }) {
    const writes: Record<string, unknown>[] = [];
    const fake = fakeSupabase({
      rpc: {
        run_widget_query: (args) =>
          opts.failLegs && isLeg(args)
            ? { data: null, error: { message: "tempo esgotado" } }
            : { data: [{ metric_1: isLeg(args) ? 5 : 80 }], error: null },
      },
      tables: {
        records: opts.titles ?? [],
        responsibles: responsiblesHandler,
        field_definitions: [],
        field_correspondences: [],
        currency_rates: [],
        goals: [],
        comp_entries: (q) => {
          const write = q.steps.find((s) => s.method === "update" || s.method === "insert");
          if (write) {
            writes.push(write.args[0] as Record<string, unknown>);
            return { data: null };
          }
          const month = q.steps.find(
            (s) => s.method === "eq" && s.args[0] === "period_month"
          )?.args[1];
          if (month != null)
            return { data: opts.entries.filter((e) => e.period_month === month) };
          if (opts.movesError) return { data: null, error: { message: "caiu" } };
          return {
            data: opts.entries.filter(
              (e) =>
                "moved" in (e.inputs as object) ||
                "commissionRoutes" in (e.inputs as object)
            ),
          };
        },
      },
    });
    const run = (month: number) =>
      recomputePlanMonth(fake.db, fake.db, {
        plan: { ...PLAN, config: opts.config ?? CONFIG },
        year: 2026,
        month,
        orgId: "org-1",
        memberIds: [M1],
      });
    const calls = (metric: string) =>
      fake.rpcCalls
        .filter((c) => (c.args.p_metrics as { field: string }[])[0].field === metric)
        .map((c) => c.args);
    return { run, writes, calls, queries: fake.queries };
  }
  const realizedOf = (writes: Record<string, unknown>[]) =>
    (writes[0].computed as { realized: Record<string, number> }).realized;
  const periodFrom = (args: Record<string, unknown>) =>
    JSON.stringify(filtersOf(args)).match(/(\d{4}-\d{2}-\d{2})/)?.[1];

  it("a janela do mês pula o levado e o trazido; o trazido entra uma vez, pelo id", async () => {
    const { run, writes, calls } = setup({ entries: [JUNHO, JULHO] });
    expect((await run(7)).ok).toBe(true);
    // 80 da janela + 5 do trazido.
    expect(realizedOf(writes).f_v).toBe(85);

    const janela = calls("value").filter((a) => !isLeg(a));
    expect(janela.length).toBeGreaterThan(0);
    for (const a of janela) {
      for (const id of [LEVADO, TRAZIDO])
        expect(filtersOf(a)).toContainEqual({ field: "id", op: "neq", value: id });
      expect(periodFrom(a)).toBe("2026-07-01");
    }
    const parcela = calls("value").filter(isLeg);
    expect(parcela.length).toBeGreaterThan(0);
    for (const a of parcela) {
      expect(filtersOf(a)).toContainEqual({ field: "id", op: "in", value: [TRAZIDO] });
      // Mesma pessoa, sem recorte de mês — e sem o `neq` que o tiraria.
      expect(respFilterOf(a)).toEqual([M1, M1A]);
      expect(filtersOf(a).some((x) => x.field === "id" && x.op === "neq")).toBe(false);
      expect(periodFrom(a)).toBe("1900-01-01");
    }
    // A escolha foi feita em Vendas: Reuniões segue como sempre.
    expect(realizedOf(writes).f_r).toBe(80);
    for (const a of calls("*")) expect(filtersOf(a).some((x) => x.field === "id")).toBe(false);
  });

  it("visto do destino e visto da origem: conta num mês só", async () => {
    const agosto = setup({ entries: [JULHO] });
    await agosto.run(8);
    expect(realizedOf(agosto.writes).f_v).toBe(85);
    const julho = setup({ entries: [JULHO] });
    await julho.run(7);
    expect(realizedOf(julho.writes).f_v).toBe(80);
    expect(julho.calls("value").some(isLeg)).toBe(false);
  });

  it("trazido e desmarcado não conta", async () => {
    const { run, writes, calls } = setup({
      entries: [JUNHO, entryRow(7, { excluded: { f_v: [TRAZIDO] } })],
    });
    await run(7);
    expect(calls("value").some(isLeg)).toBe(false);
    expect(realizedOf(writes).f_v).toBe(80);
  });

  it("as condições do indicador valem para o trazido, em cada alternativa de crédito", async () => {
    const config = {
      ...CONFIG,
      factors: [
        {
          ...CONFIG.factors[0],
          filters: [{ field: "stage", op: "eq", value: "Ganho" }],
          memberCredit: { [M1]: "own_and_unassigned" },
        },
        CONFIG.factors[1],
      ],
    };
    const { run, writes, calls } = setup({ entries: [JUNHO], config });
    await run(7);
    const parcela = calls("value").filter(isLeg);
    for (const a of parcela)
      expect(filtersOf(a)).toContainEqual({ field: "stage", op: "eq", value: "Ganho" });
    // Próprios + sem responsável: duas janelas e duas parcelas, sem repetição.
    expect(new Set(parcela.map((a) => JSON.stringify(filtersOf(a)))).size).toBe(2);
    expect(realizedOf(writes).f_v).toBe(80 * 2 + 5 * 2);
  });

  it("derivado: segue a escolha DELE, não a da origem", async () => {
    const derivado = {
      id: "f_d",
      label: "Vendas − Reuniões",
      weightPct: 0,
      metricKey: "comp_d",
      money: true,
      realizedFrom: "indicators",
      formula: {
        tokens: [
          { kind: "field", ref: "comp:f:f_v:realizado" },
          { kind: "op", op: "-" },
          { kind: "field", ref: "comp:f:f_r:realizado" },
        ],
      },
      sources: [],
    };
    const config = { ...CONFIG, factors: [...CONFIG.factors, derivado] };
    // Trazido só em Vendas: o derivado relê a origem sem ele.
    const so = setup({ entries: [JUNHO], config });
    await so.run(7);
    expect(realizedOf(so.writes)).toMatchObject({ f_v: 85, "f_d@f_v": 80, "f_d@f_r": 80 });
    // Trazido em todos os indicadores: conta nos dois lados da conta.
    const todos = Object.fromEntries(
      ["f_v", "f_r", "f_d"].map((id) => [id, { [TRAZIDO]: "2026-07" }])
    );
    const tudo = setup({ entries: [entryRow(6, { moved: todos })], config });
    await tudo.run(7);
    expect(realizedOf(tudo.writes)).toMatchObject({
      f_v: 85,
      f_r: 85,
      "f_d@f_v": 85,
      "f_d@f_r": 85,
    });
  });

  describe("só na comissão", () => {
    const comissao = (over: Record<string, unknown> = {}) => ({
      ...CONFIG,
      commissions: [
        {
          id: "c_v",
          label: "% sobre Vendas",
          triggerFactorId: "f_v",
          basisKind: "factor",
          basisFactorId: "f_v",
          tierBy: "realized",
          kind: "pct",
          tiers: [{ fromPct: 0, ratePct: 10 }],
          ...over,
        },
      ],
    });
    const SO_COMISSAO = entryRow(6, {
      commissionRoutes: { c_v: { [TRAZIDO]: "2026-07" } },
    });

    it("no destino, a comissão conta a venda e o indicador segue igual", async () => {
      const { run, writes, calls } = setup({ entries: [SO_COMISSAO], config: comissao() });
      const out = await run(7);
      expect(out).toMatchObject({ ok: true, queryErrors: 0 });
      expect(realizedOf(writes)).toMatchObject({ f_v: 80, "com:c_v:f_v@f_v": 85 });
      expect(realizedOf(writes)).not.toHaveProperty("com:c_v:f_r@f_r");
      // A venda entra pelo id, com o recorte da pessoa — como no indicador.
      for (const a of calls("value").filter(isLeg)) expect(respFilterOf(a)).toEqual([M1, M1A]);
    });

    it("na origem, só a comissão deixa de contar", async () => {
      const { run, writes, calls } = setup({ entries: [SO_COMISSAO], config: comissao() });
      await run(6);
      expect(realizedOf(writes)).toHaveProperty("com:c_v:f_v@f_v");
      const comPulo = calls("value").filter((a) =>
        filtersOf(a).some((x) => x.field === "id" && x.op === "neq" && x.value === TRAZIDO)
      );
      const semPulo = calls("value").filter(
        (a) => !filtersOf(a).some((x) => x.field === "id")
      );
      expect(comPulo.length).toBeGreaterThan(0);
      expect(semPulo.length).toBeGreaterThan(0);
    });

    it("sem escolha própria não há consulta nem chave a mais", async () => {
      const com = setup({ entries: [JUNHO], config: comissao() });
      await com.run(7);
      const sem = setup({ entries: [JUNHO] });
      await sem.run(7);
      expect(com.calls("value")).toHaveLength(sem.calls("value").length);
      expect(Object.keys(realizedOf(com.writes)).some((k) => k.startsWith("com:"))).toBe(false);
    });

    it("sobre um derivado: relê cada origem com a escolha da comissão", async () => {
      const derivado = {
        id: "f_d",
        label: "Vendas − Reuniões",
        weightPct: 0,
        metricKey: "comp_d",
        money: true,
        realizedFrom: "indicators",
        formula: {
          tokens: [
            { kind: "field", ref: "comp:f:f_v:realizado" },
            { kind: "op", op: "-" },
            { kind: "field", ref: "comp:f:f_r:realizado" },
          ],
        },
        sources: [],
      };
      const config = {
        ...comissao({ basisFactorId: "f_d", tierBy: "attainment" }),
        factors: [...CONFIG.factors, derivado],
      };
      const { run, writes } = setup({ entries: [SO_COMISSAO], config });
      await run(7);
      expect(realizedOf(writes)).toMatchObject({
        f_v: 80,
        "f_d@f_v": 80,
        "com:c_v:f_d@f_v": 85,
        "com:c_v:f_d@f_r": 85,
      });
    });

    it("falha ao ler os registros da comissão: avisa nela e não derruba o indicador", async () => {
      const { run, writes } = setup({
        entries: [SO_COMISSAO],
        config: comissao(),
        failLegs: true,
      });
      const out = await run(7);
      expect(out).toMatchObject({ ok: true, queryErrors: 1 });
      expect(realizedOf(writes)).toMatchObject({ f_v: 80, "com:c_v:f_v@f_v": null });
      const errors = (writes[0].computed as { errors: Record<string, string> }).errors;
      expect(Object.keys(errors)).toEqual(["com:c_v"]);
      expect(errors["com:c_v"]).toContain("% sobre Vendas");
    });

    describe("adicional", () => {
      const extrasOf = (writes: Record<string, unknown>[]) =>
        (writes[0].computed as { extras?: Record<string, unknown>[] }).extras;
      const adicional = (from: number, extra: object, to = "2026-07") =>
        entryRow(from, {
          commissionRoutes: { c_v: { [TRAZIDO]: to } },
          commissionExtras: { c_v: { [TRAZIDO]: extra } },
        });
      const titles = [{ id: TRAZIDO, title: "Hotel Serra Azul" }];

      it("é medido sozinho e fica fora da quantidade padrão da comissão", async () => {
        const { run, writes, calls } = setup({
          entries: [adicional(6, { reason: "Atraso", rate: 20 })],
          config: comissao(),
          titles,
        });
        expect(await run(7)).toMatchObject({ ok: true, queryErrors: 0 });
        // A conta padrão é a da janela (80), sem os 5 do registro.
        expect(realizedOf(writes)).toMatchObject({ f_v: 80, "com:c_v:f_v@f_v": 80 });
        expect(extrasOf(writes)).toEqual([
          {
            blockId: "c_v",
            recordId: TRAZIDO,
            title: "Hotel Serra Azul",
            from: "2026-06",
            amount: 5,
            reason: "Atraso",
            rate: 20,
          },
        ]);
        // Mesma pessoa e mesmas condições, sem recorte de mês.
        for (const a of calls("value").filter(isLeg)) {
          expect(respFilterOf(a)).toEqual([M1, M1A]);
          expect(periodFrom(a)).toBe("1900-01-01");
        }
        // 80 × 10% + 5 × 20%.
        expect(writes[0].total).toBe(9);
      });

      it("na origem ele só deixa de contar; a linha é do mês em que é pago", async () => {
        const { run, writes } = setup({
          entries: [adicional(6, {})],
          config: comissao(),
          titles,
        });
        await run(6);
        expect(extrasOf(writes)).toBeUndefined();
      });

      it("do próprio mês: medido na janela do mês, para não ser pago duas vezes", async () => {
        const { run, writes, calls } = setup({
          entries: [adicional(7, {})],
          config: comissao(),
          titles,
        });
        await run(7);
        expect(extrasOf(writes)?.[0]).toMatchObject({ amount: 5 });
        expect(extrasOf(writes)?.[0]).not.toHaveProperty("from");
        for (const a of calls("value").filter(isLeg)) expect(periodFrom(a)).toBe("2026-07-01");
      });

      it("excluído ou na lixeira: sem nome e sem valor inventado", async () => {
        const { run, writes, queries } = setup({
          entries: [adicional(6, {})],
          config: comissao(),
        });
        await run(7);
        expect(extrasOf(writes)?.[0].title).toBe("Registro não encontrado");
        const nomes = queries.find((q) => q.table === "records");
        expect(nomes?.steps).toContainEqual(
          expect.objectContaining({ method: "is", args: ["deleted_at", null] })
        );
      });

      it("falha ao medir: avisa na comissão e o valor fica zerado", async () => {
        const { run, writes } = setup({
          entries: [adicional(6, {})],
          config: comissao(),
          titles,
          failLegs: true,
        });
        expect(await run(7)).toMatchObject({ ok: true, queryErrors: 1 });
        expect(extrasOf(writes)?.[0].amount).toBeNull();
        expect(writes[0].total).toBe(8);
        const errors = (writes[0].computed as { errors: Record<string, string> }).errors;
        expect(errors["com:c_v"]).toContain("% sobre Vendas");
      });

      it("sem adicional não há consulta de nome nem chave a mais", async () => {
        const { run, writes, queries } = setup({ entries: [SO_COMISSAO], config: comissao() });
        await run(7);
        expect(writes[0].computed).not.toHaveProperty("extras");
        expect(queries.some((q) => q.table === "records")).toBe(false);
      });
    });
  });

  it("sem conseguir ler as escolhas, não calcula nem grava", async () => {
    const { run, writes, calls } = setup({ entries: [JULHO], movesError: true });
    const out = await run(7);
    expect(out.ok).toBe(false);
    expect(out.message).toContain("contam em outro mês");
    expect(writes).toHaveLength(0);
    expect(calls("value")).toHaveLength(0);
  });
});
