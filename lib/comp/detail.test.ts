// Versão: 1.5 | Data: 22/12/2026
// v1.5: registros que contam em OUTRO mês — o levado segue listado (dá para
// desfazer) e fora da conta; o trazido entra buscado pelo id, em primeiro, com o
// mês de origem; o que não atende mais ao indicador vira aviso; e a tela recebe
// o que foi digitado à mão, os indicadores e o mês apurado.
// Versão: 1.4 | Data: 19/08/2026
// v1.4: bloco fundido traz UMA linha por REGISTRO (valor somado das partes —
// a mesma empresa saía repetida uma vez por operando) e operando SEM registros
// não vira bloco: o fator fica sem operandos e os consumidores declaram o
// vazio uma vez só, com os avisos do bloco descartado subindo para o fator.
// Versão: 1.3 | Data: 17/08/2026
// v1.3: o agrupamento virou "bloco PRINCIPAL que recebe os dobrados"
// ({into, folded}). O pino central é a REGRESSÃO do relato: com 2 operandos,
// dobrar UM tem de gerar UM bloco (a versão anterior não fundia nada em
// nenhuma combinação). Também pinado: unidades diferentes não viram um Σ
// inventado, e o config LEGADO passa a fundir como o usuário esperava.
// Versão: 1.2 | Data: 17/08/2026
// v1.2: agrupamento configurável dos blocos (engrenagem da Visão geral). O
// pino é que a fusão é de EXIBIÇÃO: cada operando segue sendo CONSULTADO no
// próprio recorte, só a apresentação soma — e com fusão em jogo não existe
// número único a confrontar com o realizado.
// Versão: 1.1 | Data: 16/08/2026
// v1.1: o detalhamento passou a ser por OPERANDO — a unidade que o
// runCalculatedWidget realmente consulta. Os testes pinam a PARIDADE do
// recorte: expansão de campo calculado agregado, condições de SOMASE, escopo
// de fonte (universo + coluna de data própria) e o recorte de "campo
// preenchido" que o SQL da RPC define (nullif(campo,'')). Sem isso a listagem
// trazia tudo do responsável e enchia de linhas R$ 0,00.
// Testes do núcleo do DETALHAMENTO por registro (lib/comp/detail.ts) — o mesmo
// que alimenta o painel de conferência da tela e as abas Det-<Nome> do export.
// O que está pinado aqui é a PARIDADE com o recorte do realizado: ordem dos
// filtros (factor.filters e DEPOIS o filtro de membro, como no engine), match
// de membro por campo, período do mês APURADO e os avisos honestos quando a
// listagem não consegue reproduzir o recorte da agregação.
// O contexto é montado à mão (os loaders do loadCompDetailContext já são
// cobertos por engine.test.ts); só a tabela `records` é fingida.
import { describe, expect, it } from "vitest";

import type { Formula } from "@/lib/records/formulas";
import type { FieldDefinition } from "@/lib/records/types";
import type { SourceDef } from "@/lib/sources";
import { EMPTY_CANON } from "@/lib/config/responsible-canon";
import { fakeSupabase } from "@/tests/helpers/fake-supabase";
import { buildAvailableFields } from "@/lib/widgets/fields";

import {
  factorOperands,
  groupOperands,
  loadFactorDetail,
  loadFactorRecords,
  operandRecordQuery,
  planAppliesToMember,
  MAX_DETAIL_ROWS_PER_FACTOR,
  type CompDetailContext,
  type DetailPlan,
  type FactorOperand,
} from "./detail";
import {
  monthPeriod,
  type CompBreakdown,
  type CompFactor,
  type CompPlanConfig,
} from "./model";
import { recordMovesFromRows } from "./record-routing";

const M1 = "11111111-1111-4111-8111-111111111111";

const f = (...refs: string[]): Formula => ({
  tokens: refs.map((ref) => ({ kind: "field", ref })),
});

const SOURCES: SourceDef[] = [
  {
    key: "negocios",
    recordType: "negocio",
    label: "Negócios",
    shortLabel: "Neg",
    defaultPeriodField: "closed_at",
    builtin: true,
    manualEntry: false,
  },
  {
    key: "reunioes",
    recordType: "reuniao",
    label: "Reuniões",
    shortLabel: "Reu",
    defaultPeriodField: "source_created_at",
    builtin: true,
    manualEntry: false,
  },
];

// `mrr_total` é calculado_agg: a fórmula do fator que o referencia precisa ser
// EXPANDIDA antes de virar operando (era a causa do "0 registros no recorte").
const FIELDS: FieldDefinition[] = [
  {
    field_key: "mrr_contrato",
    label: "MRR do contrato",
    data_type: "moeda",
  } as FieldDefinition,
  {
    field_key: "mrr_total",
    label: "MRR total",
    data_type: "calculado_agg",
    formula: f("agg:sum:custom:mrr_contrato"),
  } as FieldDefinition,
];

const factor = (over: Partial<CompFactor> = {}): CompFactor => ({
  id: "f_v",
  label: "Vendas",
  weightPct: 60,
  metricKey: "comp_vendas",
  money: true,
  formula: f("agg:sum:value"),
  sources: ["negocios"],
  ...over,
});

function ctxWith(over: Partial<CompDetailContext> = {}): CompDetailContext {
  return {
    year: 2026,
    month: 8,
    sources: SOURCES,
    allFields: FIELDS,
    available: buildAvailableFields(FIELDS, [], SOURCES),
    canon: EMPTY_CANON,
    nameById: new Map([[M1, "Ana"]]),
    fkLabels: { responsibles: { [M1]: "Ana" } },
    plans: [],
    rootByRecordType: new Map([
      ["negocio", SOURCES[0]],
      ["reuniao", SOURCES[1]],
    ]),
    ...over,
  };
}

function planWith(
  config: Partial<CompPlanConfig> = {},
  year = 2026,
  month = 8
): DetailPlan {
  const full: CompPlanConfig = { v: 1, factors: [factor()], ...config };
  return {
    row: {
      id: "p1",
      name: "Plano A",
      active: true,
      base_amount_default: 1000,
      config: full,
    },
    config: full,
    period: monthPeriod(year, month, SOURCES),
    targetRates: {},
    entryByMember: new Map(),
    movesByMember: new Map(),
    targetsByMember: new Map(),
    // null = plano de todos os ativos (sem restrição de membro).
    memberIds: null,
  };
}

/**
 * Breakdown mínimo — o loader lê realizado/base/comissões DAQUI, nunca das
 * linhas. É o pino de que o número exibido vem do cálculo.
 */
const breakdownStub = (realized: number | null) =>
  ({
    base: 1000,
    byFactor: {
      f_v: {
        target: null,
        realized,
        attainmentPct: null,
        payout: 0,
        overridden: { realized: false, attainmentPct: false, payout: false },
        targetSource: null,
        targetBRL: null,
      },
    },
    factorsTotal: 0,
    bonusTotal: 0,
    commission: null,
    commissionBlocks: [],
    total: null,
    totalOverridden: false,
    totalFromFormula: false,
    totalFormulaError: false,
  }) as unknown as CompBreakdown;

const opsOf = (over: Partial<CompFactor> = {}): FactorOperand[] =>
  factorOperands(ctxWith(), factor(over));

describe("factorOperands", () => {
  it("soma simples vira UM operando com rótulo do campo", () => {
    const ops = opsOf();
    expect(ops).toHaveLength(1);
    expect(ops[0].field).toBe("value");
    expect([...ops[0].aggs]).toEqual(["sum"]);
    expect(ops[0].conds).toEqual([]);
    expect(ops[0].label).toBe("Soma de Valor");
  });

  it("contagem de linhas não vira coluna de campo", () => {
    const ops = opsOf({ formula: f("agg:count:*") });
    expect(ops).toHaveLength(1);
    expect(ops[0].field).toBe("*");
    expect(ops[0].label).toBe("Contagem de registros");
  });

  it("MÉDIA colapsa sum+count no MESMO operando (um recorte, um bloco)", () => {
    const ops = opsOf({ formula: f("agg:sum:value", "agg:count:value") });
    expect(ops).toHaveLength(1);
    expect(ops[0].label).toBe("Média de Valor");
  });

  it("campo calculado_agg aninhado é EXPANDIDO antes de virar operando", () => {
    // Sem expandir, `custom:mrr_total` não é um `agg:` e o fator ficaria sem
    // operando nenhum — o "0 registros no recorte" que o usuário viu.
    const ops = opsOf({ formula: f("custom:mrr_total") });
    expect(ops).toHaveLength(1);
    expect(ops[0].field).toBe("custom:mrr_contrato");
    expect(ops[0].label).toBe("Soma de MRR do contrato");
  });

  it("SOMASE carrega as condições do operando", () => {
    const ops = opsOf({
      formula: f('aggif:["sum","custom:mrr_contrato",[["stage","=","Ganho"]]]'),
    });
    expect(ops).toHaveLength(1);
    expect(ops[0].conds).toEqual([
      { ref: "stage", op: "=", value: "Ganho" },
    ]);
  });

  it("operando com escopo de fonte é abaixado com o predicado da fonte", () => {
    const ops = opsOf({ formula: f("agg:sum:value@reunioes") });
    expect(ops).toHaveLength(1);
    expect(ops[0].scope).toBe("reunioes");
    expect(ops[0].conds).toEqual([
      { ref: "record_type", op: "=", value: "reuniao" },
    ]);
    // E o predicado chega à consulta com operador que a listagem aplica.
    const q = operandRecordQuery(
      ctxWith(),
      planWith(),
      factor({ formula: f("agg:sum:value@reunioes") }),
      ops[0],
      M1
    );
    if (!q.ok) throw new Error("esperava ok");
    expect(q.configs[0].filters).toContainEqual({
      field: "record_type",
      op: "eq",
      value: "reuniao",
    });
  });

  it("operandos de campos diferentes viram blocos diferentes", () => {
    const ops = opsOf({
      formula: f("agg:sum:value", "agg:sum:custom:mrr_contrato"),
    });
    expect(ops.map((o) => o.field)).toEqual(["value", "custom:mrr_contrato"]);
  });
});

describe("operandRecordQuery", () => {
  const query = (over: Partial<CompFactor> = {}, idx = 0) => {
    const fac = factor(over);
    const ops = factorOperands(ctxWith(), fac);
    const q = operandRecordQuery(ctxWith(), planWith(), fac, ops[idx], M1);
    if (!q.ok) throw new Error(`esperava ok: ${q.error}`);
    return q;
  };

  it("ordem dos filtros: fator → membro → condições → campo preenchido", () => {
    const q = query({
      filters: [{ field: "stage", op: "eq", value: "ganho" }],
      formula: f('aggif:["sum","custom:mrr_contrato",[["pipeline","=","Novo"]]]'),
    });
    expect(q.configs[0].filters).toEqual([
      { field: "stage", op: "eq", value: "ganho" },
      { field: "responsible_id", op: "eq", value: M1 },
      // Op de LISTA, nunca o interno `eq_ci` — o funil o descartaria em
      // silêncio e o recorte voltaria a ser "tudo do responsável".
      { field: "pipeline", op: "eq", value: "Novo" },
      { field: "custom:mrr_contrato", op: "not_null" },
      { field: "custom:mrr_contrato", op: "neq", value: "" },
    ]);
  });

  it("campo do núcleo leva só not_null (literal vazio quebraria o numérico)", () => {
    expect(query().configs[0].filters).toEqual([
      { field: "responsible_id", op: "eq", value: M1 },
      { field: "value", op: "not_null" },
    ]);
  });

  it("contagem de linhas não filtra campo preenchido — o recorte é a linha", () => {
    expect(query({ formula: f("agg:count:*") }).configs[0].filters).toEqual([
      { field: "responsible_id", op: "eq", value: M1 },
    ]);
  });

  it("universo une as fontes dos operandos escopados", () => {
    // A agregação consulta a união; restringir a factor.sources zerava o
    // operando de fora (o "0 registros" com realizado > 0).
    const q = query({ formula: f("agg:sum:value", "agg:sum:value@reunioes") }, 0);
    expect(q.configs[0].sources).toEqual(["negocios", "reunioes"]);
  });

  it("operando escopado roda só na fonte dele, com a data DELA", () => {
    const q = query({ formula: f("agg:sum:value@reunioes") });
    expect(q.configs[0].sources).toEqual(["reunioes"]);
    // monthPeriod dá closed_at às duas fontes; o escopo repõe a coluna própria.
    expect(q.period.fieldBySource?.reuniao ?? q.period.fieldBySource?.reunioes)
      .toBe("source_created_at");
  });

  it("período é o do plano (mês apurado quando config.apuracao)", () => {
    const fac = factor();
    const ops = factorOperands(ctxWith(), fac);
    const q = operandRecordQuery(
      ctxWith(),
      // O deslocamento vive no loader; aqui o plano já chega com julho.
      planWith({ apuracao: "mes_anterior" }, 2026, 7),
      fac,
      ops[0],
      M1
    );
    if (!q.ok) throw new Error("esperava ok");
    expect(q.period.from).toBe("2026-07-01");
    expect(q.period.to).toBe("2026-07-31");
  });

  it("memberField troca o filtro pelo CONJUNTO de nomes; sem nome vira erro", () => {
    const comCampo = factor({ memberField: "custom:sdr_reuniao" });
    const ops = factorOperands(ctxWith(), comCampo);
    const q = operandRecordQuery(ctxWith(), planWith(), comCampo, ops[0], M1);
    if (!q.ok) throw new Error("esperava ok");
    expect(q.configs[0].filters[0]).toEqual({
      field: "custom:sdr_reuniao",
      op: "in",
      value: ["Ana"],
    });
    const semNome = operandRecordQuery(
      ctxWith({ nameById: new Map(), fkLabels: {} }),
      planWith(),
      comCampo,
      ops[0],
      M1
    );
    expect(semNome.ok).toBe(false);
  });

  it("crédito de EQUIPE soma os nomes dos liderados e avisa de quem são", () => {
    // Remuneração de líder: as oportunidades ficam em nome do time, então sem
    // a equipe o líder não casa nada e realiza 0.
    const M2 = "22222222-2222-4222-8222-222222222222";
    const lider = factor({
      memberField: "custom:sdr_reuniao",
      memberTeams: { [M1]: [M2] },
    });
    const ctx = ctxWith({
      nameById: new Map([
        [M1, "Ana"],
        [M2, "Bruno"],
      ]),
    });
    const ops = factorOperands(ctx, lider);
    const q = operandRecordQuery(ctx, planWith(), lider, ops[0], M1);
    if (!q.ok) throw new Error("esperava ok");
    expect(q.configs[0].filters[0]).toEqual({
      field: "custom:sdr_reuniao",
      op: "in",
      value: ["Ana", "Bruno"],
    });
    // A lista vai trazer registros em nome de OUTRA pessoa — sem uma palavra,
    // o líder lê isso como erro de cálculo.
    expect(q.warnings.join(" ")).toContain("Bruno");

    // Sem equipe, nada muda e nenhum aviso aparece.
    const semEquipe = operandRecordQuery(
      ctx,
      planWith(),
      factor({ memberField: "custom:sdr_reuniao" }),
      ops[0],
      M1
    );
    if (!semEquipe.ok) throw new Error("esperava ok");
    expect(semEquipe.configs[0].filters[0]).toEqual({
      field: "custom:sdr_reuniao",
      op: "in",
      value: ["Ana"],
    });
    expect(semEquipe.warnings).toEqual([]);
  });

  // v1.10 (28/09/2026): critério de crédito por membro.
  it("crédito 'todo o recorte' tira o filtro de membro e avisa", () => {
    const q = query({ memberCredit: { [M1]: "all" } });
    expect(q.configs).toHaveLength(1);
    expect(q.configs[0].filters).toEqual([{ field: "value", op: "not_null" }]);
    expect(q.warnings.join(" ")).toContain("todos os registros");
  });

  it("crédito 'próprios + sem responsável' vira duas consultas disjuntas", () => {
    const q = query({ memberCredit: { [M1]: "own_and_unassigned" } });
    expect(q.configs.map((c) => c.filters)).toEqual([
      [
        { field: "responsible_id", op: "eq", value: M1 },
        { field: "value", op: "not_null" },
      ],
      [
        { field: "responsible_id", op: "is_null" },
        { field: "value", op: "not_null" },
      ],
    ]);
    expect(q.warnings.join(" ")).toContain("sem Responsável preenchido");
  });

  it("crédito 'só sem responsável' com campo custom cobre NULL e texto vazio", () => {
    const q = query({
      memberField: "custom:sdr_reuniao",
      memberCredit: { [M1]: "unassigned" },
    });
    expect(q.configs.map((c) => c.filters[0])).toEqual([
      { field: "custom:sdr_reuniao", op: "is_null" },
      { field: "custom:sdr_reuniao", op: "eq", value: "" },
    ]);
  });

  it("avisa quando uma condição do fator não é reproduzível na listagem", () => {
    const q = query({
      filters: [{ field: "match:leads:stage", op: "eq", value: "x" }],
    });
    expect(q.warnings).toHaveLength(1);
    expect(q.warnings[0]).toContain("não pôde ser aplicada");
    // Recorte reproduzível não gera ruído.
    expect(
      query({ filters: [{ field: "custom:origem", op: "in", value: ["A"] }] })
        .warnings
    ).toEqual([]);
  });
});

describe("loadFactorRecords", () => {
  const recRows = (n: number) =>
    Array.from({ length: n }, (_, i) => ({
      id: `r${i}`,
      record_type: "negocio",
      title: `Negócio ${i}`,
      value: 100,
      currency: "BRL",
      stage: "Ganho",
      closed_at: "2026-08-1{}".replace("{}", String(i % 9)),
      responsible_id: M1,
      custom_fields: {},
      is_mock: false,
    }));

  const supa = (rows: unknown[], count = rows.length) =>
    fakeSupabase({
      tables: {
        records: () => ({ data: rows, error: null, count }),
        // attachMatches (match:<fonte>:) e os rótulos de FK do modo lista.
        record_matches: [],
        responsibles: [{ id: M1, display_name: "Ana" }],
      },
    });

  const load = (rows: unknown[], over: Partial<CompFactor> = {}, count?: number) =>
    loadFactorRecords(
      supa(rows, count ?? rows.length).db,
      ctxWith(),
      planWith(),
      factor(over),
      M1,
      breakdownStub(999) // realizado oficial: NUNCA derivado das linhas
    );

  it("operando único de soma: Σ vira a quantidade confrontável", async () => {
    const out = await load(recRows(3));
    expect(out.realized).toBe(999); // autoridade intocada
    expect(out.operands).toHaveLength(1);
    expect(out.operands[0].listedSum).toBe(300);
    expect(out.operands[0].total).toBe(3);
    expect(out.operands[0].valueLabel).toBe("Valor");
    expect(out.operands[0].aggNote).toContain("Soma de Valor");
    expect(out.listedForCompare).toBe(300);
    expect(out.operands[0].rows[0]).toMatchObject({
      title: "Negócio 0",
      sourceLabel: "Negócios",
      responsibleLabel: "Ana",
      stage: "Ganho",
      value: 100,
    });
  });

  describe("registros desmarcados", () => {
    const uid = (i: number) => `00000000-0000-4000-8000-00000000000${i}`;
    const rows = () => recRows(3).map((r, i) => ({ ...r, id: uid(i) }));
    const planExcluding = (ids: string[]): DetailPlan => ({
      ...planWith(),
      entryByMember: new Map([
        [
          M1,
          {
            id: "e1",
            responsible_id: M1,
            base_amount: null,
            inputs: { excluded: { f_v: ids } },
            computed: {},
            total: 0,
            mirror_record_id: null,
            published_at: null,
          },
        ],
      ]),
    });
    const loadEx = (ids: string[], over: Partial<CompFactor> = {}) =>
      loadFactorRecords(
        supa(rows()).db,
        ctxWith(),
        planExcluding(ids),
        factor(over),
        M1,
        breakdownStub(999)
      );

    it("seguem listados, marcados, e ficam fora do Σ", async () => {
      const out = await loadEx([uid(1)]);
      const block = out.operands[0];
      expect(block.rows).toHaveLength(3);
      expect(block.rows.map((r) => r.excluded)).toEqual([false, true, false]);
      expect(block.excludedCount).toBe(1);
      expect(block.listedSum).toBe(200);
      expect(out.listedForCompare).toBe(200);
    });

    it("contagem confrontável desconta os desmarcados", async () => {
      const out = await loadEx([uid(0), uid(2)], { formula: f("agg:count:*") });
      expect(out.listedForCompare).toBe(1);
    });

    it("indicador DERIVADO linear lista os registros líquidos das origens", async () => {
      // Totais (todos) − Outbound (só o r0): o derivado é r1 + r2. O r0 está nas
      // duas origens e se anula — não é registro do "sem Outbound".
      const all = rows().map((r, i) => ({
        ...r,
        custom_fields: { fonte: i === 0 ? "Outbound" : "Inbound" },
      }));
      const db = fakeSupabase({
        tables: {
          records: (q) => {
            const outbound = JSON.stringify(q.steps).includes("Outbound");
            const data = outbound ? all.slice(0, 1) : all;
            return { data, error: null, count: data.length };
          },
          record_matches: [],
          responsibles: [{ id: M1, display_name: "Ana" }],
        },
      }).db;
      const totais = factor({ id: "f_v", label: "Vendas Totais" });
      const outbound = factor({
        id: "f_o",
        label: "Vendas Outbound",
        filters: [{ field: "custom:fonte", op: "eq", value: "Outbound" }],
      });
      const derivado = factor({
        id: "f_d",
        label: "Vendas sem Outbound",
        realizedFrom: "indicators",
        sources: [],
        formula: {
          tokens: [
            { kind: "field", ref: "comp:f:f_v:realizado" },
            { kind: "op", op: "-" },
            { kind: "field", ref: "comp:f:f_o:realizado" },
          ],
        },
      });
      // Desmarcados por indicador: { f_o: [...] } (na origem) ou { f_d: [...] }.
      const plan = (excluded: Record<string, string[]>): DetailPlan => {
        const base = planExcluding([]);
        const config = { ...base.config, factors: [totais, outbound, derivado] };
        const entry = { ...base.entryByMember.get(M1)!, inputs: { excluded } };
        return {
          ...base,
          config,
          row: { ...base.row, config },
          entryByMember: new Map([[M1, entry]]),
        };
      };
      const out = await loadFactorRecords(db, ctxWith(), plan({}), derivado, M1, breakdownStub(200));
      expect(out.operands).toHaveLength(1);
      expect(out.operands[0].label).toBe("Vendas Totais − Vendas Outbound");
      expect(out.operands[0].rows.map((r) => r.id)).toEqual([uid(1), uid(2)]);
      expect(out.operands[0].listedSum).toBe(200);
      expect(out.listedForCompare).toBe(200);
      expect(out.warnings).toEqual([]);
      // Desmarcado NO derivado: segue listado (dá para remarcar) e sai do Σ.
      const ex = await loadFactorRecords(db, ctxWith(), plan({ f_d: [uid(1)] }), derivado, M1, breakdownStub(100));
      expect(ex.operands[0].rows.find((r) => r.id === uid(1))?.excluded).toBe(true);
      expect(ex.operands[0].listedSum).toBe(100);
      // Desmarcado na ORIGEM Outbound (o r0): não volta ao derivado — a
      // composição usa o valor cru, e o r0 segue se anulando.
      const naOrigem = await loadFactorRecords(db, ctxWith(), plan({ f_o: [uid(0)] }), derivado, M1, breakdownStub(200));
      expect(naOrigem.operands[0].rows.map((r) => r.id)).toEqual([uid(1), uid(2)]);
      expect(naOrigem.operands[0].listedSum).toBe(200);
    });

    it("desmarcado de OUTRO indicador não afeta este (vale só onde se clicou)", async () => {
      const out = await loadEx([uid(1)], { id: "f_outro" });
      expect(out.operands[0].excludedCount).toBe(0);
      expect(out.operands[0].listedSum).toBe(300);
    });
  });

  describe("registros que contam em outro mês", () => {
    const uid = (i: number) => `00000000-0000-4000-8000-00000000000${i}`;
    // Agosto em tela: r0–r2 são de agosto; r9 é de julho.
    const agosto = recRows(3).map((r, i) => ({ ...r, id: uid(i) }));
    const julho = { ...recRows(1)[0], id: uid(9), title: "De julho", closed_at: "2026-07-20" };
    const byId = (q: { steps: { method: string; args: unknown[] }[] }) =>
      q.steps.find((s) => s.method === "in" && s.args[0] === "id")?.args[1] as
        | string[]
        | undefined;
    /** `found` = quem a busca pelo id encontra (o resto não atende mais). */
    const setup = (found: unknown[] = [julho], own: unknown[] = agosto, total = own.length) =>
      fakeSupabase({
        tables: {
          records: (q) => {
            const ids = byId(q);
            const data = ids
              ? found.filter((r) => ids.includes((r as { id: string }).id))
              : own;
            return { data, error: null, count: ids ? data.length : total };
          },
          record_matches: [],
          responsibles: [{ id: M1, display_name: "Ana" }],
        },
      });
    const planMoving = (
      moved: { from: number; ids: Record<string, string>; factorId?: string }[],
      excluded: string[] = [],
      config: Partial<CompPlanConfig> = {}
    ): DetailPlan => ({
      ...planWith(config),
      entryByMember: new Map([
        [
          M1,
          {
            id: "e8",
            responsible_id: M1,
            base_amount: null,
            inputs: { excluded: { f_v: excluded } },
            computed: {},
            total: 0,
            mirror_record_id: null,
            published_at: null,
          },
        ],
      ]),
      movesByMember: new Map([
        [
          M1,
          recordMovesFromRows(
            moved.map((m) => ({
              plan_id: "p1",
              responsible_id: M1,
              period_year: 2026,
              period_month: m.from,
              inputs: { moved: { [m.factorId ?? "f_v"]: m.ids } },
            }))
          ),
        ],
      ]),
    });
    const load = (
      s: ReturnType<typeof setup>,
      plan: DetailPlan,
      over: Partial<CompFactor> = {}
    ) => loadFactorRecords(s.db, ctxWith(), plan, factor(over), M1, breakdownStub(999));

    it("o levado segue na lista (é ali que se desfaz) e fica fora da conta", async () => {
      const s = setup();
      const out = await load(s, planMoving([{ from: 8, ids: { [uid(1)]: "2026-09" } }]));
      const op = out.operands[0];
      expect(op.rows.map((r) => r.movedTo)).toEqual([null, "2026-09", null]);
      expect(op.rows[1].contribution).toBeNull();
      expect(op.listedSum).toBe(200);
      expect(op.countedTotal).toBe(2);
      expect(op.excludedCount).toBe(0);
      expect(op.aggNote).toContain("2 registros");
      expect(out.listedForCompare).toBe(200);
      // Nada foi trazido: nenhuma busca pelo id.
      expect(s.queries.some((q) => q.table === "records" && byId(q))).toBe(false);
    });

    it("o trazido entra em primeiro, com o mês de origem, pelo recorte do indicador", async () => {
      const s = setup();
      const out = await load(
        s,
        planMoving([{ from: 7, ids: { [uid(9)]: "2026-08" } }]),
        { filters: [{ field: "stage", op: "eq", value: "Ganho" }] }
      );
      const op = out.operands[0];
      expect(op.rows.map((r) => r.id)).toEqual([uid(9), uid(0), uid(1), uid(2)]);
      expect(op.rows[0].movedFrom).toBe("2026-07");
      expect(op.rows[1].movedFrom).toBeNull();
      expect(op.listedSum).toBe(400);
      expect(op.countedTotal).toBe(4);
      expect(out.warnings).toEqual([]);
      const busca = s.queries.find((q) => q.table === "records" && byId(q))!;
      const texto = JSON.stringify(busca.steps);
      expect(texto).toContain("Ganho");
      expect(texto).toContain("1900-01-01");
      expect(texto).not.toContain("2026-08-01");
    });

    it("trazido cuja data já caiu no mês não aparece duas vezes", async () => {
      const s = setup();
      const out = await load(s, planMoving([{ from: 7, ids: { [uid(0)]: "2026-08" } }]));
      expect(out.operands[0].rows.map((r) => r.id)).toEqual([uid(0), uid(1), uid(2)]);
      expect(out.operands[0].rows[0].movedFrom).toBe("2026-07");
      expect(out.operands[0].listedSum).toBe(300);
    });

    it("trazido que não atende mais ao indicador vira aviso, nunca some calado", async () => {
      const plan = planMoving([{ from: 7, ids: { [uid(9)]: "2026-08" } }]);
      const out = await load(setup([]), plan);
      expect(out.operands[0].rows).toHaveLength(3);
      expect(out.warnings).toHaveLength(1);
      expect(out.warnings[0]).toContain("não atende mais às condições");
      // Desmarcado aqui de propósito: não estar na lista é o esperado.
      const fora = planMoving([{ from: 7, ids: { [uid(9)]: "2026-08" } }], [uid(9)]);
      expect((await load(setup([]), fora)).warnings).toEqual([]);
    });

    it("lista cortada com registro fora da conta não finge uma contagem", async () => {
      const cheia = Array.from({ length: MAX_DETAIL_ROWS_PER_FACTOR + 1 }, (_, i) => ({
        ...recRows(1)[0],
        id: `00000000-0000-4000-8000-${String(i).padStart(12, "0")}`,
      }));
      const plan = planMoving([{ from: 8, ids: { [cheia[1].id]: "2026-09" } }]);
      const contagem = { formula: f("agg:count:*") };
      const out = await load(setup([], cheia, 500), plan, contagem);
      expect(out.operands[0].countedTotal).toBeNull();
      expect(out.listedForCompare).toBeNull();
      const semEscolha = await load(setup([], cheia, 500), planWith(), contagem);
      expect(semEscolha.operands[0].countedTotal).toBe(500);
      expect(semEscolha.listedForCompare).toBe(500);
    });

    it("derivado: a marcação e o Σ são os DELE", async () => {
      const outbound = factor({ id: "f_o", label: "Outbound" });
      const derivado = factor({
        id: "f_d",
        label: "Só Vendas",
        realizedFrom: "indicators",
        sources: [],
        formula: { tokens: [{ kind: "field", ref: "comp:f:f_v:realizado" }] },
      });
      const config = { factors: [factor(), outbound, derivado] };
      const de = (factorId: string) =>
        loadFactorRecords(
          setup().db,
          ctxWith(),
          planMoving([{ from: 7, ids: { [uid(9)]: "2026-08" }, factorId }], [], config),
          derivado,
          M1,
          breakdownStub(999)
        );
      const dele = await de("f_d");
      expect(dele.operands[0].rows.find((r) => r.id === uid(9))?.movedFrom).toBe("2026-07");
      expect(dele.operands[0].listedSum).toBe(400);
      expect(dele.warnings).toEqual([]);
      // Trazido só na ORIGEM: não entra no derivado.
      const daOrigem = await de("f_v");
      expect(daOrigem.operands[0].rows.map((r) => r.id)).not.toContain(uid(9));
      expect(daOrigem.operands[0].listedSum).toBe(300);
    });

    describe("comissão com escolha própria", () => {
      const SOBRE_VENDAS = {
        id: "c_v",
        label: "% sobre Vendas",
        triggerFactorId: "f_v",
        basisKind: "factor" as const,
        basisFactorId: "f_v",
        tierBy: "attainment" as const,
        kind: "pct" as const,
        tiers: [{ fromPct: 0, ratePct: 10 }],
      };
      /** Lançamentos com as escolhas de comissão feitas em cada mês. */
      const planOwn = (
        rows: { from: number; ids: Record<string, string>; excluded?: string[] }[],
        config: Partial<CompPlanConfig> = {}
      ): DetailPlan => ({
        ...planMoving([], [], { commissions: [SOBRE_VENDAS], ...config }),
        movesByMember: new Map([
          [
            M1,
            recordMovesFromRows(
              rows.map((r) => ({
                plan_id: "p1",
                responsible_id: M1,
                period_year: 2026,
                period_month: r.from,
                inputs: {
                  commissionRoutes: { c_v: r.ids },
                  ...(r.excluded ? { excluded: { f_v: r.excluded } } : {}),
                },
              }))
            ),
          ],
        ]),
      });
      const paga = {
        ...breakdownStub(300),
        commissionBlocks: [
          {
            blockId: "c_v",
            kind: "pct",
            tierBy: "attainment",
            tier: SOBRE_VENDAS.tiers[0],
          },
        ],
      } as unknown as CompBreakdown;
      const loadOwn = (plan: DetailPlan) =>
        loadFactorRecords(setup().db, ctxWith(), plan, factor(), M1, paga);

      it("a linha segue contando no indicador e só deixa de valer comissão", async () => {
        const out = await loadOwn(planOwn([{ from: 8, ids: { [uid(1)]: "2026-09", [uid(2)]: "none" } }]));
        const op = out.operands[0];
        expect(op.rows.map((r) => r.commissions.map((c) => c.to))).toEqual([
          [],
          ["2026-09"],
          ["none"],
        ]);
        expect(op.rows.map((r) => r.contribution)).toEqual([10, null, null]);
        // Realizado, soma e contagem são do indicador: intactos.
        expect(op.listedSum).toBe(300);
        expect(op.countedTotal).toBe(3);
        expect(op.rows.every((r) => !r.excluded && r.movedTo == null)).toBe(true);
      });

      it("a trazida só pela comissão aparece, vale comissão e não soma no indicador", async () => {
        const out = await loadOwn(planOwn([{ from: 7, ids: { [uid(9)]: "2026-08" } }]));
        const op = out.operands[0];
        expect(op.rows[0]).toMatchObject({
          id: uid(9),
          origin: "2026-07",
          movedFrom: null,
          movedTo: "2026-07",
          contribution: 10,
          commissions: [{ id: "c_v", label: "% sobre Vendas", to: "here" }],
        });
        expect(op.listedSum).toBe(300);
        expect(op.countedTotal).toBe(3);
        expect(op.aggNote).toContain("3 registros");
        expect(out.warnings).toEqual([]);
      });

      it("adicional: a linha diz que é à parte e o Vale usa a taxa dele", async () => {
        const plan = planOwn([{ from: 7, ids: { [uid(9)]: "2026-08" } }]);
        const comExtra = (extra: object): DetailPlan => ({
          ...plan,
          movesByMember: new Map([
            [M1, plan.movesByMember.get(M1)!.map((m) => ({ ...m, extra }))],
          ]),
        });
        const propria = (await loadOwn(comExtra({ rate: 50 }))).operands[0].rows[0];
        expect(propria.commissions).toEqual([
          { id: "c_v", label: "% sobre Vendas", to: "here", extra: true },
        ]);
        expect(propria.contribution).toBe(50);
        // Sem taxa própria vale a da faixa do mês, como os outros.
        expect((await loadOwn(comExtra({}))).operands[0].rows[0].contribution).toBe(10);
      });

      it("adicional no próprio mês: o destino é o do indicador, mas a linha avisa", async () => {
        const plan = planOwn([{ from: 8, ids: { [uid(1)]: "2026-08" } }]);
        const out = await loadOwn({
          ...plan,
          movesByMember: new Map([
            [M1, plan.movesByMember.get(M1)!.map((m) => ({ ...m, extra: { reason: "x" } }))],
          ]),
        });
        const op = out.operands[0];
        expect(op.rows[1].commissions).toEqual([
          { id: "c_v", label: "% sobre Vendas", to: "here", extra: true },
        ]);
        // Para o indicador nada mudou.
        expect(op.listedSum).toBe(300);
      });

      it("trazida que o indicador já não contava na origem: 'não conta', nunca 'conta em julho'", async () => {
        const out = await loadOwn(
          planOwn([{ from: 7, ids: { [uid(9)]: "2026-08" }, excluded: [uid(9)] }])
        );
        expect(out.operands[0].rows[0]).toMatchObject({ excluded: true, movedTo: null });
      });

      it("trazida que não atende mais às condições vira aviso", async () => {
        const plan = planOwn([{ from: 7, ids: { [uid(9)]: "2026-08" } }]);
        const out = await loadFactorRecords(setup([]).db, ctxWith(), plan, factor(), M1, paga);
        expect(out.warnings[0]).toContain("não atende mais às condições");
      });

      it("impact: só os indicadores e comissões de que cada registro participa", async () => {
        // Plano real: Totais, Outbound e "Totais − Outbound". r0 é Outbound.
        const outbound = factor({
          id: "f_o",
          label: "Outbound",
          filters: [{ field: "custom:fonte", op: "eq", value: "Outbound" }],
        });
        const sem = factor({
          id: "f_d",
          label: "Sem Outbound",
          realizedFrom: "indicators",
          sources: [],
          formula: {
            tokens: [
              { kind: "field", ref: "comp:f:f_v:realizado" },
              { kind: "op", op: "-" },
              { kind: "field", ref: "comp:f:f_o:realizado" },
            ],
          },
        });
        const config: Partial<CompPlanConfig> = {
          factors: [factor(), outbound, sem],
          commissions: [
            { ...SOBRE_VENDAS, id: "c_tab", label: "Pela meta", basisFactorId: "f_d" },
            { ...SOBRE_VENDAS, id: "c_v", label: "Outbound", triggerFactorId: "f_o", basisFactorId: "f_o", tierBy: "realized" },
            { ...SOBRE_VENDAS, id: "c_fixo", label: "Fixo", basisKind: "base", basisFactorId: undefined, kind: "flat", tiers: [{ fromPct: 100, amount: 5 }] },
          ],
        };
        const { db } = fakeSupabase({
          tables: {
            records: (q) => {
              const ids = byId(q);
              const data = JSON.stringify(q.steps).includes("Outbound")
                ? agosto.slice(0, 1)
                : agosto;
              return {
                data: ids ? data.filter((r) => ids.includes(r.id)) : data,
                error: null,
                count: data.length,
              };
            },
            record_matches: [],
            responsibles: [{ id: M1, display_name: "Ana" }],
          },
        });
        const plan = planOwn([{ from: 8, ids: { [uid(0)]: "2026-09" } }], config);
        const open = async (factorId: string) => {
          const res = await loadFactorDetail(db, ctxWith({ plans: [plan] }), {
            planId: "p1",
            factorId,
            memberId: M1,
            memberLabel: "Ana",
          });
          if (!res.ok) throw new Error(res.message);
          return res;
        };
        const res = await open("f_v");
        expect(res.impact).toEqual({
          [uid(0)]: {
            factors: { f_v: "here", f_o: "here" },
            commissions: { c_v: "2026-09" },
            extras: { c_v: null },
          },
          [uid(1)]: {
            factors: { f_v: "here", f_d: "here" },
            commissions: { c_tab: "here" },
            extras: { c_tab: null },
          },
          [uid(2)]: {
            factors: { f_v: "here", f_d: "here" },
            commissions: { c_tab: "here" },
            extras: { c_tab: null },
          },
        });
        // Fixo pela meta não conta registro: não é opção.
        expect(res.commissions).toEqual([
          { id: "c_tab", label: "Pela meta", extra: { kind: "pct", rate: null } },
          { id: "c_v", label: "Outbound", extra: { kind: "pct", rate: null } },
        ]);
        expect(res.factors).toEqual([
          { id: "f_v", label: "Vendas", adjusted: 0, tierOf: ["Pela meta", "Fixo"] },
          { id: "f_o", label: "Outbound", adjusted: 1, tierOf: [] },
          { id: "f_d", label: "Sem Outbound", adjusted: 0, tierOf: [] },
        ]);
        // Mesmo aberta por Vendas (que não é base dela), a linha diz a comissão.
        expect(res.detail.operands[0].rows[0].commissions).toEqual([
          { id: "c_v", label: "Outbound", to: "2026-09" },
        ]);
        // Aberta pelo derivado: só o que é dele, com a mesma situação.
        const derivada = await open("f_d");
        expect(Object.keys(derivada.impact)).toEqual([uid(1), uid(2)]);
        expect(derivada.impact[uid(1)]).toEqual(res.impact[uid(1)]);
      });
    });

    it("loadFactorDetail: indicadores com ajustes, mês apurado, vigência e o que foi digitado", async () => {
      const config: Partial<CompPlanConfig> = {
        factors: [factor(), factor({ id: "f_o", label: "Outbound" })],
        apuracao: "mes_anterior",
        vigencia: { from: "2026-01" },
      };
      const plan = planMoving([{ from: 7, ids: { [uid(9)]: "2026-08" } }], [uid(0)], config);
      const entry = plan.entryByMember.get(M1)!;
      entry.inputs = {
        ...(entry.inputs as object),
        overrides: { factors: { f_v: { realized: 500 } }, total: 9000 },
      };
      const res = await loadFactorDetail(setup().db, ctxWith({ plans: [plan] }), {
        planId: "p1",
        factorId: "f_v",
        memberId: M1,
        memberLabel: "Ana",
      });
      if (!res.ok) throw new Error(res.message);
      expect(res).toMatchObject({
        planName: "Plano A",
        apuracaoShifted: true,
        apurado: "2026-07",
        vigencia: { from: "2026-01" },
        factors: [
          { id: "f_v", label: "Vendas", adjusted: 2 },
          { id: "f_o", label: "Outbound", adjusted: 0 },
        ],
      });
      expect(res.detail.manual).toEqual(["Realizado", "Total do mês"]);
    });
  });

  it("contagem: o confrontável é a QUANTIDADE do recorte, não uma soma", async () => {
    const out = await load(recRows(4), { formula: f("agg:count:*") });
    expect(out.listedForCompare).toBe(4);
    expect(out.operands[0].valueLabel).toBe("Registros");
  });

  it("média não tem número único a confrontar", async () => {
    const out = await load(recRows(2), {
      formula: f("agg:sum:value", "agg:count:value"),
    });
    expect(out.operands).toHaveLength(1);
    expect(out.listedForCompare).toBeNull();
  });

  it("fórmula que COMBINA operandos: um bloco cada, sem confronto", async () => {
    const out = await load(recRows(2), {
      formula: f("agg:sum:value", "agg:sum:custom:mrr_contrato"),
    });
    expect(out.operands).toHaveLength(2);
    expect(out.operands.map((o) => o.label)).toEqual([
      "Soma de Valor",
      "Soma de MRR do contrato",
    ]);
    // Comparar um Σ parcial com o realizado era exatamente o alarme falso.
    expect(out.listedForCompare).toBeNull();
  });

  it("recorte acima da janela trunca, avisa e não finge um Σ parcial", async () => {
    const out = await load(
      recRows(MAX_DETAIL_ROWS_PER_FACTOR + 1),
      {},
      4321
    );
    const op = out.operands[0];
    expect(op.rows).toHaveLength(MAX_DETAIL_ROWS_PER_FACTOR);
    expect(op.total).toBe(4321);
    expect(op.truncated).toBe(true);
    expect(op.listedSum).toBeNull();
    expect(out.listedForCompare).toBeNull();
    expect(op.warnings.join(" ")).toContain("primeiros de");
  });

  it("membro sem nome p/ o memberField: bloco sem linhas, com o motivo", async () => {
    const fac = factor({ memberField: "custom:sdr_reuniao" });
    const out = await loadFactorRecords(
      supa([]).db,
      ctxWith({ nameById: new Map(), fkLabels: {} }),
      planWith(),
      fac,
      M1,
      breakdownStub(null)
    );
    // Bloco vazio não vira sub-bloco (era "· 0 registros" por operando); o
    // fator fica sem operandos — os consumidores dizem UMA vez que não houve
    // registro — e o AVISO sobe para o fator, nunca some junto com o bloco.
    expect(out.operands).toEqual([]);
    expect(out.warnings).toHaveLength(1);
    expect(out.warnings[0]).toContain("memberField");
  });

  it("operando vazio some do detalhe, mas o que TEM registro fica", async () => {
    const fac = factor({
      formula: f("agg:sum:value", "agg:sum:custom:mrr_contrato"),
    });
    // A 2ª consulta (MRR) devolve vazio: o bloco dela não pode virar linha
    // "· 0 registros no recorte" ao lado do bloco populado.
    const s = fakeSupabase({
      tables: {
        records: (q) =>
          q.steps.some((st) =>
            JSON.stringify(st.args).includes("mrr_contrato")
          )
            ? { data: [], error: null, count: 0 }
            : { data: recRows(2), error: null, count: 2 },
        record_matches: [],
        responsibles: [{ id: M1, display_name: "Ana" }],
      },
    });
    const out = await loadFactorRecords(
      s.db,
      ctxWith(),
      planWith({ factors: [fac] }),
      fac,
      M1,
      breakdownStub(999)
    );
    expect(out.operands).toHaveLength(1);
    expect(out.operands[0].label).toBe("Soma de Valor");
  });

  it("REGRESSÃO: 2 operandos, um dobrado ⇒ UM bloco com o subtotal somado", async () => {
    // O relato: desmarcar um operando não fundia nada. Com 2 operandos — o
    // caso comum — a 1ª versão era inerte em QUALQUER combinação.
    const fac = factor({
      formula: f("agg:sum:value", "agg:sum:custom:mrr_contrato"),
    });
    const keys = factorOperands(ctxWith(), fac).map((o) => o.key);
    // Linhas com os DOIS campos preenchidos: só assim o subtotal fundido
    // exercita a soma das duas partes (100+100 de Valor, 50+50 de MRR).
    const rows = recRows(2).map((r) => ({
      ...r,
      custom_fields: { mrr_contrato: 50 },
    }));
    const s = supa(rows);
    const out = await loadFactorRecords(
      s.db,
      ctxWith(),
      planWith({
        factors: [fac],
        detailGrouping: { byFactor: { f_v: { into: keys[0], folded: [keys[1]] } } },
      }),
      fac,
      M1,
      breakdownStub(999)
    );
    // O recorte NÃO muda: os dois operandos seguem consultados em separado.
    expect(s.queries.filter((q) => q.table === "records")).toHaveLength(2);
    expect(out.operands).toHaveLength(1);
    const bloco = out.operands[0];
    // O bloco é do PRINCIPAL — herda o rótulo dele, não um genérico.
    expect(bloco.label).toBe("Soma de Valor");
    expect(bloco.mergedFrom).toEqual(["Soma de MRR do contrato"]);
    expect(bloco.aggNote).toContain("Soma de Valor + Soma de MRR do contrato");
    // UMA linha por REGISTRO (2 registros), com o valor somado das partes —
    // era o mesmo negócio repetido uma vez por operando.
    expect(bloco.rows).toHaveLength(2);
    expect(bloco.rows.map((r) => r.value)).toEqual([150, 150]);
    // A composição da linha alimenta a coluna Descrição: sem ela o registro
    // mostra só o total e não se sabe o que entrou nele.
    expect(bloco.rows[0].parts).toEqual([
      { label: "Valor", value: 100 },
      { label: "MRR do contrato", value: 50 },
    ]);
    expect(bloco.total).toBe(2); // registros DISTINTOS, não 2+2
    expect(bloco.aggNote).toContain("2 registros");
    // Ambas as partes somam em R$: o subtotal é um número único.
    expect(bloco.listedSum).toBe(300); // 200 de Valor + 100 de MRR
    expect(bloco.sumParts).toEqual([]);
    // Com fusão em jogo não há número único a confrontar com o realizado.
    expect(out.listedForCompare).toBeNull();
  });

  it("registro presente em UM operando só entra com o valor que tem", async () => {
    const fac = factor({
      formula: f("agg:sum:value", "agg:sum:custom:mrr_contrato"),
    });
    const keys = factorOperands(ctxWith(), fac).map((o) => o.key);
    // Só o 2º negócio tem MRR — como o "Adicional ao MRR" do relato, que só
    // uma empresa tinha. Ele NÃO pode virar linha separada.
    const rows = recRows(2).map((r, i) => ({
      ...r,
      custom_fields: i === 1 ? { mrr_contrato: 70 } : {},
    }));
    const out = await loadFactorRecords(
      supa(rows).db,
      ctxWith(),
      planWith({
        factors: [fac],
        detailGrouping: { byFactor: { f_v: { into: keys[0], folded: [keys[1]] } } },
      }),
      fac,
      M1,
      breakdownStub(999)
    );
    const bloco = out.operands[0];
    expect(bloco.rows).toHaveLength(2);
    expect(bloco.rows.map((r) => r.value)).toEqual([100, 170]);
    // A parcela única permanece: é ela que diz de qual campo veio o valor.
    expect(bloco.rows[0].parts).toEqual([{ label: "Valor", value: 100 }]);
    expect(bloco.rows[1].parts).toHaveLength(2);
  });

  it("fusão de unidades DIFERENTES não inventa um total: mostra as parcelas", async () => {
    const fac = factor({ formula: f("agg:sum:value", "agg:count:*") });
    const keys = factorOperands(ctxWith(), fac).map((o) => o.key);
    const out = await loadFactorRecords(
      supa(recRows(2)).db,
      ctxWith(),
      planWith({
        factors: [fac],
        detailGrouping: { byFactor: { f_v: { into: keys[0], folded: [keys[1]] } } },
      }),
      fac,
      M1,
      breakdownStub(999)
    );
    const bloco = out.operands[0];
    // Somar contagem com dinheiro daria um número sem significado.
    expect(bloco.listedSum).toBeNull();
    expect(bloco.sumParts).toEqual([
      { label: "Soma de Valor", value: 200, money: true },
      { label: "Contagem de registros", value: 2, money: false },
    ]);
  });

  it("operando fora do principal e dos dobrados mantém bloco próprio", async () => {
    const fac = factor({
      formula: f("agg:sum:value", "agg:sum:custom:mrr_contrato", "agg:count:*"),
    });
    const keys = factorOperands(ctxWith(), fac).map((o) => o.key);
    const out = await loadFactorRecords(
      supa(recRows(1)).db,
      ctxWith(),
      planWith({
        factors: [fac],
        detailGrouping: { byFactor: { f_v: { into: keys[0], folded: [keys[1]] } } },
      }),
      fac,
      M1,
      breakdownStub(999)
    );
    expect(out.operands).toHaveLength(2);
    expect(out.operands[0].mergedFrom).toHaveLength(1);
    expect(out.operands[1].label).toBe("Contagem de registros");
    expect(out.operands[1].mergedFrom).toEqual([]);
  });
});

describe("comissão no detalhe do fator", () => {
  const recRows2 = [
    {
      id: "r1",
      record_type: "negocio",
      title: "Negócio 1",
      value: 100,
      currency: "BRL",
      stage: "Ganho",
      closed_at: "2026-08-01",
      responsible_id: M1,
      custom_fields: {},
      is_mock: false,
    },
  ];
  const supa2 = () =>
    fakeSupabase({
      tables: {
        records: () => ({ data: recRows2, error: null, count: 1 }),
        record_matches: [],
        responsibles: [{ id: M1, display_name: "Ana" }],
      },
    });

  // Espelha o plano da Gabriella: o gatilho é um fator e a BASE é outro.
  const bloco = {
    id: "pct_valor",
    label: "% sobre o valor",
    triggerFactorId: "f_gerado",
    basisKind: "factor" as const,
    basisFactorId: "f_v",
    tierBy: "attainment" as const,
    kind: "pct" as const,
    tiers: [{ fromPct: 0, ratePct: 40 }],
  };
  const fbOf = (over = {}) => ({
    target: 100,
    realized: 100,
    attainmentPct: 100,
    payout: 0,
    overridden: { realized: false, attainmentPct: false, payout: false },
    targetSource: null,
    targetBRL: 100,
    ...over,
  });
  const bd = {
    base: 1000,
    byFactor: { f_v: fbOf(), f_gerado: fbOf() },
    factorsTotal: 0,
    bonusTotal: 0,
    commission: { value: 40, overridden: false },
    commissionBlocks: [
      {
        blockId: "pct_valor",
        label: "% sobre o valor",
        value: 40,
        tier: { fromPct: 0, ratePct: 40 },
        triggerValue: 100,
        tierBy: "attainment",
        kind: "pct",
        basis: 100,
        basisLabel: "Vendas",
        basisMoney: true,
        triggerLabel: "Valor gerado",
        triggerMoney: true,
        memberTiersApplied: false,
      },
    ],
    total: 40,
    totalOverridden: false,
    totalFromFormula: false,
    totalFormulaError: false,
  } as unknown as CompBreakdown;

  const carrega = (factorId: string) =>
    loadFactorRecords(
      supa2().db,
      ctxWith(),
      planWith({
        factors: [factor({ id: factorId })],
        commissions: [bloco],
      }),
      factor({ id: factorId }),
      M1,
      bd
    );

  it("o fator-GATILHO exibe a comissão", async () => {
    const out = await carrega("f_gerado");
    expect(out.commissions.map((c) => c.blockId)).toEqual(["pct_valor"]);
  });

  it("o fator que é só BASE não repete a escada", async () => {
    // Na aba da Gabriella a mesma "% sobre o valor" saía no gatilho, na base
    // e no plano — três escadas idênticas.
    const out = await carrega("f_v");
    expect(out.commissions).toEqual([]);
  });
});

describe("groupOperands", () => {
  const ops3 = () =>
    opsOf({
      formula: f("agg:sum:value", "agg:sum:custom:mrr_contrato", "agg:count:*"),
    });
  const keysOf = (grupos: FactorOperand[][]) =>
    grupos.map((g) => g.map((o) => o.key));

  it("sem config, cada operando fica no próprio bloco (padrão)", () => {
    const ops = ops3();
    expect(keysOf(groupOperands(ops, "f_v", undefined))).toEqual(
      ops.map((o) => [o.key])
    );
  });

  it("o principal RECEBE os dobrados e vem primeiro no grupo", () => {
    const ops = ops3();
    const g = groupOperands(ops, "f_v", {
      byFactor: { f_v: { into: ops[1].key, folded: [ops[2].key] } },
    });
    // Ordem da fórmula preservada; o dobrado sai do bloco próprio.
    expect(keysOf(g)).toEqual([[ops[0].key], [ops[1].key, ops[2].key]]);
  });

  it("dobrar UM operando já funde (era exatamente o que faltava)", () => {
    const ops = ops3();
    const g = groupOperands(ops, "f_v", {
      byFactor: { f_v: { into: ops[0].key, folded: [ops[1].key] } },
    });
    expect(keysOf(g)).toEqual([
      [ops[0].key, ops[1].key],
      [ops[2].key],
    ]);
  });

  it("config apontando para operando inexistente volta ao padrão", () => {
    const ops = ops3();
    const g = groupOperands(ops, "f_v", {
      byFactor: { f_v: { into: "sumiu", folded: [ops[1].key] } },
    });
    expect(keysOf(g)).toEqual(ops.map((o) => [o.key]));
    const semDobrado = groupOperands(ops, "f_v", {
      byFactor: { f_v: { into: ops[0].key, folded: ["sumiu"] } },
    });
    expect(keysOf(semDobrado)).toEqual(ops.map((o) => [o.key]));
  });

  it("config de OUTRO fator não agrupa este", () => {
    const ops = ops3();
    const g = groupOperands(ops, "f_v", {
      byFactor: { f_outro: { into: ops[0].key, folded: [ops[1].key] } },
    });
    expect(g).toHaveLength(3);
  });

  it("LEGADO separateByFactor: o resto entra no 1º listado", () => {
    const ops = ops3();
    // Era "estes têm bloco próprio"; agora o não-listado é dobrado no 1º —
    // config já gravado passa a fazer o que o usuário esperava.
    const g = groupOperands(ops, "f_v", {
      byFactor: {},
      separateByFactor: { f_v: [ops[0].key] },
    });
    expect(keysOf(g)).toEqual([[ops[0].key, ops[1].key, ops[2].key]]);
  });

  it("shape novo VENCE o legado do mesmo fator", () => {
    const ops = ops3();
    const g = groupOperands(ops, "f_v", {
      byFactor: { f_v: { into: ops[2].key, folded: [ops[0].key] } },
      separateByFactor: { f_v: [ops[0].key] },
    });
    expect(keysOf(g)).toEqual([[ops[1].key], [ops[2].key, ops[0].key]]);
  });
});

describe("planAppliesToMember", () => {
  const LIDER = "f22e4eba-6b3c-48c4-82e1-73e174309366";
  const OUTRO = "22222222-2222-4222-8222-222222222222";
  const entry = { id: "e1", responsible_id: "", base_amount: null, inputs: {},
    computed: {}, total: 0, mirror_record_id: null, published_at: null };

  /** Plano com lançamento para os dois, mas configurado só para o líder. */
  const planoDoLider = (memberIds: Set<string> | null): DetailPlan => ({
    ...planWith(),
    memberIds,
    entryByMember: new Map([
      [LIDER, { ...entry, responsible_id: LIDER }],
      [OUTRO, { ...entry, responsible_id: OUTRO }],
    ]),
  });

  it("lançamento órfão NÃO faz o plano vazar para quem saiu da lista", () => {
    // Regressão real: estreitar `memberIds` não apaga os comp_entries já
    // gravados. O detalhe enumerava por LANÇAMENTO e a Visão geral por MEMBRO
    // configurado, então o indicador de um plano de uma pessoa só aparecia na
    // aba de todo mundo que um dia teve lançamento nele.
    const plano = planoDoLider(new Set([LIDER]));
    expect(planAppliesToMember(plano, LIDER)).toBe(true);
    expect(planAppliesToMember(plano, OUTRO)).toBe(false);
  });

  it("plano sem lista de membros (todos os ativos) segue valendo para quem tem lançamento", () => {
    const plano = planoDoLider(null);
    expect(planAppliesToMember(plano, LIDER)).toBe(true);
    expect(planAppliesToMember(plano, OUTRO)).toBe(true);
  });

  it("membro configurado SEM lançamento não vira bloco (nada a detalhar)", () => {
    const plano: DetailPlan = {
      ...planWith(),
      memberIds: new Set([LIDER]),
      entryByMember: new Map(),
    };
    expect(planAppliesToMember(plano, LIDER)).toBe(false);
  });
});
