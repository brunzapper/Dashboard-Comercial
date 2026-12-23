// Versão: 1.1 | Data: 22/12/2026 (v1.1: frases de "registros que contam em outro mês" — detail*/route*)
// Testes do helper ÚNICO da memória de cálculo da comissão (pt-BR). Os
// esperados são montados com os PRÓPRIOS formatadores (fmtMoneyBRL/fmtNumBR):
// o Intl pt-BR emite NBSP entre "R$" e o número — nunca digitar o literal
// com espaço comum.
import { describe, expect, it } from "vitest";

import {
  commissionExtraMemory,
  commissionExtraText,
  routeExtraBlockedNote,
  routeExtraRateHint,
  sheetSummaryNote,
  sheetTotalNote,
  routeScopeNotes,
  detailCommissionTags,
  detailCommissionNote,
  COMMISSION_OWN_RECORDS_NOTE,
  commissionMemory,
  detailAggNote,
  detailBroughtMissingNote,
  detailManualNote,
  detailMovedFromTag,
  detailMovedInNote,
  detailMovedOutNote,
  detailTargetNote,
  detailTierLabel,
  entryMemoryLines,
  factorPayoutFormula,
  fmtMoneyBRL,
  fmtNumBR,
  routeDraftNote,
  routeIntroNote,
  routeSavedNotes,
  sheetFactorNote,
} from "./commission-label";
import {
  computeEntry,
  parseCompEntryInputs,
  type CompCommissionBlockBreakdown,
  type CompCommissionExtraBreakdown,
  type CompFactor,
  type CompFactorBreakdown,
  type CompPlanConfig,
} from "./model";

function block(
  over: Partial<CompCommissionBlockBreakdown> = {}
): CompCommissionBlockBreakdown {
  return {
    blockId: "b1",
    label: "Comissão 1",
    value: 0,
    tier: null,
    triggerValue: null,
    tierBy: "attainment",
    kind: "pct",
    basis: null,
    basisLabel: null,
    basisMoney: false,
    triggerLabel: "Vendas",
    triggerMoney: false,
    memberTiersApplied: false,
    ...over,
  };
}

describe("commissionMemory", () => {
  it("per_unit por realizado: contagem × R$/unidade, faixa 'a partir de'", () => {
    const mem = commissionMemory(
      block({
        kind: "per_unit",
        tierBy: "realized",
        tier: { fromPct: 26, amount: 12.5 },
        triggerValue: 44,
        triggerLabel: "Reuniões",
        basis: 44,
        basisLabel: "Reuniões",
        basisMoney: false,
        value: 550,
      })
    );
    expect(mem.formula).toBe(
      `${fmtNumBR(44)} (Reuniões) × ${fmtMoneyBRL(12.5)} = ${fmtMoneyBRL(550)}`
    );
    expect(mem.tierNote).toBe(
      `faixa a partir de ${fmtNumBR(26)} (Reuniões: ${fmtNumBR(44)})`
    );
    expect(mem.memberTiers).toBe(false);
  });

  it("pct por atingimento sobre fator money: % × R$ com o gatilho em %", () => {
    const mem = commissionMemory(
      block({
        tier: { fromPct: 80, ratePct: 40 },
        triggerValue: 90,
        basis: 9450,
        basisLabel: "Vendas",
        basisMoney: true,
        value: 3780,
      })
    );
    expect(mem.formula).toBe(
      `${fmtNumBR(40)}% × ${fmtMoneyBRL(9450)} (Vendas) = ${fmtMoneyBRL(3780)}`
    );
    expect(mem.tierNote).toBe(
      `faixa a partir de ${fmtNumBR(80)}% (atingimento de Vendas: ${fmtNumBR(90)}%)`
    );
  });

  it("pct sobre a Base variável e pct por realizado money (limiar em R$)", () => {
    const base = commissionMemory(
      block({
        tier: { fromPct: 0, ratePct: 10 },
        triggerValue: 100,
        basis: 1000,
        basisLabel: "Base variável",
        basisMoney: true,
        value: 100,
      })
    );
    expect(base.formula).toBe(
      `${fmtNumBR(10)}% × ${fmtMoneyBRL(1000)} (Base variável) = ${fmtMoneyBRL(100)}`
    );
    const realized = commissionMemory(
      block({
        tierBy: "realized",
        tier: { fromPct: 5000, ratePct: 20 },
        triggerValue: 9450,
        triggerMoney: true,
        basis: 9450,
        basisLabel: "Vendas",
        basisMoney: true,
        value: 1890,
      })
    );
    expect(realized.tierNote).toBe(
      `faixa a partir de ${fmtMoneyBRL(5000)} (Vendas: ${fmtMoneyBRL(9450)})`
    );
  });

  it("flat: valor fixo da faixa, sem multiplicando", () => {
    const mem = commissionMemory(
      block({
        kind: "flat",
        tier: { fromPct: 75, amount: 750 },
        triggerValue: 90,
        triggerLabel: "Reuniões",
        value: 750,
      })
    );
    expect(mem.formula).toBe(`${fmtMoneyBRL(750)} (valor fixo da faixa)`);
    expect(mem.tierNote).toBe(
      `faixa a partir de ${fmtNumBR(75)}% (atingimento de Reuniões: ${fmtNumBR(90)}%)`
    );
  });

  it("nenhuma faixa atingida e gatilho vazio: só o motivo, sem fórmula", () => {
    const below = commissionMemory(block({ triggerValue: 40 }));
    expect(below.formula).toBeNull();
    expect(below.tierNote).toBe(
      `nenhuma faixa alcançada (Vendas: ${fmtNumBR(40)}%)`
    );
    const empty = commissionMemory(block());
    expect(empty.formula).toBeNull();
    expect(empty.tierNote).toBe(
      "sem base para escolher a faixa (atingimento ou realizado em branco)"
    );
  });

  it("faixa ok mas fator-base sem realizado: fórmula nula com o motivo do zero", () => {
    const mem = commissionMemory(
      block({
        tier: { fromPct: 50, ratePct: 3 },
        triggerValue: 90,
        basis: null,
        basisLabel: "Vendas",
        value: 0,
      })
    );
    expect(mem.formula).toBeNull();
    expect(mem.tierNote).toBe(
      `faixa a partir de ${fmtNumBR(50)}% (atingimento de Vendas: ${fmtNumBR(90)}%) — indicador de base sem realizado: ${fmtMoneyBRL(0)}`
    );
  });

  it("memberTiersApplied atravessa (o caller decide o sufixo)", () => {
    expect(commissionMemory(block({ memberTiersApplied: true })).memberTiers).toBe(
      true
    );
  });
});

// ————— Memória da LINHA inteira (entryMemoryLines) — breakdowns montados
// pelo PRÓPRIO computeEntry (nunca literais com espaço comum: NBSP do Intl).

const aggCount = { tokens: [{ kind: "field" as const, ref: "agg:count:*" }] };

// Plano 100% comissão (estilo SDR Inbound): fator peso 0 + bloco per_unit.
const cfgSoComissao: CompPlanConfig = {
  v: 1,
  factors: [
    {
      id: "reunioes",
      label: "Reuniões",
      weightPct: 0,
      metricKey: "m_r",
      money: false,
      formula: aggCount,
      sources: [],
    },
  ],
  commissions: [
    {
      id: "premio",
      label: "Prêmio por reunião",
      triggerFactorId: "reunioes",
      basisKind: "factor",
      basisFactorId: "reunioes",
      tierBy: "realized",
      kind: "per_unit",
      tiers: [
        { fromPct: 0, amount: 10 },
        { fromPct: 26, amount: 12.5 },
      ],
    },
  ],
};

// Plano clássico: dois fatores com peso, sem comissão.
const cfgPesos: CompPlanConfig = {
  v: 1,
  factors: [
    {
      id: "f_a",
      label: "Vendas",
      weightPct: 60,
      metricKey: "m_a",
      money: true,
      formula: aggCount,
      sources: [],
    },
    {
      id: "f_b",
      label: "Reuniões",
      weightPct: 40,
      metricKey: "m_b",
      money: false,
      formula: aggCount,
      sources: [],
    },
  ],
};

describe("factorPayoutFormula", () => {
  it("é byte-idêntica ao antigo title inline da grade", () => {
    expect(factorPayoutFormula(3000, 60, 90, 1620)).toBe(
      `${fmtMoneyBRL(3000)} × ${fmtNumBR(60)}% × ${fmtNumBR(90)}% = ${fmtMoneyBRL(1620)}`
    );
  });
});

describe("entryMemoryLines", () => {
  it("plano só-comissão: fator peso 0 + bloco; SEM linha de Total (um termo só)", () => {
    const bd = computeEntry(
      cfgSoComissao,
      null,
      parseCompEntryInputs({}),
      { reunioes: 44 },
      {}
    );
    const lines = entryMemoryLines(cfgSoComissao, bd);
    expect(lines[0]).toBe(
      `Reuniões: realizado ${fmtNumBR(44)} (usado para definir a faixa da comissão)`
    );
    expect(lines[1]).toBe(
      `Prêmio por reunião: ${fmtNumBR(44)} (Reuniões) × ${fmtMoneyBRL(12.5)} = ${fmtMoneyBRL(550)} — faixa a partir de ${fmtNumBR(26)} (Reuniões: ${fmtNumBR(44)})`
    );
    // 1 bloco sem override ⇒ sem linha de soma; comissão é o único termo ⇒
    // sem linha de Total.
    expect(lines).toHaveLength(2);
  });

  it("plano com pesos + bônus: conta por fator e Total composto", () => {
    const inputs = parseCompEntryInputs({
      bonuses: [{ id: "b1", label: "Campanha", amount: 100 }],
    });
    const bd = computeEntry(
      cfgPesos,
      1000,
      inputs,
      { f_a: 50000, f_b: 9 },
      { f_a: 100000, f_b: 10 }
    );
    const lines = entryMemoryLines(cfgPesos, bd);
    // f_a: 1000×60%×50% = 300; f_b: 1000×40%×90% = 360.
    expect(lines[0]).toBe(`Vendas: ${factorPayoutFormula(1000, 60, 50, 300)}`);
    expect(lines[1]).toBe(`Reuniões: ${factorPayoutFormula(1000, 40, 90, 360)}`);
    expect(lines[2]).toBe(`Bônus: ${fmtMoneyBRL(100)}`);
    expect(lines[3]).toBe(
      `Total: fatores ${fmtMoneyBRL(660)} + bônus ${fmtMoneyBRL(100)} = ${fmtMoneyBRL(760)}`
    );
    expect(lines).toHaveLength(4);
  });

  it("override da soma da comissão vira nota calculado × manual", () => {
    const bd = computeEntry(
      cfgSoComissao,
      null,
      parseCompEntryInputs({ overrides: { commission: 42 } }),
      { reunioes: 44 },
      {}
    );
    const lines = entryMemoryLines(cfgSoComissao, bd);
    expect(lines).toContain(
      `Comissão manual ${fmtMoneyBRL(42)} (calculado ${fmtMoneyBRL(550)})`
    );
  });

  it("payout manual e atingimento vazio têm linhas dedicadas (fórmula nunca mente)", () => {
    const bd = computeEntry(
      cfgPesos,
      1000,
      parseCompEntryInputs({
        overrides: { factors: { f_a: { payout: 500 } } },
      }),
      { f_a: 50000, f_b: 9 },
      { f_a: 100000 } // f_b sem alvo ⇒ atingimento null
    );
    const lines = entryMemoryLines(cfgPesos, bd);
    expect(lines[0]).toBe(`Vendas: ${fmtMoneyBRL(500)} (manual)`);
    expect(lines[1]).toBe(
      `Reuniões: sem atingimento (meta ou realizado em branco): ${fmtMoneyBRL(0)}`
    );
  });

  it("totalFormula: linha própria; erro da fórmula vira aviso", () => {
    const ok: CompPlanConfig = {
      ...cfgPesos,
      totalFormula: {
        tokens: [
          { kind: "const", value: 100 },
          { kind: "op", op: "+" },
          { kind: "const", value: 23 },
        ],
      },
    };
    const bdOk = computeEntry(ok, 1000, parseCompEntryInputs({}), {}, {});
    expect(entryMemoryLines(ok, bdOk)).toContain(
      `Total pela fórmula do plano: ${fmtMoneyBRL(123)}`
    );
    const err: CompPlanConfig = {
      ...cfgPesos,
      totalFormula: {
        tokens: [
          { kind: "const", value: 1 },
          { kind: "op", op: "/" },
          { kind: "const", value: 0 },
        ],
      },
    };
    const bdErr = computeEntry(err, 1000, parseCompEntryInputs({}), {}, {});
    expect(entryMemoryLines(err, bdErr)).toContain(
      "Fórmula do total sem resultado"
    );
  });

  it("override do total vence tudo na linha final", () => {
    const bd = computeEntry(
      cfgPesos,
      1000,
      parseCompEntryInputs({ overrides: { total: 999 } }),
      { f_a: 50000, f_b: 9 },
      { f_a: 100000, f_b: 10 }
    );
    expect(entryMemoryLines(cfgPesos, bd)).toContain(
      `Total manual: ${fmtMoneyBRL(999)}`
    );
  });
});

describe("meta da escada de faixas", () => {
  it("faixa por atingimento mostra o ABSOLUTO da meta ao lado do percentual", () => {
    // "A partir de 50%" sozinho é percentual de coisa nenhuma — com meta 20,
    // o degrau diz que são 10 reuniões.
    expect(detailTierLabel(50, "attainment", false, 20)).toBe(
      `A partir de ${fmtNumBR(50)}% (${fmtNumBR(10)})`
    );
    expect(detailTierLabel(120, "attainment", true, 1000)).toBe(
      `A partir de ${fmtNumBR(120)}% (${fmtMoneyBRL(1200)})`
    );
  });

  it("sem meta apurada, o degrau segue só no percentual (nada de inventar)", () => {
    expect(detailTierLabel(50, "attainment", false, null)).toBe(
      `A partir de ${fmtNumBR(50)}%`
    );
    expect(detailTierLabel(50, "attainment", false)).toBe(
      `A partir de ${fmtNumBR(50)}%`
    );
  });

  it("faixa por REALIZADO não fala em meta — o limiar já é absoluto", () => {
    expect(detailTierLabel(500, "realized", true, 1000)).toBe(
      `A partir de ${fmtMoneyBRL(500)}`
    );
  });

  it("a nota declara meta e realizado; sem meta não há nota", () => {
    expect(detailTargetNote("Reuniões", 20, 3, false)).toBe(
      `Meta de Reuniões: ${fmtNumBR(20)} · realizado ${fmtNumBR(3)} = ${fmtNumBR(15)}%`
    );
    expect(detailTargetNote("Vendas", 1000, null, true)).toBe(
      `Meta de Vendas: ${fmtMoneyBRL(1000)}`
    );
    expect(detailTargetNote("Reuniões", null, 3, false)).toBeNull();
  });
});

describe("sheetFactorNote", () => {
  const fator = (over: Partial<CompFactor> = {}): CompFactor => ({
    id: "f_r",
    label: "Reuniões",
    weightPct: 0,
    metricKey: "m_r",
    money: false,
    formula: { tokens: [{ kind: "field", ref: "agg:count:*" }] },
    sources: [],
    ...over,
  });
  const bd = (over: Partial<CompFactorBreakdown> = {}): CompFactorBreakdown => ({
    target: 20,
    realized: 44,
    attainmentPct: 220,
    payout: 0,
    overridden: { realized: false, attainmentPct: false, payout: false },
    targetSource: "default",
    targetBRL: 20,
    ...over,
  });

  it("fator de peso 0: célula VAZIA (a coluna Valor já sai vazia)", () => {
    // Antes saía "Usado no cálculo da comissão — não gera valor próprio ·
    // Alvo padrão do plano" em toda linha de todo colaborador.
    expect(sheetFactorNote(fator(), bd(), 1000)).toBe("");
  });

  it("mesmo sem valor próprio, AJUSTE MANUAL continua sendo dito", () => {
    // É o que o leitor não tem como inferir das colunas.
    expect(
      sheetFactorNote(
        fator(),
        bd({
          overridden: { realized: true, attainmentPct: false, payout: false },
        }),
        1000
      )
    ).toBe("Realizado informado manualmente");
  });

  it("fator COM peso segue com a conta e os anexos do alvo", () => {
    const nota = sheetFactorNote(fator({ weightPct: 40 }), bd(), 1000);
    expect(nota).toContain("×");
    expect(nota).toContain("Meta padrão do plano");
  });
});

// Quem lê estas frases não modelou o plano: mês por extenso, singular e plural
// certos, e sempre dizendo o que fazer a seguir.
describe("detailAggNote", () => {
  it("concorda em número", () => {
    expect(detailAggNote("Soma de Valor", 1)).toBe("Soma de Valor · 1 registro considerado");
    expect(detailAggNote("Contagem", 0)).toBe("Contagem · 0 registros considerados");
    expect(detailAggNote("Contagem", 12)).toBe("Contagem · 12 registros considerados");
  });
});

describe("registros que contam em outro mês", () => {
  it("levados e trazidos: um, vários do mesmo mês e meses misturados", () => {
    expect(detailMovedOutNote(["2027-01"])).toBe(
      "1 registro conta em janeiro/2027, não neste mês."
    );
    expect(detailMovedOutNote(["2027-01", "2027-01"])).toBe(
      "2 registros contam em janeiro/2027, não neste mês."
    );
    expect(detailMovedOutNote(["2027-02", "2027-01", "2027-02"])).toBe(
      "3 registros contam em outros meses, não neste: 1 em janeiro/2027 e 2 em fevereiro/2027."
    );
    expect(detailMovedInNote(["2026-11"])).toBe(
      "1 registro veio de novembro/2026 para contar neste mês."
    );
    expect(detailMovedInNote(["2026-11", "2026-10"])).toBe(
      "2 registros vieram de outros meses para contar neste: 1 de outubro/2026 e 1 de novembro/2026."
    );
    expect(detailMovedFromTag("2026-11")).toBe("Veio de novembro/2026");
  });

  it("trazido que saiu da conta e valor digitado à mão não passam em silêncio", () => {
    expect(detailBroughtMissingNote(1)).toContain("não atende mais às condições");
    expect(detailBroughtMissingNote(2)).toContain("2 registros");
    expect(detailManualNote(["Realizado", "Comissão"])).toContain("(Realizado, Comissão)");
  });

  it("abertura: no plano que apura o mês anterior, diz de que mês são os registros", () => {
    expect(routeIntroNote("2026-12", "2026-12")).toContain(
      "Todo registro de dezembro/2026 conta por padrão."
    );
    expect(routeIntroNote("2026-12", "2026-11")).toContain(
      "A remuneração de dezembro/2026 paga os registros de novembro/2026, e todos contam por padrão."
    );
  });

  it("rascunho: resume por destino, com os meses em ordem", () => {
    expect(routeDraftNote([], "2026-12")).toBe("");
    expect(routeDraftNote([{ to: "none" }], "2026-12")).toBe("1 registro não conta.");
    expect(
      routeDraftNote(
        ["2027-02", "none", "2027-01", "here", "none"].map((to) => ({ to })),
        "2026-12"
      )
    ).toBe(
      "1 registro volta a contar em dezembro/2026, 2 registros não contam, 1 registro conta em janeiro/2027 e 1 registro conta em fevereiro/2027."
    );
  });

  it("depois de aplicar: o que mudou, o que falta recalcular e o que republicar", () => {
    expect(routeSavedNotes({ recalculated: ["2026-11"] })).toEqual([
      "Novembro/2026 foi recalculado.",
    ]);
    const notas = routeSavedNotes({
      recalculated: ["2026-11", "2026-12"],
      pending: ["2027-01"],
      republish: ["2026-11"],
    });
    expect(notas[0]).toBe("Novembro/2026 e dezembro/2026 foram recalculados.");
    expect(notas[1]).toContain("Janeiro/2027 ainda não foi recalculado");
    expect(notas[1]).toContain("clique em Recalcular");
    expect(notas[2]).toContain("Novembro/2026 já estava publicado");
    expect(routeSavedNotes({})).toEqual([]);
  });
});

describe("comissão com escolha própria de registros", () => {
  // O Intl pt-BR põe espaço inquebrável entre "R$" e o número.
  const norm = (s: string) => s.replace(/[\u00a0\u202f]/g, " ");

  it("a memória de cálculo diz que os registros foram ajustados à parte", () => {
    const base = block({
      label: "Outbound",
      tierBy: "realized",
      triggerValue: 100,
      triggerMoney: true,
      tier: { fromPct: 1, ratePct: 50 },
      basis: 100,
      basisLabel: "Outbound",
      basisMoney: true,
      value: 50,
    });
    const sem = commissionMemory(base);
    const com = commissionMemory({ ...base, ownRecords: true });
    expect(com.formula).toBe(sem.formula);
    expect(com.tierNote).toBe(`${sem.tierNote}; ${COMMISSION_OWN_RECORDS_NOTE}`);
    // Zerada por falta de faixa também precisa dizer por quê.
    expect(commissionMemory({ ...base, tier: null, ownRecords: true }).tierNote).toContain(
      COMMISSION_OWN_RECORDS_NOTE
    );
  });

  it("frase e etiquetas de quem ela conta diferente", () => {
    expect(detailCommissionNote("Outbound", [{ to: "2027-01" }])).toBe(
      'A comissão "Outbound" conta diferente deste indicador: 1 registro conta em janeiro/2027.'
    );
    expect(
      detailCommissionNote(
        "Outbound",
        ["2027-01", "none", "here", "none"].map((to) => ({ to }))
      )
    ).toBe(
      'A comissão "Outbound" conta diferente deste indicador: 1 registro conta neste mês, 2 registros não contam e 1 registro conta em janeiro/2027.'
    );
    const duas = [
      { label: "Outbound", to: "none" as const },
      { label: "Pela meta", to: "here" as const },
    ];
    expect(detailCommissionTags(duas.slice(0, 1), false)).toEqual(["Comissão: não conta"]);
    expect(detailCommissionTags(duas, true)).toEqual([
      "Outbound: não conta",
      "Pela meta: neste mês",
    ]);
    expect(detailCommissionTags([{ label: "Outbound", to: "2027-01" }], false)).toEqual([
      "Comissão: janeiro/2027",
    ]);
  });

  it("adicional: a conta, de que comissão, de que mês, com que taxa e por quê", () => {
    const extra: CompCommissionExtraBreakdown = {
      blockId: "c",
      blockLabel: "50% Outbound",
      recordId: "r",
      title: "Hotel Serra Azul",
      from: "2026-11",
      amount: 5300,
      amountMoney: true,
      kind: "pct",
      appliedRate: 50,
      reason: "Confirmada em dezembro",
      value: 2650,
    };
    const mem = commissionExtraMemory(extra);
    expect(mem.label).toBe("Adicional — Hotel Serra Azul");
    expect(norm(mem.formula ?? "")).toBe("50% × R$ 5.300,00 = R$ 2.650,00");
    expect(mem.note).toBe(
      'Pago à parte da comissão "50% Outbound", com a mesma faixa do mês. Veio de novembro/2026.'
    );
    expect(norm(commissionExtraText(extra))).toBe(
      `50% × R$ 5.300,00 = R$ 2.650,00 — ${mem.note} Motivo: Confirmada em dezembro`
    );
    // Taxa própria, contagem e sem motivo.
    const unidade = commissionExtraMemory({
      ...extra,
      from: undefined,
      reason: undefined,
      kind: "per_unit",
      amount: 2,
      amountMoney: false,
      rate: 30,
      appliedRate: 30,
      value: 60,
    });
    expect(norm(unidade.formula ?? "")).toBe("2 × R$ 30,00 = R$ 60,00");
    expect(unidade.note).toContain("com valor por unidade próprio");
    expect(unidade.note).not.toContain("Veio de");
    expect(unidade.reason).toBeNull();
    // Zerado sempre diz por quê.
    const semFaixa = commissionExtraMemory({ ...extra, appliedRate: null, value: 0 });
    expect(semFaixa.formula).toBeNull();
    expect(semFaixa.note).toContain("Nenhuma faixa foi alcançada no mês");
    const semValor = commissionExtraMemory({ ...extra, amount: null, value: 0 });
    expect(semValor.note).toContain("não soma nada no indicador dela");
  });

  it("adicional: o campo vazio diz o que vai valer", () => {
    expect(routeExtraRateHint("pct", 50)).toBe("Vazio usa a faixa do mês: 50%.");
    expect(norm(routeExtraRateHint("per_unit", 30))).toContain("R$ 30,00");
    expect(norm(routeExtraRateHint("pct", null))).toContain("fica em R$ 0,00");
    expect(routeExtraRateHint("pct", undefined)).toContain("no mês em que ele for pago");
    expect(routeExtraBlockedNote(["Fixo"])).toContain('A comissão "Fixo" não multiplica');
    expect(routeExtraBlockedNote(["Fixo", "Outro"])).toContain('"Fixo" e "Outro"');
  });

  it("adicional: entra na composição do total, ao lado do bônus", () => {
    expect(norm(sheetSummaryNote(0, 100, 50, 2650))).toBe(
      "Comissão R$ 100,00 + Adicional R$ 2.650,00 + Bônus R$ 50,00"
    );
    expect(sheetSummaryNote(0, 100, 50)).not.toContain("Adicional");
    const config: CompPlanConfig = {
      v: 1,
      factors: [
        {
          id: "f1",
          label: "Outbound",
          weightPct: 0,
          metricKey: "comp_o",
          money: true,
          formula: { tokens: [{ kind: "field", ref: "agg:sum:value" }] },
          sources: [],
        },
      ],
      commissions: [
        {
          id: "c",
          label: "Outbound",
          triggerFactorId: "f1",
          basisKind: "factor",
          basisFactorId: "f1",
          tierBy: "realized",
          kind: "pct",
          tiers: [{ fromPct: 0, ratePct: 10 }],
        },
      ],
    };
    const bd = computeEntry(
      config,
      0,
      parseCompEntryInputs({ bonuses: [{ id: "b", label: "Extra", amount: 5 }] }),
      { f1: 1000 },
      {},
      null,
      undefined,
      [{ blockId: "c", recordId: "r", title: "Hotel", amount: 200, reason: "Atraso" }]
    );
    expect(norm(sheetTotalNote(bd))).toContain("Comissão R$ 100,00 + Adicional R$ 20,00 + Bônus R$ 5,00");
    const linhas = entryMemoryLines(config, bd).map(norm);
    const i = linhas.findIndex((l) => l.startsWith("Adicional — Hotel"));
    expect(linhas[i]).toContain("10% × R$ 200,00 = R$ 20,00");
    expect(linhas[i]).toContain("Motivo: Atraso");
    expect(linhas[i + 1]).toBe("Bônus: R$ 5,00");
    expect(linhas.at(-1)).toContain("adicional R$ 20,00");
  });

  it("adicional: tela e planilha dizem que ele não é uma venda como as outras", () => {
    expect(detailCommissionTags([{ label: "Outbound", to: "here", extra: true }], false)).toEqual([
      "Comissão: adicional",
    ]);
    expect(
      detailCommissionTags([{ label: "Outbound", to: "2027-01", extra: true }], true)
    ).toEqual(["Outbound: janeiro/2027, como adicional"]);
    expect(detailCommissionNote("Outbound", [{ to: "here", extra: true }, { to: "here" }])).toBe(
      'A comissão "Outbound" conta diferente deste indicador: 1 registro conta neste mês e 1 registro conta neste mês, como adicional.'
    );
    expect(routeDraftNote([{ to: "here", extra: true }], "2026-12")).toBe(
      "1 registro conta em dezembro/2026, como adicional da comissão."
    );
  });

  it("consequência do que está marcado: diz se a meta muda ou não", () => {
    const base = { commissions: [], factors: [], keptCommissions: [], otherMonth: false };
    expect(routeScopeNotes(base)).toEqual([]);
    expect(routeScopeNotes({ ...base, commissions: ["Outbound"] })).toEqual([
      "Só a comissão muda. Os indicadores, a meta e o atingimento ficam como estão.",
    ]);
    expect(routeScopeNotes({ ...base, commissions: ["Outbound"], otherMonth: true })[1]).toContain(
      "faixa que a pessoa atingir lá"
    );
    const indicador = routeScopeNotes({
      ...base,
      factors: [{ label: "Totais", tierOf: ["Pela meta"] }],
      keptCommissions: ["Pela meta"],
      otherMonth: true,
    });
    expect(indicador).toEqual([
      'A comissão "Pela meta" continua contando os mesmos registros de hoje.',
      'O atingimento de Totais define a faixa de "Pela meta": a taxa pode mudar junto.',
    ]);
  });

  it("abertura avisa que dá para mudar só a comissão, quando o plano tem uma", () => {
    expect(routeIntroNote("2026-12", "2026-12")).not.toContain("comissão");
    expect(routeIntroNote("2026-12", "2026-12", true)).toContain("se muda só a comissão");
  });

  it("depois de aplicar: leitura que falhou não passa em silêncio", () => {
    expect(routeSavedNotes({ recalculated: ["2026-12"], failed: ["2026-12"] })).toEqual([
      "Dezembro/2026 foi recalculado.",
      "Dezembro/2026: parte dos registros não pôde ser lida e o valor pode ter saído menor. Clique em Recalcular nesse mês para tentar de novo.",
    ]);
  });
});
