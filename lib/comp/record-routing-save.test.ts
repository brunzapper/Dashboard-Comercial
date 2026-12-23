// Versão: 1.1 | Data: 22/12/2026
// v1.1: cada escolha diz em quais indicadores e comissões vale; o que não é do
// plano (ou não conta registro) é descartado, e consulta que falhou é avisada.
// Versão: 1.0 | Data: 22/12/2026
// Gravação de "em que mês cada registro conta". O recálculo em si é do engine
// (engine.test.ts) e aqui é mockado; o que está pinado é o que se GRAVA, quais
// meses são recalculados e o que a pessoa precisa ficar sabendo (mês que ainda
// falta recalcular, mês publicado com valor antigo, gravação pela metade).
import { beforeEach, describe, expect, it, vi } from "vitest";

import { fakeSupabase, type RecordedQuery } from "@/tests/helpers/fake-supabase";

import { recomputePlanMonth, type CompPlanRow } from "./engine";
import {
  MAX_EXCLUDED_PER_FACTOR,
  parseCompEntryInputs,
  type CompPlanConfig,
} from "./model";
import type { RouteChange } from "./record-routing";
import { MAX_ROUTE_CHANGES, saveRecordRouting } from "./record-routing-save";

vi.mock("./engine", () => ({ recomputePlanMonth: vi.fn() }));

const uuid = (n: number) =>
  `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const A = uuid(1);
const B = uuid(2);

const factor = (id: string, label: string) => ({
  id,
  label,
  weightPct: 0,
  metricKey: `comp_${id}`,
  money: true,
  formula: { tokens: [{ kind: "field" as const, ref: "agg:sum:value" }] },
  sources: [],
});

const CONFIG: CompPlanConfig = {
  v: 1,
  factors: [factor("f_v", "Vendas"), factor("f_o", "Outbound")],
  commissions: [
    {
      id: "c_v",
      label: "% sobre Vendas",
      triggerFactorId: "f_v",
      basisKind: "factor",
      basisFactorId: "f_v",
      tierBy: "attainment",
      kind: "pct",
      tiers: [{ fromPct: 0, ratePct: 10 }],
    },
    {
      id: "c_fixo",
      triggerFactorId: "f_v",
      basisKind: "base",
      tierBy: "attainment",
      kind: "flat",
      tiers: [{ fromPct: 100, amount: 500 }],
    },
  ],
};

const PLAN: CompPlanRow = {
  id: "p1",
  name: "Comercial",
  active: true,
  base_amount_default: 1000,
  config: CONFIG,
};

interface Entry {
  id: string;
  period_year: number;
  period_month: number;
  inputs: unknown;
  computed: unknown;
  published_at: string | null;
  updated_at: string | null;
}

const entry = (year: number, month: number, over: Partial<Entry> = {}): Entry => ({
  id: `e-${year}-${month}`,
  period_year: year,
  period_month: month,
  inputs: {},
  computed: { v: 1 },
  published_at: null,
  updated_at: "2026-12-01T00:00:00Z",
  ...over,
});

function setup(entries: Entry[], failWrite?: (n: number) => boolean) {
  const writes: { id: string | null; row: Record<string, unknown> }[] = [];
  const fake = fakeSupabase({
    tables: {
      comp_entries: (q: RecordedQuery) => {
        const step = q.steps.find((s) => s.method === "update" || s.method === "insert");
        if (!step) return { data: entries };
        if (failWrite?.(writes.length))
          return { data: null, error: { message: "sem permissão" } };
        writes.push({
          id: (q.steps.find((s) => s.method === "eq")?.args[1] as string) ?? null,
          row: step.args[0] as Record<string, unknown>,
        });
        return { data: null };
      },
    },
  });
  // Sem dizer onde vale, a escolha vale para Vendas e para a comissão dela.
  const save = (
    changes: (Pick<RouteChange, "recordId" | "to"> & Partial<RouteChange>)[],
    over: Partial<Parameters<typeof saveRecordRouting>[2]> = {}
  ) =>
    saveRecordRouting(fake.db, fake.db, {
      plan: PLAN,
      config: CONFIG,
      responsibleId: "ana",
      year: 2026,
      month: 11,
      changes: changes.map((c) =>
        c ? { factorIds: ["f_v"], commissionIds: ["c_v"], ...c } : c
      ),
      orgId: "org-1",
      ...over,
    });
  return { save, writes, queries: fake.queries };
}

const recalculados = () =>
  vi.mocked(recomputePlanMonth).mock.calls.map(
    ([, , o]) => `${o.year}-${String(o.month).padStart(2, "0")}`
  );

beforeEach(() => {
  vi.mocked(recomputePlanMonth).mockReset();
  vi.mocked(recomputePlanMonth).mockResolvedValue({ ok: true });
});

describe("saveRecordRouting", () => {
  it("levar para outro mês grava na origem e recalcula os dois, só para a pessoa", async () => {
    const { save, writes } = setup([entry(2026, 11), entry(2026, 12)]);
    const res = await save([{ recordId: A, to: "2026-12" }]);
    expect(res).toEqual({
      ok: true,
      recalculated: ["2026-11", "2026-12"],
      pending: [],
      republish: [],
    });
    expect(writes).toEqual([
      {
        id: "e-2026-11",
        row: {
          inputs: {
            ...parseCompEntryInputs(null),
            moved: { f_v: { [A]: "2026-12" } },
          },
        },
      },
    ]);
    for (const [, , o] of vi.mocked(recomputePlanMonth).mock.calls)
      expect(o).toMatchObject({ plan: PLAN, memberIds: ["ana"], orgId: "org-1" });
  });

  it("o que a pessoa digitou no lançamento sobrevive", async () => {
    const digitado = {
      bonuses: [{ id: "b1", label: "Extra", amount: 100 }],
      note: "combinado",
      overrides: { total: 5000 },
    };
    const { save, writes } = setup([entry(2026, 11, { inputs: digitado })]);
    await save([{ recordId: A, to: "none" }]);
    expect(writes[0].row.inputs).toEqual({
      ...parseCompEntryInputs(digitado),
      excluded: { f_v: [A] },
    });
  });

  it("mês nunca calculado: cria o lançamento com a org e calcula", async () => {
    const { save, writes } = setup([]);
    const res = await save([{ recordId: A, to: "none" }]);
    expect(res.ok).toBe(true);
    expect(writes).toEqual([
      {
        id: null,
        row: {
          plan_id: "p1",
          responsible_id: "ana",
          period_year: 2026,
          period_month: 11,
          inputs: { ...parseCompEntryInputs(null), excluded: { f_v: [A] } },
          organization_id: "org-1",
        },
      },
    ]);
    expect(recalculados()).toEqual(["2026-11"]);
  });

  it("destino sem cálculo fica pendente — não se abre um mês por conta própria", async () => {
    const { save } = setup([entry(2026, 11), entry(2026, 12, { computed: null })]);
    const res = await save([
      { recordId: A, to: "2026-12" },
      { recordId: B, to: "2027-01" },
    ]);
    expect(res).toMatchObject({
      ok: true,
      recalculated: ["2026-11"],
      pending: ["2026-12", "2027-01"],
    });
    expect(recalculados()).toEqual(["2026-11"]);
  });

  it("mês afetado que já foi publicado precisa ser publicado de novo", async () => {
    const pub = { published_at: "2026-12-05T00:00:00Z" };
    const { save } = setup([
      entry(2026, 10, pub), // publicado, mas não afetado
      entry(2026, 11, pub),
      entry(2026, 12, pub),
    ]);
    const res = await save([{ recordId: A, to: "2026-12" }]);
    expect(res.republish).toEqual(["2026-11", "2026-12"]);
  });

  it("vale em cada indicador marcado, registro a registro", async () => {
    const { save, writes } = setup([entry(2026, 11)]);
    await save([
      { recordId: A, to: "none", factorIds: ["f_v", "f_o"] },
      { recordId: B, to: "none" },
    ]);
    expect((writes[0].row.inputs as { excluded: unknown }).excluded).toEqual({
      f_v: [A, B],
      f_o: [A],
    });
  });

  it("só a comissão: grava à parte e recalcula, sem tocar no indicador", async () => {
    const { save, writes } = setup([entry(2026, 11), entry(2026, 12)]);
    const res = await save([
      { recordId: A, to: "2026-12", factorIds: [], commissionIds: ["c_v"] },
    ]);
    expect(writes.map((w) => w.row.inputs)).toEqual([
      { ...parseCompEntryInputs(null), commissionRoutes: { c_v: { [A]: "2026-12" } } },
    ]);
    expect(res.recalculated).toEqual(["2026-11", "2026-12"]);
  });

  it("adicional: motivo e taxa entram limpos; o que não é da comissão marcada cai", async () => {
    const { save, writes } = setup([entry(2026, 11), entry(2026, 12)]);
    const res = await save([
      {
        recordId: A,
        to: "2026-12",
        factorIds: [],
        extra: { reason: " Venda  atrasada ", rates: { c_v: 12.5, c_x: 9 } },
      },
      { recordId: B, to: "2026-12", factorIds: [], extra: { rates: { c_v: "50" as never } } },
    ]);
    expect(writes.map((w) => w.row.inputs)).toEqual([
      {
        ...parseCompEntryInputs(null),
        commissionRoutes: { c_v: { [A]: "2026-12", [B]: "2026-12" } },
        commissionExtras: {
          c_v: { [A]: { reason: "Venda atrasada", rate: 12.5 }, [B]: {} },
        },
      },
    ]);
    expect(res.recalculated).toEqual(["2026-11", "2026-12"]);
  });

  it("adicional com porcentagem fora do limite é recusado, sem gravar", async () => {
    for (const rate of [-1, 1001]) {
      const { save, writes } = setup([entry(2026, 11)]);
      const res = await save([
        { recordId: A, to: "here", factorIds: [], extra: { rates: { c_v: rate } } },
      ]);
      expect(res).toMatchObject({ ok: false, message: expect.stringContaining("entre 0 e 1000") });
      expect(writes).toHaveLength(0);
    }
  });

  it("indicador ou comissão de fora do plano não entra; sem nada que valha, não grava", async () => {
    const { save, queries } = setup([entry(2026, 11)]);
    const res = await save([
      { recordId: A, to: "none", factorIds: ["f_x"], commissionIds: ["c_x"] },
      // Valor fixo pela meta não conta registro: não tem escolha própria.
      { recordId: B, to: "none", factorIds: [], commissionIds: ["c_fixo"] },
      { recordId: B, to: "none", factorIds: null as never, commissionIds: "c_v" as never },
    ]);
    expect(res).toEqual({ ok: false, message: "Nenhuma mudança para aplicar." });
    expect(queries).toHaveLength(0);
  });

  it("mês recalculado com consulta que falhou é avisado", async () => {
    vi.mocked(recomputePlanMonth).mockResolvedValue({ ok: true, queryErrors: 1 });
    const { save } = setup([entry(2026, 11)]);
    const res = await save([{ recordId: A, to: "none" }]);
    expect(res).toMatchObject({ ok: true, recalculated: ["2026-11"], failed: ["2026-11"] });
  });

  it("escolher o próprio mês é o mesmo que contar aqui", async () => {
    const { save, writes } = setup([entry(2026, 11, { inputs: { excluded: { f_v: [A] } } })]);
    await save([{ recordId: A, to: "2026-11" }]);
    expect(writes[0].row.inputs).toEqual(parseCompEntryInputs(null));
  });

  it("mês fora da vigência do plano é recusado com o motivo, sem gravar", async () => {
    const { save, writes, queries } = setup([entry(2026, 11)]);
    const res = await save([{ recordId: A, to: "2027-01" }], {
      config: { ...CONFIG, vigencia: { to: "2026-12" } },
    });
    expect(res.ok).toBe(false);
    expect(res.message).toContain("janeiro/2027");
    expect(res.message).toContain("vigência");
    expect(writes).toHaveLength(0);
    expect(queries).toHaveLength(0);
    expect(recomputePlanMonth).not.toHaveBeenCalled();
  });

  it("entrada torta do cliente não chega ao banco", async () => {
    const { save, queries } = setup([entry(2026, 11)]);
    const torta = [
      { recordId: "1; drop table", to: "none" },
      { recordId: A, to: "qualquer" },
      null,
    ] as unknown as RouteChange[];
    expect(await save(torta)).toEqual({
      ok: false,
      message: "Nenhuma mudança para aplicar.",
    });
    const demais = Array.from({ length: MAX_ROUTE_CHANGES + 1 }, (_, i) => ({
      recordId: uuid(i),
      to: "none" as const,
    }));
    expect((await save(demais)).message).toContain(String(MAX_ROUTE_CHANGES));
    expect(queries).toHaveLength(0);
  });

  it("teto por indicador é dito em vez de cortar a lista em silêncio", async () => {
    const cheio = Array.from({ length: MAX_EXCLUDED_PER_FACTOR }, (_, i) => uuid(1000 + i));
    const { save, writes } = setup([entry(2026, 11, { inputs: { excluded: { f_v: cheio } } })]);
    const res = await save([{ recordId: A, to: "none" }]);
    expect(res.ok).toBe(false);
    expect(res.message).toContain(String(MAX_EXCLUDED_PER_FACTOR));
    expect(writes).toHaveLength(0);
  });

  it("falha antes de gravar × falha no meio: a tela sabe se precisa recarregar", async () => {
    const entries = [
      entry(2026, 11),
      // Desmarcado antigo no destino: levar para lá mexe nos DOIS lançamentos.
      entry(2026, 12, { inputs: { excluded: { f_v: [A] } } }),
    ];
    const antes = await setup(entries, () => true).save([{ recordId: A, to: "2026-12" }]);
    expect(antes).toMatchObject({ ok: false, saved: false });
    expect(antes.message).toContain("Não deu para gravar");
    const meio = await setup(entries, (n) => n === 1).save([{ recordId: A, to: "2026-12" }]);
    expect(meio).toMatchObject({ ok: false, saved: true });
    expect(meio.message).toContain("Só parte");
    expect(recomputePlanMonth).not.toHaveBeenCalled();
  });

  it("recálculo do mês em tela falhou: avisa que gravou; o de outro mês vira pendência", async () => {
    const entries = [entry(2026, 11), entry(2026, 12)];
    vi.mocked(recomputePlanMonth).mockResolvedValueOnce({ ok: false, message: "tempo esgotado" });
    const tela = await setup(entries).save([{ recordId: A, to: "2026-12" }]);
    expect(tela).toMatchObject({ ok: false, saved: true });
    expect(tela.message).toContain("tempo esgotado");

    vi.mocked(recomputePlanMonth)
      .mockResolvedValueOnce({ ok: true })
      .mockResolvedValueOnce({ ok: false, message: "tempo esgotado" });
    const outro = await setup(entries).save([{ recordId: A, to: "2026-12" }]);
    expect(outro).toMatchObject({
      ok: true,
      recalculated: ["2026-11"],
      pending: ["2026-12"],
    });
  });
});
