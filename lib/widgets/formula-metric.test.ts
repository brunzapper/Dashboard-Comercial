// Versão: 1.4 | Data: 22/12/2026 (v1.4: extraLegs — parcelas com filtros e
// período próprios somadas à basis)
// Versão: 1.3 | Data: 03/10/2026 (v1.3: dublês de `goals` no formato da
// leitura memoizada de lib/metas/resolve.ts v1.2 — lista por ano×métrica)
// Versão: 1.2 | Data: 28/09/2026 (v1.2: filterAlternatives — basis dobrada
// por alternativa disjunta; divisão sai Σ/Σ; perna nula anula a chave)
// Versão: 1.1 | Data: 01/08/2026 (v1.1: perna escopada VAZIA no modo moeda
// soma como 0 — a aux monetária sem linhas não pode derrubar a fórmula)
// Versão: 1.0 | Data: 24/07/2026
// Testes de runCalculatedWidget com fake só-rpc — o choke point das métricas
// calculadas de dashboard. O caso duro é o operando com ESCOPO de fonte
// (`agg:…@<fonte>`): a consulta auxiliar roda como perna SÓ da fonte do
// escopo — @period pré-sintetizado re-apontado para a coluna de data DELA
// (patchAuxPeriodByType) e p_correspondences com o membro DELA (nunca o da
// pai — um unified: bucketizaria pela data errada).
import { describe, expect, it } from "vitest";

import type { Formula } from "@/lib/records/formulas";
import {
  PERIOD_FIELD_SENTINEL,
  type DashboardPeriod,
  type PeriodBetweenValue,
} from "@/lib/widgets/period";
import { runCalculatedWidget } from "@/lib/widgets/formula-metric";
import type { WidgetFilter } from "@/lib/widgets/types";
import { fakeSupabase } from "@/tests/helpers/fake-supabase";
import { CATALOG, CORRS } from "@/tests/helpers/engine-fixtures";

const f = (...refs: string[]): Formula => ({
  tokens: refs.map((ref) => ({ kind: "field", ref })),
});

describe("runCalculatedWidget", () => {
  it("fórmula vazia → null sem consultar", async () => {
    const { db, rpcCalls } = fakeSupabase({});
    expect(await runCalculatedWidget(db, { formula: { tokens: [] } })).toEqual({
      value: null,
      currency: null,
    });
    expect(rpcCalls).toHaveLength(0);
  });

  it("operando simples: 1 RPC com o record_type do widget", async () => {
    const { db, rpcCalls } = fakeSupabase({
      rpc: { run_widget_query: () => ({ data: [{ metric_1: 7 }], error: null }) },
    });
    const out = await runCalculatedWidget(db, {
      formula: f("agg:count:*"),
      sources: ["deals"],
    });
    expect(out).toEqual({ value: 7, currency: null });
    expect(rpcCalls).toHaveLength(1);
    expect(rpcCalls[0].args.p_metrics).toEqual([{ field: "*", agg: "count" }]);
    expect(rpcCalls[0].args.p_filters).toContainEqual({
      field: "record_type",
      op: "in",
      value: ["negocio"],
    });
  });

  it("operando @sub: aux com período da FONTE do escopo e membro DELA", async () => {
    const { db, rpcCalls } = fakeSupabase({
      rpc: {
        run_widget_query: () => ({ data: [{ metric_1: 42 }], error: null }),
      },
    });
    // @period PRÉ-sintetizado (filtros rápidos): byType aponta a coluna da PAI
    // — a aux do escopo deve re-apontar o record_type "lead" para a coluna da
    // SUB (defaultPeriodField custom:data_lite).
    const presynth = {
      field: PERIOD_FIELD_SENTINEL,
      op: "between",
      value: {
        from: "2026-07-01",
        to: "2026-07-31T23:59:59",
        byType: { lead: "source_created_at", negocio: "closed_at" },
      },
    } as unknown as WidgetFilter;

    const out = await runCalculatedWidget(db, {
      formula: f("agg:sum:value@leads_lite"),
      sources: ["deals"],
      sourceDefs: CATALOG,
      correspondences: CORRS,
      filters: [presynth],
    });
    expect(out.value).toBe(42);
    expect(rpcCalls).toHaveLength(1);
    const args = rpcCalls[0].args;
    expect(args.p_metrics).toEqual([{ field: "value", agg: "sum" }]);

    const filters = args.p_filters as WidgetFilter[];
    // Perna SÓ da fonte do escopo (record_type da pai + predicado da sub).
    expect(filters).toContainEqual({
      field: "record_type",
      op: "in",
      value: ["lead"],
    });
    // Predicado da sub vem também nos condFilters da chave aggif: (eq_ci).
    expect(filters).toContainEqual({
      field: "pipeline",
      op: "eq_ci",
      value: "Lite",
    });
    // @period patched: o record_type do escopo passa a filtrar pela coluna da SUB.
    const period = filters.find((x) => x.field === PERIOD_FIELD_SENTINEL);
    expect((period?.value as PeriodBetweenValue).byType).toEqual({
      lead: "custom:data_lite",
      negocio: "closed_at",
    });
    // Correspondências da aux: o membro da SUB, nunca o da pai.
    expect(args.p_correspondences).toEqual({
      data_venda: ["custom:sub_data"],
    });
  });

  it("perna escopada VAZIA soma como 0 no modo moeda (nunca derruba a fórmula)", async () => {
    // Regressão (01/08/2026): com currencyMode ciente de moeda, a aux
    // monetária substitui o número cru pelo MoneyBreakdown — e a perna sem
    // registros virava breakdown VAZIO ⇒ operando null ⇒ fórmula inteira null
    // (zerava o realizado da Remuneração e os cards fórmula por pessoa).
    const { db } = fakeSupabase({
      rpc: {
        run_widget_query: (args) => {
          const dims = (args.p_dimensions ?? []) as unknown[];
          const sql = JSON.stringify(args.p_filters ?? []).includes("SQL");
          if (dims.length === 0) {
            // Consulta principal: leads_sql sem linhas (sum SQL de 0 linhas).
            return { data: [{ metric_1: sql ? null : 70 }], error: null };
          }
          // Aux monetária: leads_lite tudo em BRL; leads_sql SEM linhas.
          if (sql) return { data: [], error: null };
          return {
            data: [{ dim_1: "BRL", metric_1: 70, metric_2: 2 }],
            error: null,
          };
        },
      },
    });
    const out = await runCalculatedWidget(db, {
      formula: {
        tokens: [
          { kind: "field", ref: "agg:sum:value@leads_lite" },
          { kind: "op", op: "+" },
          { kind: "field", ref: "agg:sum:value@leads_sql" },
        ],
      },
      sourceDefs: CATALOG,
      currencyMode: "fixed",
      currencyCode: "BRL",
    });
    expect(out).toEqual({ value: 70, currency: "BRL" });
  });

  it("falha da aux condicional degrada para null (nunca derruba)", async () => {
    const { db } = fakeSupabase({
      rpc: {
        run_widget_query: () => ({
          data: null,
          error: { message: "operador desconhecido" },
        }),
      },
    });
    const out = await runCalculatedWidget(db, {
      formula: f("agg:sum:value@leads_lite"),
      sourceDefs: CATALOG,
    });
    expect(out).toEqual({ value: null, currency: null });
  });
});

describe("operando de META (meta:<chave>)", () => {
  const op = (o: "/"): { kind: "op"; op: "/" } => ({ kind: "op", op: o });

  it("resolve a meta do período (year/month da regra do card) e divide", async () => {
    const { db, rpcCalls, queries } = fakeSupabase({
      rpc: {
        run_widget_query: () => ({ data: [{ metric_1: 40000 }], error: null }),
      },
      tables: {
        goals: (q) => {
          // Escopo GLOBAL mensal: period_year 2026 / period_month 3 (o período
          // 01–31/03 cabe num mês — regra extraída do card). Uma linha de
          // OUTRO mês prova que a resolução recorta pelo mês certo.
          const eqs = Object.fromEntries(
            q.steps
              .filter((s) => s.method === "eq")
              .map((s) => [s.args[0], s.args[1]])
          );
          if (eqs.period_year !== 2026 || eqs.metric !== "mrr")
            return { data: [], error: null };
          return {
            data: [
              { period_month: 3, scope: "global", operation_id: null, responsible_id: null, target: "50000" },
              { period_month: 4, scope: "global", operation_id: null, responsible_id: null, target: "1" },
            ],
            error: null,
          };
        },
      },
    });
    const out = await runCalculatedWidget(db, {
      formula: {
        tokens: [
          { kind: "field", ref: "agg:sum:value" },
          op("/"),
          { kind: "field", ref: "meta:mrr" },
        ],
      },
      sources: ["deals"],
      period: { field: "closed_at", from: "2026-03-01", to: "2026-03-31" },
    });
    expect(out.value).toBeCloseTo(0.8);
    expect(rpcCalls).toHaveLength(1);
    expect(queries.some((q) => q.table === "goals")).toBe(true);
  });

  it("meta ausente ⇒ valor null (nunca 0); falha da tabela idem", async () => {
    const semMeta = fakeSupabase({
      rpc: {
        run_widget_query: () => ({ data: [{ metric_1: 40000 }], error: null }),
      },
      tables: {
        goals: () => ({ data: [], error: null }),
      },
    });
    const out = await runCalculatedWidget(semMeta.db, {
      formula: {
        tokens: [
          { kind: "field", ref: "agg:sum:value" },
          op("/"),
          { kind: "field", ref: "meta:mrr" },
        ],
      },
      sources: ["deals"],
      period: { field: "closed_at", from: "2026-03-01", to: "2026-03-31" },
    });
    expect(out.value).toBeNull();
    // Handler de goals que LANÇA: degrade por chave, widget não derruba.
    const quebrado = fakeSupabase({
      rpc: {
        run_widget_query: () => ({ data: [{ metric_1: 1 }], error: null }),
      },
      tables: {
        goals: () => {
          throw new Error("boom");
        },
      },
    });
    const out2 = await runCalculatedWidget(quebrado.db, {
      formula: { tokens: [{ kind: "field", ref: "meta:mrr" }] },
      sources: ["deals"],
      period: null,
    });
    expect(out2.value).toBeNull();
  });

  it("fórmula SÓ de meta vira const puro — zero RPCs de widget", async () => {
    const { db, rpcCalls } = fakeSupabase({
      tables: {
        goals: () => ({
          data: [
            { period_month: 3, scope: "global", operation_id: null, responsible_id: null, target: "1234" },
          ],
          error: null,
        }),
      },
    });
    const out = await runCalculatedWidget(db, {
      formula: { tokens: [{ kind: "field", ref: "meta:mrr" }] },
      sources: ["deals"],
      period: { field: "closed_at", from: "2026-03-01", to: "2026-03-31" },
    });
    expect(out.value).toBe(1234);
    expect(rpcCalls).toHaveLength(0);
  });
});

describe("operando @sub que ignora o período (ignore_period, 0116)", () => {
  const ATIVOS = {
    key: "leads_ativos",
    recordType: "lead",
    label: "Leads / Ativos",
    shortLabel: "Ativos",
    defaultPeriodField: "source_created_at",
    builtin: false,
    manualEntry: false,
    parentKey: "leads",
    filter: [{ field: "stage", op: "eq" as const, value: "Ativo" }],
    ignorePeriod: true,
  };
  const CAT = [...CATALOG, ATIVOS];

  it("aux do escopo isento sai SEM sentinela @period (nem o pré-sintetizado)", async () => {
    const { db, rpcCalls } = fakeSupabase({
      rpc: {
        run_widget_query: () => ({ data: [{ metric_1: 9 }], error: null }),
      },
    });
    // @period PRÉ-sintetizado (filtro rápido): sem a guarda, o
    // patchAuxPeriodByType reintroduziria byType.lead na aux da sub isenta.
    const presynth = {
      field: PERIOD_FIELD_SENTINEL,
      op: "between",
      value: {
        from: "2026-07-01",
        to: "2026-07-31T23:59:59",
        byType: { lead: "source_created_at", negocio: "closed_at" },
      },
    } as unknown as WidgetFilter;

    const out = await runCalculatedWidget(db, {
      formula: f("agg:count:*@leads_ativos"),
      sources: ["deals"],
      sourceDefs: CAT,
      filters: [presynth],
    });
    expect(out.value).toBe(9);
    expect(rpcCalls).toHaveLength(1);
    const filters = rpcCalls[0].args.p_filters as WidgetFilter[];
    expect(filters.some((x) => x.field === PERIOD_FIELD_SENTINEL)).toBe(false);
    // A perna segue restrita à fonte do escopo.
    expect(filters).toContainEqual({
      field: "record_type",
      op: "in",
      value: ["lead"],
    });
  });
});

// v1.2 (28/09/2026): recorte como UNIÃO de alternativas disjuntas.
describe("filterAlternatives (união disjunta)", () => {
  const hasFilter = (args: Record<string, unknown>, op: string) =>
    ((args.p_filters ?? []) as WidgetFilter[]).some(
      (x) => x.field === "custom:canal" && x.op === op
    );
  // Perna "própria" (canal = A) e perna "vazia" (canal is_null): cada uma
  // devolve [sum, count] diferentes.
  const rpc = (args: Record<string, unknown>) => ({
    data: [
      hasFilter(args, "eq")
        ? { metric_1: 100, metric_2: 4 }
        : { metric_1: 50, metric_2: 1 },
    ],
    error: null,
  });
  const alternatives: WidgetFilter[][] = [
    [{ field: "custom:canal", op: "eq", value: "A" }],
    [{ field: "custom:canal", op: "is_null" }],
  ];

  it("divisão usa Σ/Σ da basis, não a soma das razões", async () => {
    const { db, rpcCalls } = fakeSupabase({ rpc: { run_widget_query: rpc } });
    const out = await runCalculatedWidget(db, {
      formula: {
        tokens: [
          { kind: "field", ref: "agg:sum:value" },
          { kind: "op", op: "/" },
          { kind: "field", ref: "agg:count:*" },
        ],
      },
      sources: ["deals"],
      filters: [{ field: "stage", op: "eq", value: "ganho" }],
      filterAlternatives: alternatives,
    });
    // (100 + 50) / (4 + 1) = 30 — somar as razões daria 25 + 50 = 75.
    expect(out.value).toBe(30);
    expect(rpcCalls).toHaveLength(2);
    // Cada perna leva os filtros comuns E os dela.
    for (const call of rpcCalls)
      expect(call.args.p_filters).toContainEqual({
        field: "stage",
        op: "eq",
        value: "ganho",
      });
  });

  it("sem alternativas: uma consulta só, como antes", async () => {
    const { db, rpcCalls } = fakeSupabase({ rpc: { run_widget_query: rpc } });
    const out = await runCalculatedWidget(db, {
      formula: f("agg:sum:value"),
      sources: ["deals"],
      filterAlternatives: [],
    });
    expect(out.value).toBe(50);
    expect(rpcCalls).toHaveLength(1);
  });

  it("perna condicional que falha anula a chave (nunca soma parcial)", async () => {
    const { db } = fakeSupabase({
      rpc: {
        run_widget_query: (args: Record<string, unknown>) =>
          hasFilter(args, "is_null")
            ? { data: null, error: { message: "boom" } }
            : { data: [{ metric_1: 3 }], error: null },
      },
    });
    const out = await runCalculatedWidget(db, {
      formula: f('aggif:["count","*",[["stage","=","ganho"]]]'),
      sources: ["deals"],
      filterAlternatives: alternatives,
    });
    expect(out.value).toBeNull();
  });
});

// v1.4 (22/12/2026): parcelas com filtros e período próprios (Remuneração:
// registro de outro mês que conta neste).
describe("extraLegs (parcelas com período próprio)", () => {
  const PERIOD: DashboardPeriod = {
    field: "closed_at",
    from: "2026-12-01",
    to: "2026-12-31",
  };
  const ANY = { ...PERIOD, from: "1900-01-01", to: "2999-12-31" };
  const legFilter: WidgetFilter = { field: "id", op: "in", value: ["r1"] };
  const isLeg = (args: Record<string, unknown>) =>
    ((args.p_filters ?? []) as WidgetFilter[]).some((x) => x.field === "id");
  const from = (args: Record<string, unknown>) =>
    String(
      ((args.p_filters ?? []) as WidgetFilter[]).find(
        (x) => x.field === "closed_at" && x.op === "gte"
      )?.value
    ).slice(0, 10);
  const base = {
    formula: {
      tokens: [
        { kind: "field" as const, ref: "agg:sum:value" },
        { kind: "op" as const, op: "/" as const },
        { kind: "field" as const, ref: "agg:count:*" },
      ],
    },
    sources: ["deals"],
    filters: [{ field: "stage", op: "eq", value: "ganho" }] as WidgetFilter[],
    period: PERIOD,
  };

  it("cada parcela roda com os filtros e o período DELA e entra na basis (Σ/Σ)", async () => {
    const { db, rpcCalls } = fakeSupabase({
      rpc: {
        run_widget_query: (args) => ({
          data: [
            isLeg(args)
              ? { metric_1: 50, metric_2: 1 }
              : { metric_1: 100, metric_2: 4 },
          ],
          error: null,
        }),
      },
    });
    const out = await runCalculatedWidget(db, {
      ...base,
      extraLegs: [{ filters: [legFilter], period: ANY }],
    });
    // (100 + 50) / (4 + 1) — somar as razões daria 25 + 50.
    expect(out.value).toBe(30);
    expect(rpcCalls).toHaveLength(2);
    const main = rpcCalls.find((c) => !isLeg(c.args))!;
    const leg = rpcCalls.find((c) => isLeg(c.args))!;
    expect(from(main.args)).toBe("2026-12-01");
    expect(from(leg.args)).toBe("1900-01-01");
    // A parcela NÃO herda os filtros da consulta: quem a monta diz quais são.
    expect(leg.args.p_filters).not.toContainEqual(base.filters[0]);
  });

  it("parcela sem registro nenhum soma zero, não apaga o resultado", async () => {
    const { db } = fakeSupabase({
      rpc: {
        run_widget_query: (args) => ({
          data: [
            isLeg(args)
              ? { metric_1: null, metric_2: 0 }
              : { metric_1: 100, metric_2: 4 },
          ],
          error: null,
        }),
      },
    });
    const out = await runCalculatedWidget(db, {
      ...base,
      extraLegs: [{ filters: [legFilter], period: ANY }],
    });
    expect(out.value).toBe(25);
  });

  it("soma-se às alternativas de crédito e, vazia, não custa consulta", async () => {
    const { db, rpcCalls } = fakeSupabase({
      rpc: { run_widget_query: () => ({ data: [{ metric_1: 10 }], error: null }) },
    });
    const alternativas: WidgetFilter[][] = [
      [{ field: "custom:canal", op: "eq", value: "A" }],
      [{ field: "custom:canal", op: "is_null" }],
    ];
    const formula = f("agg:sum:value");
    const com = await runCalculatedWidget(db, {
      ...base,
      formula,
      filterAlternatives: alternativas,
      extraLegs: alternativas.map((a) => ({ filters: [...a, legFilter], period: ANY })),
    });
    expect(com.value).toBe(40);
    expect(rpcCalls).toHaveLength(4);
    const sem = await runCalculatedWidget(db, { ...base, formula, extraLegs: [] });
    expect(sem.value).toBe(10);
    expect(rpcCalls).toHaveLength(5);
  });

  it("falha na consulta da parcela derruba o cálculo (nunca um valor pela metade)", async () => {
    const { db } = fakeSupabase({
      rpc: {
        run_widget_query: (args) =>
          isLeg(args)
            ? { data: null, error: { message: "boom" } }
            : { data: [{ metric_1: 100, metric_2: 4 }], error: null },
      },
    });
    await expect(
      runCalculatedWidget(db, {
        ...base,
        extraLegs: [{ filters: [legFilter], period: ANY }],
      })
    ).rejects.toThrow("boom");
  });
});
