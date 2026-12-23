// Versão: 1.8 | Data: 22/12/2026
// v1.8: ADICIONAL da comissão — conta própria somada ao total sem mexer na conta
// padrão, na faixa nem na meta; e a guarda estática de que todo leitor do
// lançamento passa os adicionais ao computeEntry.
// Versão: 1.7 | Data: 22/12/2026
// v1.7: comissão com escolha própria de registros — paga sobre a quantidade
// dela sem mexer no realizado, na meta nem no atingimento.
// Versão: 1.6 | Data: 22/12/2026
// v1.6: inputs.moved (registro que conta em outro mês) — parse leniente. A regra
// de quem conta em que mês é testada em record-routing.test.ts.
// Versão: 1.5 | Data: 17/08/2026
// v1.5: detailGrouping virou { byFactor: { into, folded } }. Pinos: entrada
// sem nada dobrado CAI (a lista vazia era o que tornava a engrenagem inerte),
// o legado separateByFactor sobrevive só-leitura e o shape novo vence.
// Versão: 1.4 | Data: 17/08/2026
// v1.4: `detailGrouping` (agrupamento dos blocos do detalhamento). Pino do
// round-trip — o parse descarta chave desconhecida e o savePlan grava o objeto
// PARSEADO, então sem cláusula a config sumiria no 1º save do editor (a mesma
// armadilha do presetKey). Cláusula LENIENTE: sujeira some, o config vive.
// Versão: 1.3 | Data: 01/08/2026
// v1.3: recorte do fator (factor.filters) — parse endurecido: só os 10 ops de
// UI (FILTER_OPS; internos eq_ci/*_num rejeitados), `in` normalizado p/ array
// de strings, ops sem valor perdem o valor, `sources` por-filtro descartado,
// teto MAX_FACTOR_FILTERS e [] ⇒ chave omitida.
// Testes do modelo PURO da remuneração variável. Invariantes duras: parse
// FAIL-CLOSED do config (jsonb adulterado nunca "roda como der") e leniente
// por chave dos inputs; efetivo = manual ?? calculado em CADA variável
// (limpar override restaura a derivação); cap/floor só no calculado; fórmula
// livre avalia sobre as variáveis EFETIVAS (sincronia) e resultado inválido
// vira total null (nunca 0); overrides.total vence os dois modos.
// v1.1: comissão por faixas — parse fail-closed do bloco, seleção >= com
// maior limiar vencendo, tabela do membro > plano, efetivo alimenta a
// seleção e comp:comissao só compõe a fórmula explicitamente.
// v1.2 (multi-bloco): legado `commission` normalizado p/ UM bloco canônico
// (objeto exato pinado), kinds flat/per_unit, seleção por realizado absoluto
// (tierBy), soma dos blocos com override AGREGADO, defaultTarget como
// fallback de alvo e targetCurrency convertido via targetRates (taxa ausente
// ⇒ atingimento null, NUNCA 1:1).
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import type { Formula, FormulaToken } from "@/lib/records/formulas";

import {
  COMP_BASE_REF,
  COMP_BONUS_REF,
  COMP_COMMISSION_REF,
  COMP_FACTORS_REF,
  MAX_COMMISSION_BLOCKS,
  MAX_COMMISSION_TIERS,
  MAX_EXTRA_REASON,
  MAX_FACTOR_FILTERS,
  MAX_TOTAL_FORMULA_TOKENS,
  type CompComputedExtra,
  apuracaoRef,
  commissionFactorIds,
  compFactorRef,
  compOperandCatalog,
  computeEntry,
  derivedFactorCatalog,
  derivedOriginKey,
  derivedSourceFactorIds,
  EXCLUDED_ALL_KEY,
  excludedRecordIds,
  linearOriginCoefficients,
  isDerivedFactor,
  explicitMemberIds,
  factorTargetCurrencies,
  lastDayOfMonth,
  monthPeriod,
  parseCompEntryInputs,
  parseCompPlanConfig,
  planCoversMonth,
  vigenciaLabel,
  resolveCommissionTiers,
  resolveOperationMembers,
  roundMoney,
  selectCommissionTier,
  type CompCommissionBlock,
  type CompPlanConfig,
} from "@/lib/comp/model";

// Helpers de montagem de tokens (mesmo shape do construtor de botões).
const f = (...tokens: FormulaToken[]): Formula => ({ tokens });
const ref = (r: string): FormulaToken => ({ kind: "field", ref: r });
const num = (v: number): FormulaToken => ({ kind: "const", value: v });
const op = (o: "+" | "-" | "*" | "/"): FormulaToken => ({ kind: "op", op: o });

const aggFormula = f(ref("agg:sum:value"));

function makeConfig(over: Partial<CompPlanConfig> = {}): CompPlanConfig {
  return {
    v: 1,
    factors: [
      {
        id: "f_a",
        label: "Vendas",
        weightPct: 60,
        metricKey: "comp_vendas",
        money: true,
        formula: aggFormula,
        sources: [],
      },
      {
        id: "f_b",
        label: "Reuniões",
        weightPct: 40,
        metricKey: "comp_reunioes",
        money: false,
        formula: aggFormula,
        sources: ["negocios"],
        capPct: 120,
        floorPct: 0,
      },
    ],
    ...over,
  };
}

const emptyInputs = () => parseCompEntryInputs({});

// Gatilho = atingimento de Reuniões (f_b); base = realizado de Vendas (f_a).
function commBlock(over: Partial<CompCommissionBlock> = {}): CompCommissionBlock {
  return {
    id: "comissao",
    triggerFactorId: "f_b",
    basisKind: "factor",
    basisFactorId: "f_a",
    tierBy: "attainment",
    kind: "pct",
    tiers: [
      { fromPct: 50, ratePct: 1 },
      { fromPct: 80, ratePct: 3 },
      { fromPct: 100, ratePct: 5 },
    ],
    ...over,
  };
}

function withCommission(
  over: Partial<CompCommissionBlock> = {},
  cfgOver: Partial<CompPlanConfig> = {}
): CompPlanConfig {
  return makeConfig({ commissions: [commBlock(over)], ...cfgOver });
}

const reparse = (cfg: CompPlanConfig) =>
  parseCompPlanConfig(JSON.parse(JSON.stringify(cfg)));

describe("parseCompPlanConfig (fail-closed)", () => {
  it("aceita config válido e aplica defaults (money=true)", () => {
    const raw = JSON.parse(JSON.stringify(makeConfig()));
    delete raw.factors[0].money;
    const parsed = parseCompPlanConfig(raw);
    expect(parsed).not.toBeNull();
    expect(parsed!.factors[0].money).toBe(true);
    expect(parsed!.factors[1].capPct).toBe(120);
  });

  it("rejeita v errado, fator inválido e ids duplicados", () => {
    expect(parseCompPlanConfig({ v: 2, factors: [] })).toBeNull();
    expect(parseCompPlanConfig({ v: 1 })).toBeNull();
    const semId = makeConfig();
    (semId.factors[0] as { id: string }).id = "";
    expect(parseCompPlanConfig(JSON.parse(JSON.stringify(semId)))).toBeNull();
    const dup = makeConfig();
    dup.factors[1].id = "f_a";
    expect(parseCompPlanConfig(JSON.parse(JSON.stringify(dup)))).toBeNull();
    const pesoRuim = makeConfig();
    (pesoRuim.factors[0] as { weightPct: unknown }).weightPct = "60";
    expect(parseCompPlanConfig(JSON.parse(JSON.stringify(pesoRuim)))).toBeNull();
  });

  it("rejeita floor > cap e fórmula sem tokens", () => {
    const invertido = makeConfig();
    invertido.factors[1].capPct = 50;
    invertido.factors[1].floorPct = 80;
    expect(parseCompPlanConfig(JSON.parse(JSON.stringify(invertido)))).toBeNull();
    const semFormula = makeConfig();
    (semFormula.factors[0] as { formula: unknown }).formula = { tokens: [] };
    expect(parseCompPlanConfig(JSON.parse(JSON.stringify(semFormula)))).toBeNull();
  });

  it("rejeita totalFormula acima do teto de tokens", () => {
    const tokens = Array.from(
      { length: MAX_TOTAL_FORMULA_TOKENS + 1 },
      () => num(1)
    );
    const cfg = { ...makeConfig(), totalFormula: { tokens } };
    expect(parseCompPlanConfig(JSON.parse(JSON.stringify(cfg)))).toBeNull();
  });

  it("memberTeams: equipe por líder preservada; entrada vazia descartada", () => {
    const cfg = makeConfig();
    (cfg.factors[0] as { memberTeams?: unknown }).memberTeams = {
      lider: ["a", "b"],
      // Lista vazia = "sem equipe": descartada, nunca gravada como [] (lista
      // vazia lida como config foi o que deixou o detailGrouping inerte).
      semEquipe: [],
      // O próprio líder e duplicatas somem — já entram sempre no filtro.
      outro: ["outro", "c", "c"],
    };
    const parsed = reparse(cfg);
    expect(parsed).not.toBeNull();
    expect(parsed!.factors[0].memberTeams).toEqual({
      lider: ["a", "b"],
      outro: ["c"],
    });
    // Sem a chave, o fator segue sem equipe (retrocompat).
    expect(reparse(makeConfig())!.factors[0].memberTeams).toBeUndefined();
  });

  it("memberTeams: sujeira derruba o config inteiro (fail-closed)", () => {
    const naoObjeto = makeConfig();
    (naoObjeto.factors[0] as { memberTeams?: unknown }).memberTeams = ["a"];
    expect(reparse(naoObjeto)).toBeNull();

    const valorNaoArray = makeConfig();
    (valorNaoArray.factors[0] as { memberTeams?: unknown }).memberTeams = {
      lider: "a",
    };
    expect(reparse(valorNaoArray)).toBeNull();

    const idVazio = makeConfig();
    (idVazio.factors[0] as { memberTeams?: unknown }).memberTeams = {
      lider: ["a", ""],
    };
    expect(reparse(idVazio)).toBeNull();
  });

  // v1.8 (28/09/2026): critério de crédito por membro.
  it("memberCredit: modos válidos preservados; mapa vazio descartado", () => {
    const cfg = makeConfig();
    (cfg.factors[0] as { memberCredit?: unknown }).memberCredit = {
      gestor: "all",
      lider: "own_and_unassigned",
      sdr: "unassigned",
    };
    expect(reparse(cfg)!.factors[0].memberCredit).toEqual({
      gestor: "all",
      lider: "own_and_unassigned",
      sdr: "unassigned",
    });
    const vazio = makeConfig();
    (vazio.factors[0] as { memberCredit?: unknown }).memberCredit = {};
    expect(reparse(vazio)!.factors[0].memberCredit).toBeUndefined();
    expect(reparse(makeConfig())!.factors[0].memberCredit).toBeUndefined();
  });

  it("memberCredit: modo desconhecido ou forma errada derruba o config", () => {
    const modoRuim = makeConfig();
    (modoRuim.factors[0] as { memberCredit?: unknown }).memberCredit = {
      gestor: "tudo",
    };
    expect(reparse(modoRuim)).toBeNull();
    const naoObjeto = makeConfig();
    (naoObjeto.factors[0] as { memberCredit?: unknown }).memberCredit = ["all"];
    expect(reparse(naoObjeto)).toBeNull();
    // "own" é a AUSÊNCIA — nunca é gravado, então gravado é sujeira.
    const own = makeConfig();
    (own.factors[0] as { memberCredit?: unknown }).memberCredit = { a: "own" };
    expect(reparse(own)).toBeNull();
  });

  it("comissão: aceita bloco válido (memberTiers preservado) e segue sem ele", () => {
    const parsed = reparse(
      withCommission({ memberTiers: { r1: [{ fromPct: 0, ratePct: 10 }] } })
    );
    expect(parsed).not.toBeNull();
    expect(parsed!.commissions![0].triggerFactorId).toBe("f_b");
    expect(parsed!.commissions![0].tiers).toHaveLength(3);
    expect(parsed!.commissions![0].memberTiers).toEqual({
      r1: [{ fromPct: 0, ratePct: 10 }],
    });
    // Retrocompat: config sem o bloco parseia e fica sem commissions.
    expect(reparse(makeConfig())!.commissions).toBeUndefined();
  });

  it("LEGADO `commission` (objeto) normaliza p/ UM bloco canônico id 'comissao'", () => {
    const raw = JSON.parse(JSON.stringify(makeConfig())) as Record<string, unknown>;
    raw.commission = {
      triggerFactorId: "f_b",
      basisKind: "factor",
      basisFactorId: "f_a",
      tiers: [
        { fromPct: 50, ratePct: 1 },
        { fromPct: 80, ratePct: 3 },
      ],
      memberTiers: { r1: [{ fromPct: 0, ratePct: 10 }] },
    };
    const parsed = parseCompPlanConfig(raw);
    expect(parsed).not.toBeNull();
    // Objeto EXATO pinado: kind/tierBy explícitos, id forçado, sem chave legado.
    expect(parsed!.commissions).toEqual([
      {
        id: "comissao",
        triggerFactorId: "f_b",
        basisKind: "factor",
        tierBy: "attainment",
        kind: "pct",
        basisFactorId: "f_a",
        tiers: [
          { fromPct: 50, ratePct: 1 },
          { fromPct: 80, ratePct: 3 },
        ],
        memberTiers: { r1: [{ fromPct: 0, ratePct: 10 }] },
      },
    ]);
    expect("commission" in parsed!).toBe(false);
    // `commissions` presente tem precedência — o legado é ignorado.
    raw.commissions = [
      JSON.parse(JSON.stringify(commBlock({ id: "b1", tiers: [{ fromPct: 0, ratePct: 2 }] }))),
    ];
    expect(parseCompPlanConfig(raw)!.commissions![0].id).toBe("b1");
  });

  it("comissão: rejeita gatilho/base fantasmas, basisKind inválido e factor sem base", () => {
    expect(reparse(withCommission({ triggerFactorId: "f_x" }))).toBeNull();
    expect(reparse(withCommission({ basisFactorId: "f_x" }))).toBeNull();
    expect(
      reparse(
        withCommission({ basisKind: "pct" as unknown as "base" })
      )
    ).toBeNull();
    const semBase = withCommission();
    delete semBase.commissions![0].basisFactorId;
    expect(reparse(semBase)).toBeNull();
    // basisKind "base" dispensa basisFactorId.
    const base = withCommission({ basisKind: "base" });
    delete base.commissions![0].basisFactorId;
    expect(reparse(base)).not.toBeNull();
  });

  it("comissão: rejeita kind/tierBy inválidos, id vazio/duplicado e >6 blocos", () => {
    expect(reparse(withCommission({ kind: "x" as unknown as "pct" }))).toBeNull();
    expect(
      reparse(withCommission({ tierBy: "volume" as unknown as "realized" }))
    ).toBeNull();
    expect(reparse(withCommission({ id: "" }))).toBeNull();
    expect(
      reparse(
        makeConfig({ commissions: [commBlock(), commBlock()] })
      )
    ).toBeNull();
    const demais = Array.from({ length: MAX_COMMISSION_BLOCKS + 1 }, (_, i) =>
      commBlock({ id: `b${i}` })
    );
    expect(reparse(makeConfig({ commissions: demais }))).toBeNull();
  });

  it("comissão: coluna de valor por kind — pct exige ratePct; flat/per_unit exigem amount; per_unit exige fator-base", () => {
    // pct sem ratePct (faixa com amount) ⇒ null.
    expect(
      reparse(
        withCommission({ tiers: [{ fromPct: 0, amount: 10 } as never] })
      )
    ).toBeNull();
    // flat sem amount ⇒ null; com amount ⇒ ok (basisKind "base" permitido).
    expect(
      reparse(
        withCommission({ kind: "flat", tiers: [{ fromPct: 50, ratePct: 1 } as never] })
      )
    ).toBeNull();
    const flatOk = reparse(
      withCommission({
        kind: "flat",
        basisKind: "base",
        basisFactorId: undefined,
        tiers: [{ fromPct: 50, amount: 500 }],
      })
    );
    expect(flatOk!.commissions![0].tiers).toEqual([{ fromPct: 50, amount: 500 }]);
    // per_unit com basisKind "base" ⇒ null (sem fator não há "unidade").
    expect(
      reparse(
        withCommission({
          kind: "per_unit",
          basisKind: "base",
          basisFactorId: undefined,
          tiers: [{ fromPct: 0, amount: 10 }],
        })
      )
    ).toBeNull();
    // memberTiers segue o kind do bloco.
    expect(
      reparse(
        withCommission({
          kind: "flat",
          tiers: [{ fromPct: 50, amount: 500 }],
          memberTiers: { r1: [{ fromPct: 0, ratePct: 1 } as never] },
        })
      )
    ).toBeNull();
  });

  it("fator: memberField/defaultTarget/targetCurrency validados e preservados; presetKey idem", () => {
    const cfg = makeConfig({ presetKey: "rv_ae_closer" });
    cfg.factors[0].memberField = "custom:sdr_reuniao";
    cfg.factors[0].defaultTarget = 35000;
    cfg.factors[0].targetCurrency = "USD";
    const parsed = reparse(cfg);
    expect(parsed!.factors[0].memberField).toBe("custom:sdr_reuniao");
    expect(parsed!.factors[0].defaultTarget).toBe(35000);
    expect(parsed!.factors[0].targetCurrency).toBe("USD");
    expect(parsed!.presetKey).toBe("rv_ae_closer");
    // Inválidos derrubam o config inteiro (fail-closed).
    const mfVazio = makeConfig();
    (mfVazio.factors[0] as { memberField?: unknown }).memberField = "";
    expect(reparse(mfVazio)).toBeNull();
    const alvoNeg = makeConfig();
    alvoNeg.factors[0].defaultTarget = -1;
    expect(reparse(alvoNeg)).toBeNull();
    const moedaRuim = makeConfig();
    (moedaRuim.factors[0] as { targetCurrency?: unknown }).targetCurrency = "usd";
    expect(reparse(moedaRuim)).toBeNull();
    const pkVazio = makeConfig({ presetKey: "" as unknown as string });
    expect(reparse(pkVazio)).toBeNull();
  });

  it("detailGrouping sobrevive ao round-trip (senão o save do editor o apagaria)", () => {
    const cfg = makeConfig({
      detailGrouping: {
        byFactor: { f_a: { into: "sum:value", folded: ["count:*", "count:*"] } },
      },
    });
    const parsed = reparse(cfg);
    // Chave duplicada colapsa; a config chega inteira do outro lado do parse.
    expect(parsed!.detailGrouping).toEqual({
      byFactor: { f_a: { into: "sum:value", folded: ["count:*"] } },
    });
  });

  it("detailGrouping é LENIENTE: sujeira some, o resto do config segue vivo", () => {
    const parsed = parseCompPlanConfig({
      ...JSON.parse(JSON.stringify(makeConfig())),
      detailGrouping: {
        byFactor: {
          f_a: { into: "sum:value", folded: ["count:*", "", 7] },
          f_fantasma: { into: "sum:value", folded: ["count:*"] }, // fator inexistente
          f_b: { into: "", folded: ["x"] }, // principal vazio
        },
      },
    });
    expect(parsed).not.toBeNull();
    expect(parsed!.detailGrouping).toEqual({
      byFactor: { f_a: { into: "sum:value", folded: ["count:*"] } },
    });
  });

  it("entrada sem nada dobrado CAI: era a lista vazia que inertizava a engrenagem", () => {
    const semDobrado = parseCompPlanConfig({
      ...JSON.parse(JSON.stringify(makeConfig())),
      detailGrouping: {
        byFactor: {
          // folded vazio, e folded == into (dobrar em si mesmo não existe).
          f_a: { into: "sum:value", folded: [] },
          f_b: { into: "sum:value", folded: ["sum:value"] },
        },
      },
    });
    expect(semDobrado).not.toBeNull();
    expect("detailGrouping" in semDobrado!).toBe(false);
  });

  it("separateByFactor LEGADO é preservado só-leitura (conversão é no engine)", () => {
    const parsed = parseCompPlanConfig({
      ...JSON.parse(JSON.stringify(makeConfig())),
      detailGrouping: { separateByFactor: { f_a: ["sum:value"], f_orfao: ["x"] } },
    });
    expect(parsed!.detailGrouping).toEqual({
      byFactor: {},
      separateByFactor: { f_a: ["sum:value"] },
    });
    // Shape novo do mesmo fator vence o legado.
    const ambos = parseCompPlanConfig({
      ...JSON.parse(JSON.stringify(makeConfig())),
      detailGrouping: {
        byFactor: { f_a: { into: "count:*", folded: ["sum:value"] } },
        separateByFactor: { f_a: ["sum:value"] },
      },
    });
    expect(ambos!.detailGrouping).toEqual({
      byFactor: { f_a: { into: "count:*", folded: ["sum:value"] } },
    });
  });

  it("apuracao: preserva mes_anterior, normaliza mes_corrente p/ ausência e rejeita inválido", () => {
    const anterior = reparse(makeConfig({ apuracao: "mes_anterior" }));
    expect(anterior!.apuracao).toBe("mes_anterior");
    const corrente = parseCompPlanConfig({
      ...JSON.parse(JSON.stringify(makeConfig())),
      apuracao: "mes_corrente",
    });
    expect(corrente).not.toBeNull();
    expect("apuracao" in corrente!).toBe(false);
    expect(
      parseCompPlanConfig({
        ...JSON.parse(JSON.stringify(makeConfig())),
        apuracao: "trimestre",
      })
    ).toBeNull();
  });

  it("comissão: rejeita faixas vazias/desordenadas/duplicadas/negativas e acima do teto", () => {
    expect(reparse(withCommission({ tiers: [] }))).toBeNull();
    expect(
      reparse(
        withCommission({
          tiers: [
            { fromPct: 80, ratePct: 3 },
            { fromPct: 50, ratePct: 1 },
          ],
        })
      )
    ).toBeNull();
    expect(
      reparse(
        withCommission({
          tiers: [
            { fromPct: 80, ratePct: 3 },
            { fromPct: 80, ratePct: 5 },
          ],
        })
      )
    ).toBeNull();
    expect(
      reparse(withCommission({ tiers: [{ fromPct: -1, ratePct: 3 }] }))
    ).toBeNull();
    expect(
      reparse(withCommission({ tiers: [{ fromPct: 0, ratePct: -3 }] }))
    ).toBeNull();
    const demais = Array.from({ length: MAX_COMMISSION_TIERS + 1 }, (_, i) => ({
      fromPct: i * 10,
      ratePct: 1,
    }));
    expect(reparse(withCommission({ tiers: demais }))).toBeNull();
    // memberTiers com tabela inválida derruba o config inteiro (fail-closed).
    expect(
      reparse(withCommission({ memberTiers: { r1: [] } }))
    ).toBeNull();
  });
});

describe("factor.filters (recorte do fator)", () => {
  const withFilters = (filters: unknown) => {
    const raw = JSON.parse(JSON.stringify(makeConfig())) as {
      factors: Record<string, unknown>[];
    };
    raw.factors[0].filters = filters;
    return parseCompPlanConfig(raw);
  };

  it("aceita os 10 operadores de UI e faz round-trip estável", () => {
    const filters = [
      { field: "stage", op: "eq", value: "Lead Qualificado" },
      { field: "stage", op: "neq", value: "Perdido" },
      { field: "title", op: "ilike", value: "demo" },
      { field: "value", op: "gt", value: 10 },
      { field: "value", op: "gte", value: 10 },
      { field: "value", op: "lt", value: 10 },
      { field: "value", op: "lte", value: 10 },
      { field: "custom:fonte", op: "in", value: ["Inbound", "Outbound"] },
      { field: "custom:sdr_reuniao", op: "not_null" },
      { field: "custom:obs", op: "is_null" },
    ];
    const parsed = withFilters(filters);
    expect(parsed).not.toBeNull();
    expect(parsed!.factors[0].filters).toEqual(filters);
    expect(reparse(parsed!)!.factors[0].filters).toEqual(filters);
  });

  it("normaliza: op sem valor perde o valor; `in` string legada e escalares viram array de strings", () => {
    const parsed = withFilters([
      { field: "custom:x", op: "is_null", value: "lixo" },
      { field: "custom:fonte", op: "in", value: "Inbound, Outro" },
      { field: "custom:n", op: "in", value: [1, true, " a "] },
    ]);
    expect(parsed!.factors[0].filters).toEqual([
      { field: "custom:x", op: "is_null" },
      { field: "custom:fonte", op: "in", value: ["Inbound", "Outro"] },
      { field: "custom:n", op: "in", value: ["1", "true", "a"] },
    ]);
  });

  it("descarta `sources` por-filtro (o universo da consulta é factor.sources)", () => {
    const parsed = withFilters([
      { field: "stage", op: "eq", value: "X", sources: ["leads"] },
    ]);
    expect(parsed!.factors[0].filters).toEqual([
      { field: "stage", op: "eq", value: "X" },
    ]);
  });

  it("rejeita op desconhecido/interno, valor inválido e shapes quebrados (fail-closed)", () => {
    expect(withFilters([{ field: "stage", op: "banana", value: "X" }])).toBeNull();
    // Ops internos do RPC (eq_ci/*_num) ficam FORA do recorte do fator.
    expect(withFilters([{ field: "stage", op: "eq_ci", value: "X" }])).toBeNull();
    expect(withFilters([{ field: "value", op: "gt_num", value: 1 }])).toBeNull();
    expect(withFilters([{ field: "stage", op: "eq" }])).toBeNull();
    expect(
      withFilters([{ field: "stage", op: "eq", value: { a: 1 } }])
    ).toBeNull();
    expect(withFilters([{ field: "custom:fonte", op: "in", value: [] }])).toBeNull();
    expect(
      withFilters([{ field: "custom:fonte", op: "in", value: [{}] }])
    ).toBeNull();
    expect(withFilters([{ field: "custom:fonte", op: "in", value: 7 }])).toBeNull();
    expect(withFilters([{ field: "", op: "eq", value: "X" }])).toBeNull();
    expect(withFilters(["x"])).toBeNull();
    expect(withFilters("nao-array")).toBeNull();
  });

  it("teto MAX_FACTOR_FILTERS; [] ⇒ chave omitida", () => {
    const demais = Array.from({ length: MAX_FACTOR_FILTERS + 1 }, (_, i) => ({
      field: `custom:f${i}`,
      op: "not_null",
    }));
    expect(withFilters(demais)).toBeNull();
    const vazio = withFilters([]);
    expect(vazio).not.toBeNull();
    expect(vazio!.factors[0].filters).toBeUndefined();
  });
});

describe("membros por operação (helpers puros)", () => {
  it("parse: memberOperationIds válido preservado; [] vira chave omitida; item inválido derruba", () => {
    const ok = reparse(makeConfig({ memberOperationIds: ["op1", "op2"] }));
    expect(ok!.memberOperationIds).toEqual(["op1", "op2"]);
    const vazio = reparse(makeConfig({ memberOperationIds: [] }));
    expect(vazio!.memberOperationIds).toBeUndefined();
    const invalido = makeConfig();
    (invalido as { memberOperationIds?: unknown }).memberOperationIds = ["op1", ""];
    expect(reparse(invalido)).toBeNull();
  });

  it("resolveOperationMembers: ordem do config, dedup, operação ausente contribui zero", () => {
    const map = { op1: ["r2", "r1"], op2: ["r1", "r3"] };
    expect(resolveOperationMembers(["op1", "op2"], map)).toEqual(["r2", "r1", "r3"]);
    expect(resolveOperationMembers(["op9"], map)).toEqual([]);
    expect(resolveOperationMembers(undefined, map)).toEqual([]);
  });

  it("explicitMemberIds: null só com AMBOS vazios; operações presentes nunca caem no 'todos'", () => {
    expect(explicitMemberIds(makeConfig(), [])).toBeNull();
    // Manual apenas.
    expect(
      explicitMemberIds(makeConfig({ memberIds: ["r1"] }), [])
    ).toEqual(["r1"]);
    // Manual ∪ operações, ordem manual primeiro, dedup.
    expect(
      explicitMemberIds(
        makeConfig({ memberIds: ["r1"], memberOperationIds: ["op1"] }),
        ["r2", "r1"]
      )
    ).toEqual(["r1", "r2"]);
    // Só operações com resolução VAZIA ⇒ [] (fail-closed), nunca null.
    expect(
      explicitMemberIds(makeConfig({ memberOperationIds: ["op1"] }), [])
    ).toEqual([]);
  });
});

describe("parseCompEntryInputs (leniente por chave)", () => {
  it("número inválido cai, o resto sobrevive", () => {
    const parsed = parseCompEntryInputs({
      overrides: {
        factors: { f_a: { payout: "abc", attainmentPct: 90 } },
        total: Infinity,
      },
      bonuses: [
        { id: "b1", label: "Campanha", amount: 500 },
        { id: "b2", label: "Quebrado", amount: "x" },
      ],
      note: "obs",
    });
    expect(parsed.overrides.factors.f_a).toEqual({ attainmentPct: 90 });
    expect(parsed.overrides.total).toBeUndefined();
    expect(parsed.bonuses).toEqual([{ id: "b1", label: "Campanha", amount: 500 }]);
    expect(parsed.note).toBe("obs");
  });

  it("overrides.commission finito sobrevive; inválido cai", () => {
    expect(
      parseCompEntryInputs({ overrides: { commission: 250.5 } }).overrides
        .commission
    ).toBe(250.5);
    expect(
      parseCompEntryInputs({ overrides: { commission: "x" } }).overrides
        .commission
    ).toBeUndefined();
  });
});

describe("computeEntry — estrutura padrão", () => {
  it("base × Σ(peso × atingimento) + bônus, arredondado a 2 casas", () => {
    const bd = computeEntry(
      makeConfig(),
      1000,
      parseCompEntryInputs({ bonuses: [{ id: "b", label: "x", amount: 100 }] }),
      { f_a: 80, f_b: 10 },
      { f_a: 100, f_b: 10 }
    );
    // f_a: 1000 × 60% × 80% = 480; f_b: 1000 × 40% × 100% = 400.
    expect(bd.byFactor.f_a.attainmentPct).toBe(80);
    expect(bd.byFactor.f_a.payout).toBe(480);
    expect(bd.byFactor.f_b.payout).toBe(400);
    expect(bd.factorsTotal).toBe(880);
    expect(bd.bonusTotal).toBe(100);
    expect(bd.total).toBe(980);
    expect(bd.weightSumPct).toBe(100);
  });

  it("precedência manual ?? calculado em cada nível; limpar restaura", () => {
    const cfg = makeConfig();
    const realized = { f_a: 80, f_b: 10 };
    const targets = { f_a: 100, f_b: 10 };
    // Override de atingimento recalcula o payout a partir dele.
    let bd = computeEntry(
      cfg,
      1000,
      parseCompEntryInputs({
        overrides: { factors: { f_a: { attainmentPct: 90 } } },
      }),
      realized,
      targets
    );
    expect(bd.byFactor.f_a.attainmentPct).toBe(90);
    expect(bd.byFactor.f_a.payout).toBe(540);
    expect(bd.byFactor.f_a.overridden.attainmentPct).toBe(true);
    // Override de payout vence o atingimento (manual é manual).
    bd = computeEntry(
      cfg,
      1000,
      parseCompEntryInputs({
        overrides: { factors: { f_a: { attainmentPct: 90, payout: 111 } } },
      }),
      realized,
      targets
    );
    expect(bd.byFactor.f_a.payout).toBe(111);
    expect(bd.total).toBe(511);
    // "Limpar" = chave ausente ⇒ volta ao calculado sem re-consulta.
    bd = computeEntry(cfg, 1000, emptyInputs(), realized, targets);
    expect(bd.byFactor.f_a.payout).toBe(480);
    expect(bd.byFactor.f_a.overridden.attainmentPct).toBe(false);
    // Override de total vence tudo.
    bd = computeEntry(
      cfg,
      1000,
      parseCompEntryInputs({ overrides: { total: 1234.5 } }),
      realized,
      targets
    );
    expect(bd.total).toBe(1234.5);
    expect(bd.totalOverridden).toBe(true);
  });

  it("cap/floor clampam só o CALCULADO; override passa verbatim", () => {
    const cfg = makeConfig();
    // f_b tem cap 120 / floor 0: realizado 20 sobre alvo 10 = 200% ⇒ 120%.
    let bd = computeEntry(cfg, 1000, emptyInputs(), { f_a: 0, f_b: 20 }, { f_a: 100, f_b: 10 });
    expect(bd.byFactor.f_b.attainmentPct).toBe(120);
    // Atingimento negativo é clampado pelo floor 0.
    bd = computeEntry(cfg, 1000, emptyInputs(), { f_a: 0, f_b: -5 }, { f_a: 100, f_b: 10 });
    expect(bd.byFactor.f_b.attainmentPct).toBe(0);
    // f_a não tem cap: 200% passa. E override manual ignora o clamp de f_b.
    bd = computeEntry(
      cfg,
      1000,
      parseCompEntryInputs({
        overrides: { factors: { f_b: { attainmentPct: 300 } } },
      }),
      { f_a: 200, f_b: 20 },
      { f_a: 100, f_b: 10 }
    );
    expect(bd.byFactor.f_a.attainmentPct).toBe(200);
    expect(bd.byFactor.f_b.attainmentPct).toBe(300);
  });

  it("alvo 0/ausente ou realizado null ⇒ atingimento null e payout 0", () => {
    const bd = computeEntry(
      makeConfig(),
      1000,
      emptyInputs(),
      { f_a: 80, f_b: null },
      { f_a: 0, f_b: 10 }
    );
    expect(bd.byFactor.f_a.attainmentPct).toBeNull();
    expect(bd.byFactor.f_a.payout).toBe(0);
    expect(bd.byFactor.f_b.attainmentPct).toBeNull();
    expect(bd.byFactor.f_b.payout).toBe(0);
    expect(bd.total).toBe(0);
  });

  it("pesos não precisam somar 100 (sem normalização silenciosa)", () => {
    const cfg = makeConfig();
    cfg.factors[0].weightPct = 70;
    cfg.factors[1].weightPct = 70;
    const bd = computeEntry(cfg, 1000, emptyInputs(), { f_a: 100, f_b: 10 }, { f_a: 100, f_b: 10 });
    expect(bd.weightSumPct).toBe(140);
    expect(bd.factorsTotal).toBe(1400);
  });
});

describe("computeEntry — fórmula livre de total", () => {
  it("compõe as variáveis EFETIVAS (override alimenta o total livre)", () => {
    // total = valor(f_a) × 2 + bônus.
    const cfg = makeConfig({
      totalFormula: f(
        ref(compFactorRef("f_a", "valor")),
        op("*"),
        num(2),
        op("+"),
        ref(COMP_BONUS_REF)
      ),
    });
    const inputs = parseCompEntryInputs({
      bonuses: [{ id: "b", label: "x", amount: 50 }],
    });
    let bd = computeEntry(cfg, 1000, inputs, { f_a: 80, f_b: 10 }, { f_a: 100, f_b: 10 });
    expect(bd.totalFromFormula).toBe(true);
    expect(bd.total).toBe(1010); // 480×2 + 50
    // Override do payout de f_a muda o total livre em sincronia.
    bd = computeEntry(
      cfg,
      1000,
      parseCompEntryInputs({
        overrides: { factors: { f_a: { payout: 100 } } },
        bonuses: [{ id: "b", label: "x", amount: 50 }],
      }),
      { f_a: 80, f_b: 10 },
      { f_a: 100, f_b: 10 }
    );
    expect(bd.total).toBe(250);
  });

  it("resultado inválido (div/0, ref ausente) ⇒ total null, nunca 0", () => {
    const cfg = makeConfig({
      totalFormula: f(ref(COMP_BASE_REF), op("/"), num(0)),
    });
    const bd = computeEntry(cfg, 1000, emptyInputs(), { f_a: 1, f_b: 1 }, { f_a: 1, f_b: 1 });
    expect(bd.total).toBeNull();
    expect(bd.totalFormulaError).toBe(true);
    // overrides.total vence até a fórmula quebrada.
    const bd2 = computeEntry(
      cfg,
      1000,
      parseCompEntryInputs({ overrides: { total: 700 } }),
      { f_a: 1, f_b: 1 },
      { f_a: 1, f_b: 1 }
    );
    expect(bd2.total).toBe(700);
  });

  it("comp:fatores e comp:base entram no contexto", () => {
    const cfg = makeConfig({
      totalFormula: f(
        ref(COMP_FACTORS_REF),
        op("+"),
        ref(COMP_BASE_REF),
        op("*"),
        num(0.1)
      ),
    });
    const bd = computeEntry(cfg, 1000, emptyInputs(), { f_a: 80, f_b: 10 }, { f_a: 100, f_b: 10 });
    expect(bd.total).toBe(980); // 880 + 100
  });
});

describe("comissão por faixas", () => {
  // Cenário base: alvo de f_b (qtd) = 10; alvo de f_a (valor) = 100000.
  const realized = { f_a: 50000, f_b: 9 };
  const targets = { f_a: 100000, f_b: 10 };

  it("selectCommissionTier: maior >= vence; limiar exato entra; abaixo/null ⇒ null", () => {
    const tiers = commBlock().tiers;
    expect(selectCommissionTier(tiers, 90)?.ratePct).toBe(3);
    expect(selectCommissionTier(tiers, 100)?.ratePct).toBe(5);
    expect(selectCommissionTier(tiers, 250)?.ratePct).toBe(5);
    expect(selectCommissionTier(tiers, 50)?.ratePct).toBe(1);
    expect(selectCommissionTier(tiers, 49)).toBeNull();
    expect(selectCommissionTier(tiers, null)).toBeNull();
  });

  it("resolveCommissionTiers: membro > plano; sem override ⇒ tabela do bloco", () => {
    const block = commBlock({
      memberTiers: { r1: [{ fromPct: 0, ratePct: 10 }] },
    });
    expect(resolveCommissionTiers(block, "r1")[0].ratePct).toBe(10);
    expect(resolveCommissionTiers(block, "r2")).toBe(block.tiers);
    expect(resolveCommissionTiers(block)).toBe(block.tiers);
  });

  it("base 'factor': % da faixa sobre o realizado EFETIVO; total soma no modo estruturado", () => {
    const bd = computeEntry(withCommission(), 1000, emptyInputs(), realized, targets);
    // f_b ating. 90% ⇒ faixa >= 80 ⇒ 3% de 50000 = 1500.
    expect(bd.commission).not.toBeNull();
    expect(bd.commission!.tier?.ratePct).toBe(3);
    expect(bd.commission!.triggerAttainmentPct).toBe(90);
    expect(bd.commission!.value).toBe(1500);
    // Memória de cálculo derivada no bloco (basis = realizado do fator-base).
    expect(bd.commissionBlocks[0].basis).toBe(50000);
    expect(bd.commissionBlocks[0].basisLabel).toBe("Vendas");
    expect(bd.commissionBlocks[0].basisMoney).toBe(true);
    expect(bd.commissionBlocks[0].triggerLabel).toBe("Reuniões");
    expect(bd.commissionBlocks[0].triggerMoney).toBe(false); // tierBy attainment
    expect(bd.commissionBlocks[0].memberTiersApplied).toBe(false);
    // f_a: 1000×60%×50% = 300; f_b: 1000×40%×90% = 360.
    expect(bd.factorsTotal).toBe(660);
    expect(bd.total).toBe(2160);
    // Override do realizado da BASE muda a comissão em sincronia (efetivo).
    const bd2 = computeEntry(
      withCommission(),
      1000,
      parseCompEntryInputs({
        overrides: { factors: { f_a: { realized: 80000 } } },
      }),
      realized,
      targets
    );
    expect(bd2.commission!.value).toBe(2400);
  });

  it("base 'base': % sobre a base variável; sem plano de comissão ⇒ breakdown null", () => {
    const cfg = withCommission({ basisKind: "base" });
    delete cfg.commissions![0].basisFactorId;
    const bd = computeEntry(cfg, 1000, emptyInputs(), realized, targets);
    expect(bd.commission!.value).toBe(30); // 3% de 1000
    expect(bd.commissionBlocks[0].basis).toBe(1000);
    expect(bd.commissionBlocks[0].basisLabel).toBe("Base variável");
    expect(bd.commissionBlocks[0].basisMoney).toBe(true);
    const sem = computeEntry(makeConfig(), 1000, emptyInputs(), realized, targets);
    expect(sem.commission).toBeNull();
    expect(sem.commissionBlocks).toEqual([]);
  });

  it("kind 'flat': R$ fixo da faixa de atingimento; nenhuma faixa ⇒ 0 (nunca fabricar)", () => {
    // Meta de reuniões 10: faixas 50→500, 75→750, 100→1000, 120→1500.
    const cfg = withCommission({
      kind: "flat",
      basisKind: "base",
      basisFactorId: undefined,
      tiers: [
        { fromPct: 50, amount: 500 },
        { fromPct: 75, amount: 750 },
        { fromPct: 100, amount: 1000 },
        { fromPct: 120, amount: 1500 },
      ],
    });
    // 9/10 = 90% ⇒ faixa 75 ⇒ R$750, independente da base.
    let bd = computeEntry(cfg, 0, emptyInputs(), realized, targets);
    expect(bd.commission!.value).toBe(750);
    // flat não multiplica nada ⇒ memória sem basis (emitir seria memória falsa).
    expect(bd.commissionBlocks[0].basis).toBeNull();
    expect(bd.commissionBlocks[0].basisLabel).toBeNull();
    expect(bd.commissionBlocks[0].basisMoney).toBe(false);
    // 12/10 = 120% ⇒ R$1500 (limiar exato entra).
    bd = computeEntry(cfg, 0, emptyInputs(), { f_a: 0, f_b: 12 }, targets);
    expect(bd.commission!.value).toBe(1500);
    // 4/10 = 40% < 50 ⇒ nenhuma faixa ⇒ 0.
    bd = computeEntry(cfg, 0, emptyInputs(), { f_a: 0, f_b: 4 }, targets);
    expect(bd.commission!.value).toBe(0);
    expect(bd.commissionBlocks[0].tier).toBeNull();
  });

  it("kind 'per_unit' + tierBy 'realized': R$/unidade escolhido pelo volume absoluto", () => {
    // Prêmio por reunião do SDR Inbound: 0→10, 26→12,50, 50→15, 60→17,50.
    const cfg = withCommission({
      kind: "per_unit",
      tierBy: "realized",
      triggerFactorId: "f_b",
      basisKind: "factor",
      basisFactorId: "f_b",
      tiers: [
        { fromPct: 0, amount: 10 },
        { fromPct: 26, amount: 12.5 },
        { fromPct: 50, amount: 15 },
        { fromPct: 60, amount: 17.5 },
      ],
    });
    // 9 reuniões ⇒ faixa 0 ⇒ 9 × 10 = 90 (alvo NEM é usado na seleção).
    let bd = computeEntry(cfg, 0, emptyInputs(), { f_a: 0, f_b: 9 }, {});
    expect(bd.commission!.value).toBe(90);
    // 30 reuniões ⇒ faixa 26 ⇒ 30 × 12,50 = 375 (lookup, não marginal).
    bd = computeEntry(cfg, 0, emptyInputs(), { f_a: 0, f_b: 30 }, {});
    expect(bd.commission!.value).toBe(375);
    expect(bd.commissionBlocks[0].triggerValue).toBe(30);
    expect(bd.commissionBlocks[0].tierBy).toBe("realized");
    expect(bd.commissionBlocks[0].basis).toBe(30);
    expect(bd.commissionBlocks[0].basisLabel).toBe("Reuniões");
    expect(bd.commissionBlocks[0].basisMoney).toBe(false);
    expect(bd.commissionBlocks[0].triggerMoney).toBe(false); // f_b não é money
    // Realizado null ⇒ nenhuma faixa ⇒ 0.
    bd = computeEntry(cfg, 0, emptyInputs(), { f_a: 0, f_b: null }, {});
    expect(bd.commission!.value).toBe(0);
    // tierBy 'realized' com override de realizado usa o EFETIVO.
    bd = computeEntry(
      cfg,
      0,
      parseCompEntryInputs({ overrides: { factors: { f_b: { realized: 61 } } } }),
      { f_a: 0, f_b: 30 },
      {}
    );
    expect(bd.commission!.value).toBe(roundMoney(61 * 17.5));
  });

  it("multi-bloco: soma no agregado; tier agregado só com bloco único; override é da SOMA", () => {
    const cfg = makeConfig({
      commissions: [
        commBlock({
          id: "perc",
          label: "% valor",
          tierBy: "realized",
          triggerFactorId: "f_a",
          tiers: [{ fromPct: 0, ratePct: 20 }],
        }),
        commBlock({
          id: "premio",
          kind: "flat",
          basisKind: "base",
          basisFactorId: undefined,
          tiers: [{ fromPct: 50, amount: 500 }],
        }),
      ],
    });
    // Bloco 1: 20% de 50000 = 10000; bloco 2: 90% ⇒ 500.
    let bd = computeEntry(cfg, 0, emptyInputs(), realized, targets);
    expect(bd.commissionBlocks.map((b) => b.value)).toEqual([10000, 500]);
    expect(bd.commission!.value).toBe(10500);
    expect(bd.commission!.tier).toBeNull(); // multi-bloco: detalhe fica nos blocos
    expect(bd.commission!.triggerAttainmentPct).toBeNull();
    expect(bd.commissionBlocks[0].label).toBe("% valor");
    // Override da SOMA vence; blocos seguem exibindo o calculado; limpar restaura.
    bd = computeEntry(
      cfg,
      0,
      parseCompEntryInputs({ overrides: { commission: 42 } }),
      realized,
      targets
    );
    expect(bd.commission!.value).toBe(42);
    expect(bd.commission!.overridden).toBe(true);
    expect(bd.commissionBlocks.map((b) => b.value)).toEqual([10000, 500]);
    bd = computeEntry(cfg, 0, emptyInputs(), realized, targets);
    expect(bd.commission!.value).toBe(10500);
    // memberTiers por BLOCO: zera só o bloco do membro.
    const cfg2 = makeConfig({
      commissions: [
        commBlock({
          id: "perc",
          tierBy: "realized",
          triggerFactorId: "f_a",
          tiers: [{ fromPct: 0, ratePct: 20 }],
          memberTiers: { r9: [{ fromPct: 0, ratePct: 0 }] },
        }),
        commBlock({
          id: "premio",
          kind: "flat",
          basisKind: "base",
          basisFactorId: undefined,
          tiers: [{ fromPct: 50, amount: 500 }],
        }),
      ],
    });
    bd = computeEntry(cfg2, 0, emptyInputs(), realized, targets, "r9");
    expect(bd.commissionBlocks.map((b) => b.value)).toEqual([0, 500]);
    expect(bd.commission!.value).toBe(500);
    // memberTiersApplied só no bloco que tem tabela do membro.
    expect(bd.commissionBlocks[0].memberTiersApplied).toBe(true);
    expect(bd.commissionBlocks[1].memberTiersApplied).toBe(false);
    // tierBy realized com fator gatilho money ⇒ triggerMoney (limiar em R$).
    expect(bd.commissionBlocks[0].triggerMoney).toBe(true); // f_a é money
  });

  it("gatilho sem atingimento ou abaixo da menor faixa ⇒ 0 com tier null", () => {
    // Alvo do gatilho ausente ⇒ ating. null.
    let bd = computeEntry(withCommission(), 1000, emptyInputs(), realized, {
      f_a: 100000,
    });
    expect(bd.commission!.tier).toBeNull();
    expect(bd.commission!.value).toBe(0);
    // Ating. 40% < menor faixa (50).
    bd = computeEntry(
      withCommission(),
      1000,
      emptyInputs(),
      { f_a: 50000, f_b: 4 },
      targets
    );
    expect(bd.commission!.tier).toBeNull();
    expect(bd.commission!.value).toBe(0);
    expect(bd.total).toBe(bd.factorsTotal);
  });

  it("override de ating. do gatilho muda a faixa; cap do gatilho limita a seleção", () => {
    // Override manual de 100% no gatilho sobe para a faixa de 5%.
    const bd = computeEntry(
      withCommission(),
      1000,
      parseCompEntryInputs({
        overrides: { factors: { f_b: { attainmentPct: 100 } } },
      }),
      realized,
      targets
    );
    expect(bd.commission!.tier?.ratePct).toBe(5);
    // Sem override, realizado 20/10 = 200% clampado no cap 120 ⇒ faixa 100.
    const bd2 = computeEntry(
      withCommission(),
      1000,
      emptyInputs(),
      { f_a: 50000, f_b: 20 },
      targets
    );
    expect(bd2.commission!.triggerAttainmentPct).toBe(120);
    expect(bd2.commission!.tier?.ratePct).toBe(5);
  });

  it("overrides.commission vence o calculado; limpar restaura; memberTiers seleciona por membro", () => {
    const cfg = withCommission({
      memberTiers: { r1: [{ fromPct: 0, ratePct: 10 }] },
    });
    let bd = computeEntry(
      cfg,
      1000,
      parseCompEntryInputs({ overrides: { commission: 42 } }),
      realized,
      targets,
      "r1"
    );
    expect(bd.commission!.value).toBe(42);
    expect(bd.commission!.overridden).toBe(true);
    // Limpar (chave ausente) volta ao calculado — pela tabela do MEMBRO (10%).
    bd = computeEntry(cfg, 1000, emptyInputs(), realized, targets, "r1");
    expect(bd.commission!.value).toBe(5000);
    expect(bd.commission!.overridden).toBe(false);
    // Membro sem override usa a tabela do plano (3%).
    bd = computeEntry(cfg, 1000, emptyInputs(), realized, targets, "r2");
    expect(bd.commission!.value).toBe(1500);
    // Sem memberId (call sites legados) idem.
    bd = computeEntry(cfg, 1000, emptyInputs(), realized, targets);
    expect(bd.commission!.value).toBe(1500);
  });

  it("modo fórmula: comp:comissao compõe explicitamente (sem soma automática)", () => {
    const cfg = withCommission(
      {},
      {
        totalFormula: f(
          ref(COMP_COMMISSION_REF),
          op("+"),
          ref(COMP_BONUS_REF)
        ),
      }
    );
    const bd = computeEntry(
      cfg,
      1000,
      parseCompEntryInputs({ bonuses: [{ id: "b", label: "x", amount: 50 }] }),
      realized,
      targets
    );
    // Só comissão + bônus — os 660 de fatores NÃO entram sozinhos.
    expect(bd.total).toBe(1550);
    expect(bd.totalFromFormula).toBe(true);
  });
});

describe("alvo padrão e moeda do alvo", () => {
  it("defaultTarget: fallback quando não há goal; linha de goals vence; targetSource marca a origem", () => {
    const cfg = makeConfig();
    cfg.factors[0].defaultTarget = 35000;
    // Sem goal ⇒ usa o padrão do plano.
    let bd = computeEntry(cfg, 1000, emptyInputs(), { f_a: 17500, f_b: 10 }, { f_b: 10 });
    expect(bd.byFactor.f_a.target).toBe(35000);
    expect(bd.byFactor.f_a.targetSource).toBe("default");
    expect(bd.byFactor.f_a.attainmentPct).toBe(50);
    // Goal presente vence o padrão (célula digitada = override durável).
    bd = computeEntry(cfg, 1000, emptyInputs(), { f_a: 17500, f_b: 10 }, { f_a: 17500, f_b: 10 });
    expect(bd.byFactor.f_a.target).toBe(17500);
    expect(bd.byFactor.f_a.targetSource).toBe("goal");
    expect(bd.byFactor.f_a.attainmentPct).toBe(100);
    // Sem goal e sem padrão ⇒ sem alvo (null), atingimento null.
    bd = computeEntry(cfg, 1000, emptyInputs(), { f_a: 17500, f_b: 10 }, { f_a: null, f_b: 10 });
    expect(bd.byFactor.f_b.targetSource).toBe("goal");
    expect(bd.byFactor.f_a.targetSource).toBe("default");
    const semNada = computeEntry(makeConfig(), 1000, emptyInputs(), { f_a: 1, f_b: 1 }, {});
    expect(semNada.byFactor.f_a.target).toBeNull();
    expect(semNada.byFactor.f_a.targetSource).toBeNull();
  });

  it("memberTargets: meta do membro fica entre a linha de goals e o padrão do plano", () => {
    const cfg = makeConfig();
    cfg.factors[0].defaultTarget = 35000;
    cfg.factors[0].memberTargets = { ana: 20000 };
    const real = { f_a: 10000, f_b: 10 };
    // Membro com meta própria ⇒ usa a dele.
    let bd = computeEntry(cfg, 1000, emptyInputs(), real, { f_b: 10 }, "ana");
    expect(bd.byFactor.f_a.target).toBe(20000);
    expect(bd.byFactor.f_a.targetSource).toBe("member");
    expect(bd.byFactor.f_a.attainmentPct).toBe(50);
    // Membro sem meta própria ⇒ padrão do plano.
    bd = computeEntry(cfg, 1000, emptyInputs(), real, { f_b: 10 }, "bia");
    expect(bd.byFactor.f_a.target).toBe(35000);
    expect(bd.byFactor.f_a.targetSource).toBe("default");
    // Sem memberId ⇒ padrão do plano.
    bd = computeEntry(cfg, 1000, emptyInputs(), real, { f_b: 10 });
    expect(bd.byFactor.f_a.targetSource).toBe("default");
    // Meta do mês (goals) vence a do membro.
    bd = computeEntry(cfg, 1000, emptyInputs(), real, { f_a: 5000, f_b: 10 }, "ana");
    expect(bd.byFactor.f_a.target).toBe(5000);
    expect(bd.byFactor.f_a.targetSource).toBe("goal");
  });

  it("memberTargets: sobrevive ao round-trip; vazio some; sujeira derruba o config", () => {
    const cfg = makeConfig();
    cfg.factors[0].memberTargets = { ana: 20000, bia: 0 };
    expect(reparse(cfg)!.factors[0].memberTargets).toEqual({ ana: 20000, bia: 0 });
    cfg.factors[0].memberTargets = {};
    expect(reparse(cfg)!.factors[0].memberTargets).toBeUndefined();
    const bad = JSON.parse(JSON.stringify(makeConfig()));
    bad.factors[0].memberTargets = { ana: -1 };
    expect(parseCompPlanConfig(bad)).toBeNull();
    bad.factors[0].memberTargets = { ana: "x" };
    expect(parseCompPlanConfig(bad)).toBeNull();
  });

  it("inputs.excluded: parse leniente (só UUID, sem duplicata) e lista POR indicador (+ legado *)", () => {
    const A = "11111111-2222-4333-8444-555555555555";
    const B = "aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee";
    const C = "cccccccc-bbbb-4ccc-8ddd-eeeeeeeeeeee";
    const inputs = parseCompEntryInputs({
      excluded: { f_a: [A, A, "lixo", 3, B], f_b: [], f_c: "x", "*": [B, C] },
    });
    expect(inputs.excluded).toEqual({ f_a: [A, B], "*": [B, C] });
    // Os do indicador ∪ os legados de "*" (v2.3 valia para todos), sem duplicata.
    expect(excludedRecordIds(inputs, "f_a")).toEqual([A, B, C]);
    expect(excludedRecordIds(inputs, "f_b")).toEqual([B, C]);
    expect(excludedRecordIds(parseCompEntryInputs({ excluded: { f_a: [A] } }), "f_b")).toEqual([]);
    expect(parseCompEntryInputs({}).excluded).toBeUndefined();
    expect(EXCLUDED_ALL_KEY).toBe("*");
  });

  it("inputs.moved: parse leniente (UUID + mês válido) e SOBREVIVE ao round-trip", () => {
    const A = "11111111-2222-4333-8444-555555555555";
    const B = "aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee";
    const inputs = parseCompEntryInputs({
      moved: {
        f_a: { [A]: "2026-12", [B]: "2026-13", lixo: "2026-12" },
        f_b: { [B]: 202612 },
        f_c: "x",
      },
    });
    expect(inputs.moved).toEqual({ f_a: { [A]: "2026-12" } });
    // A grade grava os inputs PARSEADOS a cada célula: chave que o parse não
    // conhecesse sumiria na próxima edição de bônus ou de nota.
    expect(parseCompEntryInputs(JSON.parse(JSON.stringify(inputs))).moved).toEqual(
      inputs.moved
    );
    expect("moved" in parseCompEntryInputs({ moved: {} })).toBe(false);
  });

  it("targetCurrency: converte o alvo pela taxa do caller; taxa ausente ⇒ atingimento null (nunca 1:1)", () => {
    const cfg = makeConfig();
    cfg.factors[0].defaultTarget = 10000;
    cfg.factors[0].targetCurrency = "USD";
    // Taxa 5,00 ⇒ alvo efetivo R$ 50.000; realizado 25.000 ⇒ 50%.
    let bd = computeEntry(
      cfg,
      1000,
      emptyInputs(),
      { f_a: 25000, f_b: 10 },
      { f_b: 10 },
      null,
      { USD: 5 }
    );
    expect(bd.byFactor.f_a.target).toBe(10000); // unidade DIGITADA (US$)
    expect(bd.byFactor.f_a.targetBRL).toBe(50000);
    expect(bd.byFactor.f_a.attainmentPct).toBe(50);
    expect(bd.byFactor.f_a.targetRateMissing).toBeUndefined();
    // Goal digitado (em US$) vence o padrão e converte igual.
    bd = computeEntry(
      cfg,
      1000,
      emptyInputs(),
      { f_a: 25000, f_b: 10 },
      { f_a: 5000, f_b: 10 },
      null,
      { USD: 5 }
    );
    expect(bd.byFactor.f_a.targetBRL).toBe(25000);
    expect(bd.byFactor.f_a.attainmentPct).toBe(100);
    // Taxa ausente (null OU mapa omitido) ⇒ fail-closed.
    for (const rates of [{ USD: null }, undefined] as const) {
      bd = computeEntry(
        cfg,
        1000,
        emptyInputs(),
        { f_a: 25000, f_b: 10 },
        { f_b: 10 },
        null,
        rates
      );
      expect(bd.byFactor.f_a.targetBRL).toBeNull();
      expect(bd.byFactor.f_a.attainmentPct).toBeNull();
      expect(bd.byFactor.f_a.targetRateMissing).toBe(true);
      expect(bd.byFactor.f_a.payout).toBe(0);
    }
    // Fator SEM targetCurrency ignora o mapa (identidade).
    const semMoeda = computeEntry(
      makeConfig(),
      1000,
      emptyInputs(),
      { f_a: 80, f_b: 10 },
      { f_a: 100, f_b: 10 },
      null,
      { USD: 5 }
    );
    expect(semMoeda.byFactor.f_a.targetBRL).toBe(100);
    expect(semMoeda.byFactor.f_a.attainmentPct).toBe(80);
  });

  it("factorTargetCurrencies: dedup na ordem dos fatores", () => {
    const cfg = makeConfig();
    cfg.factors[0].targetCurrency = "USD";
    cfg.factors[1].targetCurrency = "USD";
    expect(factorTargetCurrencies(cfg)).toEqual(["USD"]);
    expect(factorTargetCurrencies(makeConfig())).toEqual([]);
  });
});

describe("compOperandCatalog", () => {
  it("deriva 4 refs por fator + 3 totais, com rótulos por fator", () => {
    const cat = compOperandCatalog(makeConfig());
    expect(cat).toHaveLength(11);
    const refs = cat.map((o) => o.ref);
    expect(refs).toContain("comp:f:f_a:valor");
    expect(refs).toContain(COMP_BASE_REF);
    expect(new Set(refs).size).toBe(refs.length);
    const valor = cat.find((o) => o.ref === "comp:f:f_a:valor");
    expect(valor?.label).toBe("Vendas — Valor (R$)");
  });

  it("comp:comissao entra SÓ com comissão configurada", () => {
    expect(compOperandCatalog(makeConfig()).map((o) => o.ref)).not.toContain(
      COMP_COMMISSION_REF
    );
    const cat = compOperandCatalog(withCommission());
    expect(cat).toHaveLength(12);
    expect(cat.map((o) => o.ref)).toContain(COMP_COMMISSION_REF);
  });
});

describe("monthPeriod / lastDayOfMonth / roundMoney", () => {
  it("cobre fevereiro bissexto e dezembro", () => {
    expect(lastDayOfMonth(2024, 2)).toBe(29);
    expect(lastDayOfMonth(2026, 2)).toBe(28);
    expect(lastDayOfMonth(2026, 12)).toBe(31);
  });

  it("monta bounds YYYY-MM-DD e fieldBySource p/ todas as fontes (subs incl.)", () => {
    const period = monthPeriod(2026, 7, [
      {
        key: "negocios",
        recordType: "negocios",
        label: "Negócios",
        shortLabel: "Neg",
        defaultPeriodField: "closed_at",
        builtin: true,
        manualEntry: false,
      },
      {
        key: "estudo",
        recordType: "negocios",
        label: "Estudo",
        shortLabel: "Est",
        defaultPeriodField: "source_created_at",
        builtin: false,
        manualEntry: false,
        parentKey: "negocios",
      },
    ]);
    expect(period.from).toBe("2026-07-01");
    expect(period.to).toBe("2026-07-31");
    expect(period.fieldBySource).toEqual({
      negocios: "closed_at",
      estudo: "source_created_at",
    });
  });

  it("roundMoney arredonda a 2 casas", () => {
    expect(roundMoney(10.005)).toBe(10.01);
    expect(roundMoney(880.0000001)).toBe(880);
  });
});

describe("vigência do plano", () => {
  it("sem vigência vale em todo mês (compat)", () => {
    expect(planCoversMonth(makeConfig(), 2020, 1)).toBe(true);
    expect(planCoversMonth(makeConfig(), 2099, 12)).toBe(true);
    expect(vigenciaLabel(makeConfig())).toBeNull();
  });

  it("pontas inclusivas e abertas", () => {
    const cfg = makeConfig({ vigencia: { from: "2026-07", to: "2026-09" } });
    expect(planCoversMonth(cfg, 2026, 6)).toBe(false);
    expect(planCoversMonth(cfg, 2026, 7)).toBe(true);
    expect(planCoversMonth(cfg, 2026, 9)).toBe(true);
    expect(planCoversMonth(cfg, 2026, 10)).toBe(false);
    const open = makeConfig({ vigencia: { from: "2026-07" } });
    expect(planCoversMonth(open, 2030, 1)).toBe(true);
    expect(planCoversMonth(open, 2026, 6)).toBe(false);
    expect(vigenciaLabel(cfg)).toBe("07/2026 a 09/2026");
    expect(vigenciaLabel(open)).toBe("desde 07/2026");
  });

  it("sobrevive ao round-trip do parse", () => {
    const parsed = reparse(makeConfig({ vigencia: { from: "2026-07", to: "2026-12" } }));
    expect(parsed?.vigencia).toEqual({ from: "2026-07", to: "2026-12" });
  });

  it("fail-closed: formato torto ou from > to", () => {
    expect(reparse(makeConfig({ vigencia: { from: "2026-13" } }))).toBeNull();
    expect(reparse(makeConfig({ vigencia: { from: "07/2026" } }))).toBeNull();
    expect(
      reparse(makeConfig({ vigencia: { from: "2026-09", to: "2026-07" } }))
    ).toBeNull();
  });

  it("vigência vazia normaliza para ausência", () => {
    const parsed = parseCompPlanConfig({ ...JSON.parse(JSON.stringify(makeConfig())), vigencia: {} });
    expect(parsed).not.toBeNull();
    expect(parsed?.vigencia).toBeUndefined();
  });
});

describe("apuracaoRef", () => {
  it("sem a chave é identidade (mês do lançamento)", () => {
    expect(apuracaoRef(2026, 7, {})).toEqual({ year: 2026, month: 7 });
    expect(apuracaoRef(2026, 1, {})).toEqual({ year: 2026, month: 1 });
  });

  it("mes_anterior desloca -1 com rollover de ano em janeiro", () => {
    const cfg = { apuracao: "mes_anterior" as const };
    expect(apuracaoRef(2026, 7, cfg)).toEqual({ year: 2026, month: 6 });
    expect(apuracaoRef(2026, 1, cfg)).toEqual({ year: 2025, month: 12 });
  });
});

describe("indicador DERIVADO (realizedFrom: indicators)", () => {
  // Cenário do Full Cycle: Totais (gatilho/meta) e Outbound (registros);
  // "Sem Outbound" = Totais − Outbound. Faixa pelo atingimento dos Totais
  // sobre o "sem Outbound"; Outbound paga 50% fixo pelo realizado.
  const derivedConfig = (): CompPlanConfig => ({
    v: 1,
    factors: [
      {
        id: "f_tot",
        label: "Vendas Totais",
        weightPct: 0,
        metricKey: "comp_tot",
        money: true,
        formula: aggFormula,
        sources: [],
      },
      {
        id: "f_out",
        label: "Vendas Outbound",
        weightPct: 0,
        metricKey: "comp_out",
        money: true,
        formula: aggFormula,
        sources: [],
        filters: [{ field: "custom:fonte", op: "eq", value: "Outbound" }],
      },
      {
        id: "f_rest",
        label: "Vendas sem Outbound",
        weightPct: 0,
        metricKey: "comp_rest",
        money: true,
        realizedFrom: "indicators",
        formula: f(
          ref(compFactorRef("f_tot", "realizado")),
          op("-"),
          ref(compFactorRef("f_out", "realizado"))
        ),
        sources: [],
      },
    ],
    commissions: [
      {
        id: "tabela",
        triggerFactorId: "f_tot",
        basisKind: "factor",
        basisFactorId: "f_rest",
        tierBy: "attainment",
        kind: "pct",
        tiers: [
          { fromPct: 0, ratePct: 30 },
          { fromPct: 75, ratePct: 40 },
          { fromPct: 100, ratePct: 50 },
        ],
      },
      {
        id: "outbound",
        triggerFactorId: "f_out",
        basisKind: "factor",
        basisFactorId: "f_out",
        tierBy: "realized",
        kind: "pct",
        tiers: [{ fromPct: 0, ratePct: 50 }],
      },
    ],
  });

  it("parse preserva realizedFrom e descarta o recorte próprio do derivado", () => {
    const raw = derivedConfig();
    raw.factors[2].sources = ["negocios"];
    raw.factors[2].filters = [{ field: "custom:fonte", op: "eq", value: "x" }];
    raw.factors[2].memberField = "custom:sdr";
    const cfg = reparse(raw)!;
    expect(cfg.factors[2].realizedFrom).toBe("indicators");
    expect(cfg.factors[2].sources).toEqual([]);
    expect(cfg.factors[2].filters).toBeUndefined();
    expect(cfg.factors[2].memberField).toBeUndefined();
    // "records" explícito normaliza para ausência.
    const r2 = derivedConfig() as unknown as { factors: Record<string, unknown>[] };
    r2.factors[0].realizedFrom = "records";
    expect(parseCompPlanConfig(r2)!.factors[0].realizedFrom).toBeUndefined();
    r2.factors[0].realizedFrom = "outra";
    expect(parseCompPlanConfig(r2)).toBeNull();
  });

  it("paga a tabela só sobre o que não é Outbound e 50% sobre o Outbound (sem duplicar)", () => {
    const cfg = reparse(derivedConfig())!;
    // Meta 10.000; vendeu 8.000 no total, 2.000 de Outbound ⇒ 80% (faixa 40%).
    const bd = computeEntry(
      cfg,
      0,
      emptyInputs(),
      { f_tot: 8000, f_out: 2000 },
      { f_tot: 10000 }
    );
    expect(bd.byFactor.f_rest.realized).toBe(6000);
    const tabela = bd.commissionBlocks.find((b) => b.blockId === "tabela")!;
    const outb = bd.commissionBlocks.find((b) => b.blockId === "outbound")!;
    expect(tabela.value).toBe(2400); // 40% × 6.000
    expect(outb.value).toBe(1000); // 50% × 2.000
    expect(bd.total).toBe(3400);
  });

  it("override de uma ORIGEM não vaza para o derivado; override do derivado vence", () => {
    const cfg = reparse(derivedConfig())!;
    const bd = computeEntry(
      cfg,
      0,
      parseCompEntryInputs({ overrides: { factors: { f_out: { realized: 500 } } } }),
      { f_tot: 8000, f_out: 2000 },
      { f_tot: 10000 }
    );
    // Pagar menos Outbound não pode devolver a diferença ao "sem Outbound".
    expect(bd.byFactor.f_out.realized).toBe(500);
    expect(bd.byFactor.f_rest.realized).toBe(6000);
    const bd2 = computeEntry(
      cfg,
      0,
      parseCompEntryInputs({ overrides: { factors: { f_rest: { realized: 100 } } } }),
      { f_tot: 8000, f_out: 2000 },
      { f_tot: 10000 }
    );
    expect(bd2.byFactor.f_rest.realized).toBe(100);
  });

  it("derivado lê a origem COMO ELE A VÊ (derivedOriginKey): desmarcado no Outbound não volta ao derivado", () => {
    const cfg = reparse(derivedConfig())!;
    // Venda Outbound de 1.500 desmarcada SÓ no Outbound: o Outbound cai para
    // 500, Totais segue 8.000 (atingimento), e o derivado lê o Outbound SEM o
    // desmarcado dele (2.000) — a venda não paga nada, nem pela tabela.
    const bd = computeEntry(
      cfg,
      0,
      emptyInputs(),
      {
        f_tot: 8000,
        f_out: 500,
        [derivedOriginKey("f_rest", "f_tot")]: 8000,
        [derivedOriginKey("f_rest", "f_out")]: 2000,
      },
      { f_tot: 10000 }
    );
    expect(bd.byFactor.f_tot.attainmentPct).toBe(80);
    expect(bd.byFactor.f_rest.realized).toBe(6000);
    expect(bd.commissionBlocks.find((b) => b.blockId === "outbound")!.value).toBe(250);
  });

  it("origem sem resultado (null) deixa o derivado null — nunca paga o Outbound pela tabela", () => {
    const cfg = reparse(derivedConfig())!;
    const bd = computeEntry(cfg, 0, emptyInputs(), { f_tot: 8000, f_out: null }, { f_tot: 10000 });
    expect(bd.byFactor.f_rest.realized).toBeNull();
    expect(bd.commissionBlocks.find((b) => b.blockId === "tabela")!.value).toBe(0);
  });

  it("linearOriginCoefficients: só soma/subtração de origens", () => {
    const cfg = derivedConfig();
    expect([...linearOriginCoefficients(cfg.factors[2])!]).toEqual([
      ["f_tot", 1],
      ["f_out", -1],
    ]);
    const d = cfg.factors[2];
    // Razão / constante ⇒ não linear (não há "registros do derivado").
    expect(
      linearOriginCoefficients({
        ...d,
        formula: f(ref(compFactorRef("f_tot", "realizado")), op("/"), ref(compFactorRef("f_out", "realizado"))),
      })
    ).toBeNull();
    expect(linearOriginCoefficients({ ...d, formula: f(ref(compFactorRef("f_tot", "realizado")), op("-"), num(10)) })).toBeNull();
    expect(linearOriginCoefficients(cfg.factors[0])).toBeNull();
  });

  it("derivedFactorCatalog: só o realizado de indicadores de registros, sem o próprio", () => {
    const cfg = derivedConfig();
    expect(derivedFactorCatalog(cfg, "f_rest").map((o) => o.ref)).toEqual([
      compFactorRef("f_tot", "realizado"),
      compFactorRef("f_out", "realizado"),
    ]);
    // Derivado nunca é origem de outro.
    expect(derivedFactorCatalog(cfg, "f_tot").map((o) => o.ref)).toEqual([
      compFactorRef("f_out", "realizado"),
    ]);
    expect(derivedSourceFactorIds(cfg.factors[2])).toEqual(["f_tot", "f_out"]);
    expect(isDerivedFactor(cfg.factors[0])).toBe(false);
  });
});

describe("comissão com escolha própria de registros", () => {
  const A = "11111111-2222-4333-8444-555555555555";
  const B = "aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee";

  it("inputs.commissionRoutes: parse leniente ('none' ou mês) e SOBREVIVE ao round-trip", () => {
    const inputs = parseCompEntryInputs({
      commissionRoutes: {
        c1: { [A]: "none", [B]: "2026-12", lixo: "none" },
        c2: { [A]: "talvez" },
        c3: null,
      },
    });
    expect(inputs.commissionRoutes).toEqual({ c1: { [A]: "none", [B]: "2026-12" } });
    // Mesma armadilha do `moved`: a grade regrava os inputs PARSEADOS.
    expect(
      parseCompEntryInputs(JSON.parse(JSON.stringify(inputs))).commissionRoutes
    ).toEqual(inputs.commissionRoutes);
    expect("commissionRoutes" in parseCompEntryInputs({ commissionRoutes: {} })).toBe(false);
  });

  it("commissionFactorIds: a base e, com faixa pelo realizado, o que define a faixa", () => {
    const de = (over: Partial<CompCommissionBlock>) => commissionFactorIds(commBlock(over));
    const base = { basisKind: "factor" as const, basisFactorId: "f_b", triggerFactorId: "f_a" };
    expect(de({ ...base, tierBy: "attainment" })).toEqual(["f_b"]);
    expect(de({ ...base, tierBy: "realized" })).toEqual(["f_b", "f_a"]);
    expect(de({ ...base, tierBy: "realized", triggerFactorId: "f_b" })).toEqual(["f_b"]);
    // Valor fixo pela meta: nenhum registro a escolher separado.
    expect(de({ ...base, kind: "flat", tierBy: "attainment" })).toEqual([]);
    expect(de({ basisKind: "base", triggerFactorId: "f_a", tierBy: "attainment" })).toEqual([]);
    expect(de({ basisKind: "base", triggerFactorId: "f_a", tierBy: "realized" })).toEqual(["f_a"]);
  });

  // O formato do plano real: Totais e Outbound de registros, "sem Outbound"
  // derivado; uma comissão pela meta sobre o derivado, outra pelo Outbound.
  const plano = (): CompPlanConfig => {
    const cfg = makeConfig();
    const [tot, out] = cfg.factors;
    cfg.factors = [
      { ...tot, id: "f_t", label: "Totais", weightPct: 0, money: true, defaultTarget: 1000 },
      { ...out, id: "f_o", label: "Outbound", weightPct: 0, money: true },
      {
        ...tot,
        id: "f_r",
        label: "Sem Outbound",
        weightPct: 0,
        money: true,
        realizedFrom: "indicators",
        formula: f(ref("comp:f:f_t:realizado"), op("-"), ref("comp:f:f_o:realizado")),
      },
    ];
    delete cfg.totalFormula;
    cfg.commissions = [
      commBlock({
        id: "c_tab",
        label: "Pela meta",
        triggerFactorId: "f_t",
        basisKind: "factor",
        basisFactorId: "f_r",
        tierBy: "attainment",
        kind: "pct",
        tiers: [
          { fromPct: 50, ratePct: 10 },
          { fromPct: 100, ratePct: 20 },
        ],
      }),
      commBlock({
        id: "c_out",
        label: "Outbound",
        triggerFactorId: "f_o",
        basisKind: "factor",
        basisFactorId: "f_o",
        tierBy: "realized",
        kind: "pct",
        tiers: [
          { fromPct: 1, ratePct: 50 },
          { fromPct: 500, ratePct: 60 },
        ],
      }),
    ];
    return cfg;
  };
  const conta = (realized: Record<string, number | null>, inputs = emptyInputs()) => {
    const cfg = plano();
    const bd = computeEntry(cfg, 0, inputs, realized, {}, null);
    const [tab, out] = bd.commissionBlocks;
    return { bd, tab, out };
  };

  it("sem escolha própria nada muda, e nada diz o contrário", () => {
    const { tab, out, bd } = conta({ f_t: 1000, f_o: 300 });
    expect([tab.basis, tab.value, out.basis, out.value]).toEqual([700, 140, 300, 150]);
    expect("ownRecords" in tab).toBe(false);
    expect(bd.commission?.value).toBe(290);
  });

  it("tirar uma venda só da comissão: paga menos, com a mesma meta batida", () => {
    // Venda de 200 fora da comissão "pela meta": realizado e faixa intactos.
    const { bd, tab } = conta({
      f_t: 1000,
      f_o: 300,
      "com:c_tab:f_r@f_t": 800,
      "com:c_tab:f_r@f_o": 300,
    });
    expect(bd.byFactor.f_t.realized).toBe(1000);
    expect(bd.byFactor.f_t.attainmentPct).toBe(100);
    expect(bd.byFactor.f_r.realized).toBe(700);
    expect(tab).toMatchObject({ basis: 500, value: 100, triggerValue: 100, ownRecords: true });
  });

  it("faixa pelo realizado usa a quantidade DA COMISSÃO, não a do indicador", () => {
    // Trazida para um mês em que o indicador está zerado: sem isto não haveria
    // faixa e a venda não seria paga em mês nenhum.
    const { out } = conta({ f_t: 0, f_o: 0, "com:c_out:f_o@f_o": 600 });
    expect(out).toMatchObject({ basis: 600, triggerValue: 600, value: 360, ownRecords: true });
  });

  it("realizado digitado à mão vence a conta da comissão também", () => {
    const manual = parseCompEntryInputs({ overrides: { factors: { f_o: { realized: 400 } } } });
    const { out } = conta({ f_t: 1000, f_o: 300, "com:c_out:f_o@f_o": 100 }, manual);
    expect(out.basis).toBe(400);
    expect("ownRecords" in out).toBe(false);
  });

  it("consulta da comissão que falhou não vira o número do indicador", () => {
    const { out } = conta({ f_t: 1000, f_o: 300, "com:c_out:f_o@f_o": null });
    expect(out).toMatchObject({ basis: null, triggerValue: null, value: 0 });
    const { tab } = conta({
      f_t: 1000,
      f_o: 300,
      "com:c_tab:f_r@f_t": null,
      "com:c_tab:f_r@f_o": 300,
    });
    expect(tab.basis).toBeNull();
  });

  describe("adicional (pago à parte da conta padrão)", () => {
    const REGISTRO = { blockId: "c_out", recordId: A, title: "Hotel", amount: 400 };
    const com = (
      extras: CompComputedExtra[],
      inputs = emptyInputs(),
      cfg = plano(),
      realized: Record<string, number | null> = { f_t: 1000, f_o: 300 }
    ) => computeEntry(cfg, 0, inputs, realized, {}, null, undefined, extras);

    it("inputs.commissionExtras: parse leniente e SOBREVIVE ao round-trip", () => {
      const inputs = parseCompEntryInputs({
        commissionExtras: {
          c1: {
            [A]: { reason: "  venda   de novembro ", rate: 12.5 },
            [B]: {},
            lixo: { reason: "x" },
          },
          c2: { [A]: "sim" },
          c3: { [A]: { rate: -1, reason: 7 } },
        },
      });
      expect(inputs.commissionExtras).toEqual({
        c1: { [A]: { reason: "venda de novembro", rate: 12.5 }, [B]: {} },
        c3: { [A]: {} },
      });
      expect(
        parseCompEntryInputs(JSON.parse(JSON.stringify(inputs))).commissionExtras
      ).toEqual(inputs.commissionExtras);
      expect("commissionExtras" in parseCompEntryInputs({ commissionExtras: {} })).toBe(false);
      const longo = parseCompEntryInputs({
        commissionExtras: { c1: { [A]: { reason: "a".repeat(500) } } },
      });
      expect(longo.commissionExtras?.c1[A].reason).toHaveLength(MAX_EXTRA_REASON);
    });

    it("tem conta própria e soma ao total; comissão, meta e faixa não se mexem", () => {
      const sem = com([]);
      const bd = com([{ ...REGISTRO, from: "2026-11", reason: "Atraso" }]);
      expect(bd.commissionBlocks).toEqual(sem.commissionBlocks);
      expect(bd.byFactor).toEqual(sem.byFactor);
      expect(bd.commission).toEqual(sem.commission);
      // 400 × 50%, a faixa do mês — e não 60%, que seria a de 300 + 400.
      expect(bd.commissionExtras).toEqual([
        {
          ...REGISTRO,
          from: "2026-11",
          reason: "Atraso",
          blockLabel: "Outbound",
          kind: "pct",
          amountMoney: true,
          appliedRate: 50,
          value: 200,
        },
      ]);
      expect(bd.extrasTotal).toBe(200);
      expect(bd.total).toBe((sem.total ?? 0) + 200);
    });

    it("taxa própria vence a da faixa, inclusive num mês sem faixa nenhuma", () => {
      expect(com([{ ...REGISTRO, rate: 12.5 }]).extrasTotal).toBe(50);
      const vazio = { f_t: 0, f_o: 0 };
      const semFaixa = com([REGISTRO], emptyInputs(), plano(), vazio);
      expect(semFaixa.commissionExtras[0]).toMatchObject({ appliedRate: null, value: 0 });
      expect(com([{ ...REGISTRO, rate: 10 }], emptyInputs(), plano(), vazio).total).toBe(40);
    });

    it("sem quantidade lida, vale zero (nunca um número inventado)", () => {
      expect(com([{ ...REGISTRO, amount: null }]).extrasTotal).toBe(0);
    });

    it("R$ por unidade: multiplica a quantidade", () => {
      const cfg = plano();
      cfg.commissions = [
        { ...cfg.commissions![1], kind: "per_unit", tiers: [{ fromPct: 1, amount: 30 }] },
      ];
      expect(com([{ ...REGISTRO, amount: 2 }], emptyInputs(), cfg).commissionExtras[0]).toMatchObject(
        { kind: "per_unit", appliedRate: 30, value: 60 }
      );
    });

    it("comissão digitada à mão substitui só a conta padrão", () => {
      const manual = parseCompEntryInputs({ overrides: { commission: 1000 } });
      expect(com([REGISTRO], manual).total).toBe(1200);
    });

    it("na fórmula do plano, o adicional entra junto da comissão", () => {
      const cfg = plano();
      cfg.totalFormula = f(ref("comp:comissao"), op("*"), { kind: "const", value: 2 });
      expect(com([REGISTRO], emptyInputs(), cfg).total).toBe((290 + 200) * 2);
    });

    it("comissão que sumiu do plano ou virou valor fixo não paga o adicional", () => {
      expect(com([{ ...REGISTRO, blockId: "sumiu" }]).commissionExtras).toEqual([]);
      const cfg = plano();
      cfg.commissions = [
        { ...cfg.commissions![1], kind: "flat", tiers: [{ fromPct: 1, amount: 30 }] },
      ];
      expect(com([REGISTRO], emptyInputs(), cfg).extrasTotal).toBe(0);
    });

    it("todo leitor do lançamento passa os adicionais ao computeEntry", () => {
      // Quem esquecer mostra (ou publica) um total menor, sem erro nenhum.
      const root = path.resolve(__dirname, "../..");
      const files = ["app", "components", "lib"].flatMap((dir) =>
        readdirSync(path.join(root, dir), { recursive: true, encoding: "utf8" })
          .filter((f) => /\.tsx?$/.test(f) && !/\.test\.tsx?$/.test(f))
          .map((f) => path.join(root, dir, f))
      );
      const calls = files.flatMap((file) => {
        const src = readFileSync(file, "utf8").replace(/^\s*(\/\/|\*).*$/gm, "");
        return [...src.matchAll(/(?<!function )\bcomputeEntry\(/g)].map((m) => {
          // Até o parêntese que fecha a chamada (há outras dentro dela).
          let end = m.index + m[0].length;
          for (let open = 1; open > 0; end++)
            open += src[end] === "(" ? 1 : src[end] === ")" ? -1 : 0;
          return {
            file: path.relative(root, file),
            ok: /extras/.test(src.slice(m.index, end)),
          };
        });
      });
      expect(calls.length).toBeGreaterThanOrEqual(8);
      expect(calls.filter((c) => !c.ok)).toEqual([]);
    });
  });
});
