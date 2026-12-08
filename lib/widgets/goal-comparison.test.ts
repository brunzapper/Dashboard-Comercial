import { beforeEach, describe, expect, it, vi } from "vitest";

import type { GoalScope } from "@/lib/metas/resolve";

const goals = new Map<string, number>();
vi.mock("@/lib/metas/resolve", () => ({
  resolveGoal: vi.fn(async (_db: unknown, s: GoalScope) => {
    const k = `${s.scope}|${s.operationId ?? ""}|${s.responsibleId ?? ""}|${s.year}-${s.month}`;
    const target = goals.get(k);
    return { target: target ?? null, source: target == null ? "none" : "explicit" };
  }),
}));

import { comparisonLabel, comparisonSpec } from "./comparison";
import {
  applyGoalComparison,
  alignedPaceFraction,
  bucketGoalMonths,
  combineMonthGoals,
  drawsGoalLine,
  goalComparisonDisplay,
  monthsBetween,
  paceFraction,
  periodGoalMonths,
  planGoalComparison,
  recordBucketGoalMonths,
  resolveGoalComparisonTotal,
  sumMonthGoals,
} from "./goal-comparison";
import type { ComparisonSettings, Dimension, WidgetRow } from "./types";

const db = {} as never;
const cmp: ComparisonSettings = { enabled: true, base: "goal", goalMetric: "mrr" };
const ctx = { todayIso: "2026-12-08" };

beforeEach(() => goals.clear());

describe("goal comparison — puros", () => {
  it("comparisonSpec não abre segunda consulta e o rótulo é 'vs. meta'", () => {
    expect(
      comparisonSpec({ field: "closed_at", from: "2026-12-01", to: "2026-12-31" }, cmp)
    ).toBeNull();
    expect(comparisonLabel(cmp)).toBe("vs. meta");
  });

  it("monthsBetween atravessa o ano", () => {
    expect(monthsBetween("2026-11-15", "2027-02-01")).toEqual([
      { y: 2026, m: 11 },
      { y: 2026, m: 12 },
      { y: 2027, m: 1 },
      { y: 2027, m: 2 },
    ]);
  });

  it("período ausente = mês corrente; to aberto = até hoje", () => {
    expect(periodGoalMonths(null, "2026-12-08")).toEqual([{ y: 2026, m: 12 }]);
    expect(periodGoalMonths({ from: "2026-10-01", to: null }, "2026-12-08")).toHaveLength(3);
  });

  it("buckets: mês, trimestre, ano; semana sem meta", () => {
    expect(bucketGoalMonths("month_year", "2026-03-01")).toEqual([{ y: 2026, m: 3 }]);
    expect(bucketGoalMonths("quarter", "2026-04-01")).toEqual([
      { y: 2026, m: 4 },
      { y: 2026, m: 5 },
      { y: 2026, m: 6 },
    ]);
    expect(bucketGoalMonths("year", "2026-01-01")).toHaveLength(12);
    expect(bucketGoalMonths("week", "2026-04-06")).toBeNull();
  });

  it("chaves do Agrupar período: nome do mês usa o(s) ano(s) do período", () => {
    const p = { from: "2025-11-01", to: "2026-02-28" };
    expect(recordBucketGoalMonths("month_name", "m1", p, "2026-12-08")).toEqual([{ y: 2026, m: 1 }]);
    expect(recordBucketGoalMonths("month_name", "m6", p, "2026-12-08")).toBeNull();
    expect(recordBucketGoalMonths("month_name", "m3", null, "2026-12-08")).toEqual([{ y: 2026, m: 3 }]);
    expect(recordBucketGoalMonths("month_year", "2026-4", null, "x")).toEqual([{ y: 2026, m: 4 }]);
    expect(recordBucketGoalMonths("quarter", "2026-Q2", null, "x")).toHaveLength(3);
    expect(recordBucketGoalMonths("year", "y2026", null, "x")).toHaveLength(12);
    expect(recordBucketGoalMonths("weekday", "w1", null, "x")).toBeNull();
  });

  it("plano: dimensão sem meta equivalente marca unsupported", () => {
    const d = (field: string, transform?: Dimension["transform"]): Dimension => ({
      field,
      ...(transform ? { transform } : {}),
    });
    expect(planGoalComparison([d("closed_at", "month_year"), d("responsible_id")])).toEqual({
      timeIdx: 0,
      respIdx: 1,
      opIdx: -1,
      unsupported: false,
    });
    expect(planGoalComparison([d("custom:fonte")]).unsupported).toBe(true);
    expect(planGoalComparison([d("closed_at", "day")]).unsupported).toBe(true);
  });

  it("soma ignora meses sem meta e devolve null se nenhum tem", () => {
    expect(sumMonthGoals([null, null])).toBeNull();
    expect(sumMonthGoals([100, null, 50])).toBe(150);
    expect(sumMonthGoals([100, 100], [1, 0.5])).toBe(150);
  });

  it("pace: passado cheio, futuro zero, corrente proporcional", () => {
    const h = new Set<string>();
    expect(paceFraction({ y: 2026, m: 11 }, "2026-12-08", h)).toBe(1);
    expect(paceFraction({ y: 2027, m: 1 }, "2026-12-08", h)).toBe(0);
    const f = paceFraction({ y: 2026, m: 12 }, "2026-12-08", h);
    expect(f).toBeGreaterThan(0);
    expect(f).toBeLessThan(1);
  });
});

describe("linha de meta e pace alinhado", () => {
  it("desenha a linha só em barra/linha e respeita goalLine:false", () => {
    expect(drawsGoalLine("barra", cmp)).toBe(true);
    expect(drawsGoalLine("linha", cmp)).toBe(true);
    expect(drawsGoalLine("tabela", cmp)).toBe(false);
    expect(drawsGoalLine("barra", { ...cmp, goalLine: false })).toBe(false);
  });

  it("pace com o N do alinhamento vale para todos os meses", () => {
    const h = new Set<string>();
    expect(alignedPaceFraction({ y: 2026, m: 1 }, 5, h)).toBeCloseTo(5 / 22);
    expect(alignedPaceFraction({ y: 2026, m: 1 }, 40, h)).toBe(1);
  });
});

describe("integração com o indicador da chave", () => {
  const q = [
    { y: 2026, m: 10 },
    { y: 2026, m: 11 },
    { y: 2026, m: 12 },
  ];
  it("saldo (último) usa o último mês com meta; média faz a média", () => {
    expect(combineMonthGoals(q, [500, 540, null], cmp, { ...ctx, rollup: "ultimo" })).toBe(540);
    expect(combineMonthGoals(q, [10, 20, null], cmp, { ...ctx, rollup: "media" })).toBe(15);
    expect(combineMonthGoals(q, [10, 20, 30], cmp, { ...ctx, rollup: "soma" })).toBe(60);
  });
  it("premissa não totaliza vários meses, mas vale num mês só", () => {
    expect(combineMonthGoals(q, [1, 2, 3], cmp, { ...ctx, rollup: "nenhum" })).toBeNull();
    expect(combineMonthGoals([q[0]!], [7], cmp, { ...ctx, rollup: "nenhum" })).toBe(7);
  });
  it("pace só rateia a soma (saldo não acumula por dia útil)", () => {
    const pace = { ...cmp, goalMode: "pace" as const };
    const c = { ...ctx, holidays: new Set<string>() };
    expect(combineMonthGoals([q[2]!], [100], pace, { ...c, rollup: "ultimo" })).toBe(100);
    expect(combineMonthGoals([q[2]!], [100], pace, { ...c, rollup: "soma" })!).toBeLessThan(100);
  });
  it("menor é melhor inverte as cores, salvo escolha explícita", () => {
    expect(goalComparisonDisplay(cmp, "menor_melhor").invertColors).toBe(true);
    expect(goalComparisonDisplay({ ...cmp, invertColors: false }, "menor_melhor").invertColors).toBe(false);
    expect(goalComparisonDisplay(cmp, "maior_melhor").invertColors).toBeUndefined();
  });
});

describe("applyGoalComparison", () => {
  it("mês × responsável: cada linha recebe a meta da sua célula", async () => {
    goals.set("responsible||r1|2026-1", 100);
    goals.set("responsible||r1|2026-2", 120);
    const rows: WidgetRow[] = [
      { dim_1: "2026-01-01", dim_2: "r1", metric_1: 90 },
      { dim_1: "2026-02-01", dim_2: "r1", metric_1: 130 },
      { dim_1: "2026-02-01", dim_2: "r2", metric_1: 10 },
    ];
    const ok = await applyGoalComparison(
      db,
      rows,
      [{ field: "closed_at", transform: "month_year" }, { field: "responsible_id" }],
      1,
      cmp,
      { from: "2026-01-01", to: "2026-02-28" },
      ctx
    );
    expect(ok).toBe("metric_1");
    expect(rows.map((r) => r.__cmp?.metric_1)).toEqual([100, 120, null]);
  });

  it("sem dimensão: soma das metas globais do período", async () => {
    goals.set("global|||2026-10", 1000);
    goals.set("global|||2026-11", 1500);
    const rows: WidgetRow[] = [{ metric_1: 2000 }];
    await applyGoalComparison(db, rows, [], 1, cmp, { from: "2026-10-01", to: "2026-11-30" }, ctx);
    expect(rows[0]!.__cmp?.metric_1).toBe(2500);
  });

  it("dimensão sem meta (Fonte) fica '—' em vez de repetir o total", async () => {
    goals.set("global|||2026-12", 1000);
    const rows: WidgetRow[] = [{ dim_1: "Site", metric_1: 3 }];
    await applyGoalComparison(db, rows, [{ field: "custom:fonte" }], 1, cmp, null, ctx);
    expect(rows[0]!.__cmp?.metric_1).toBeNull();
  });

  it("métrica comparada escolhida e escopo fixo de operação", async () => {
    goals.set("operation|op1||2026-12", 70);
    const rows: WidgetRow[] = [{ metric_1: 1, metric_2: 80 }];
    await applyGoalComparison(
      db,
      rows,
      [],
      2,
      { ...cmp, goalMetricIndex: 1, goalScope: "operation", goalOperationId: "op1" },
      null,
      ctx
    );
    expect(rows[0]!.__cmp).toEqual({ metric_2: 70 });
  });

  it("Agrupar período: chaves do bucket por registro (linhas já rotuladas)", async () => {
    goals.set("global|||2026-10", 1000);
    goals.set("global|||2026-11", 1500);
    const rows: WidgetRow[] = [
      { dim_1: "Outubro", metric_1: 900 },
      { dim_1: "Novembro", metric_1: 1600 },
      { dim_1: "Janeiro", metric_1: 5 },
    ];
    const keys = new Map<WidgetRow, string>([
      [rows[0]!, "m10"],
      [rows[1]!, "m11"],
      [rows[2]!, "m1"],
    ]);
    await applyGoalComparison(
      db,
      rows,
      [{ field: "unified:data_da_assinatura", transform: "month_name", dateAgg: "sum" }],
      1,
      cmp,
      { from: "2026-01-01", to: "2026-12-31" },
      { ...ctx, recordBuckets: true, dimValueOf: (r) => keys.get(r) }
    );
    expect(rows.map((r) => r.__cmp?.metric_1)).toEqual([1000, 1500, null]);
  });

  it("sem chave de métrica não se aplica", async () => {
    const rows: WidgetRow[] = [{ metric_1: 1 }];
    expect(
      await applyGoalComparison(db, rows, [], 1, { enabled: true, base: "goal" }, null, ctx)
    ).toBeNull();
    expect(rows[0]!.__cmp).toBeUndefined();
  });

  it("escalar do Card de fórmula", async () => {
    goals.set("global|||2026-12", 42);
    expect(await resolveGoalComparisonTotal(db, cmp, null, ctx)).toBe(42);
  });
});
