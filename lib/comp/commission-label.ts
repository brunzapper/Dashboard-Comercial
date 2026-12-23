// Versão: 1.19 | Data: 22/12/2026
// v1.19 (22/12/2026): ADICIONAL DA COMISSÃO — a conta e a explicação dele
// (commissionExtraMemory/commissionExtraText, iguais em tela, PDF, CSV e
// planilha), a parcela nas composições do total e as frases de quem o marca
// (ROUTE_EXTRA_*, routeExtraRate*). As de destino passaram a receber RouteItem:
// "conta em dezembro" e "conta em dezembro, como adicional" são coisas diferentes.
// Versão: 1.18 | Data: 22/12/2026
// v1.18 (22/12/2026): a COMISSÃO pode contar registros à parte do indicador —
// frase e etiqueta de quem difere (detailCommissionNote/detailCommissionTags),
// aviso na memória de cálculo (COMMISSION_OWN_RECORDS_NOTE) e as da pergunta
// "onde isso vale" (ROUTE_*, routeItemCount, routeScopeNotes).
// Versão: 1.17 | Data: 22/12/2026
// v1.17 (22/12/2026): frases de CONTAR EM OUTRO MÊS — os registros levados
// (detailMovedOutNote), os trazidos (detailMovedInNote/detailMovedFromTag), o
// trazido que não atende mais ao indicador (detailBroughtMissingNote) e o aviso
// de valor digitado à mão (detailManualNote). O mês vai sempre por extenso ("dezembro/2026"). As da
// tela "Registros que contam" têm prefixo `route*`: a abertura, o resumo do que
// ainda não foi aplicado e o resultado mês a mês.
// Versão: 1.16 | Data: 28/11/2026
// v1.16: detailDerivedLabel — rótulo do bloco de registros de um indicador
// derivado LINEAR ("Vendas Totais − Vendas Outbound"); detailDerivedNote passa
// a valer só para a conta NÃO linear (sem registros a listar).
// Versão: 1.15 | Data: 27/11/2026
// v1.15: detailDerivedNote — indicador DERIVADO (calculado a partir de outros
// indicadores) não tem registros próprios; a frase diz de onde ele vem.
// Versão: 1.14 | Data: 27/11/2026
// v1.14: detailExcludedNote — quantos registros do recorte foram DESMARCADOS no
// lançamento (fora do realizado e da comissão). Tela e aba Det-<Nome> usam a
// mesma frase.
// Versão: 1.13 | Data: 28/09/2026
// v1.13: detailCreditNote — o critério de crédito do membro (v1.8 do model)
// dito junto da lista: "todo o recorte", "só sem <campo>" ou "inclui sem
// <campo>". Sem a frase, uma lista com registros de outras pessoas (ou sem
// ninguém) lê como erro de cálculo — mesmo motivo do detailTeamNote.
// Versão: 1.12 | Data: 27/08/2026
// v1.12: VOCABULÁRIO DE LEITOR. O demonstrativo é lido por colaboradores e pelo
// RH, não por quem construiu o modelo — então o jargão interno saiu de TODA
// frase visível: "fator" → "indicador", "alvo" → "meta" (o app já se explicava
// com "Alvos são metas", frase-muleta agora removida da grade), "gatilho" →
// "o que define a faixa", "recorte"/"operando" → linguagem comum, e os
// símbolos soltos (⇒, ≥, ≠) viraram palavras. Entram as frases do CONTEXTO do
// topo (competência, mês apurado, situação publicado/prévia, gerado em), do
// RESUMO da folha e da LEGENDA das colunas. Este módulo passa a ser o registro
// ÚNICO dos três exports: o PDF e o CSV deixaram de usar o texto interno.
// v1.11: `detailUnitValueNote` SAIU. A linha "Cada X vale R$ Y" repetia o que
// a fórmula do bloco de comissão diz logo abaixo ("40 (Reuniões) × R$ 12,50 =
// R$ 500,00") e, em fator de dinheiro, era a própria taxa em outras palavras.
// A coluna "Vale (R$)" por registro FICA — lá o número é de cada registro, e
// não está em nenhuma outra coluna.
// Versão: 1.10 | Data: 22/08/2026
// v1.10: `sheetFactorNote` devolve VAZIO para fator de peso 0 — a coluna Valor
// já sai vazia e a frase "não gera valor próprio" (mais o anexo do alvo) era
// comentário repetido em toda linha. Ajuste MANUAL segue sendo dito: é o que
// o leitor não infere das colunas.
// Versão: 1.9 | Data: 22/08/2026
// v1.9: `detailRowPartsNote` — a composição do valor de cada linha do bloco
// fundido (coluna Descrição), que antes ficava só no total do registro.
// Versão: 1.8 | Data: 19/08/2026
// v1.8: a escada de faixas por ATINGIMENTO passa a dizer de que meta os
// percentuais falam — `detailTierLabel` mostra o absoluto de cada degrau e
// `detailTargetNote` declara meta e realizado do gatilho.
// Versão: 1.7 | Data: 17/08/2026
// v1.7: a fusão de operandos passou a ter um bloco PRINCIPAL que recebe os
// demais, então o rótulo genérico `SOMADOS_LABEL` saiu: o bloco usa o rótulo
// do principal e `detailMergedAggNote` diz o que entrou junto.
// `detailSumPartsNote` cobre o subtotal de partes com unidades diferentes.
// Versão: 1.6 | Data: 17/08/2026
// v1.6: MEMÓRIA DE CÁLCULO no lugar da prosa. A conferência virou NUMÉRICA
// (realizado × somado lado a lado, com `DETAIL_DIVERGE_MARK` discreto), então
// `detailReconcileNote` e `DETAIL_COMBINED_NOTE` saíram — no lugar entraram
// a escada de faixas
// (`detailTierLabel`/`detailTierValue`/`detailTierMark`).
// Versão: 1.5 | Data: 16/08/2026
// v1.5: o detalhamento passou a ser por OPERANDO da fórmula, então a
// conferência só compara quando há um número único a confrontar.
// DETAIL_SCOPED_SOURCE_NOTE saiu (o escopo de fonte agora é tratado, não
// avisado); entrou DETAIL_UNSUPPORTED_FIELD_NOTE.
// Versão: 1.4 | Data: 16/08/2026
// v1.4: frases do DETALHAMENTO por registro (`detail*`/`DETAIL_*`) —
// compartilhadas pelo diálogo de conferência da tela e pelas abas Det-<Nome>
// do Google Planilhas (por isso o prefixo `detail`, não `sheet`). A listagem
// é EVIDÊNCIA: as frases confrontam a soma listada com o realizado oficial
// sem nunca afirmar que uma substitui a outra.
// v1.3: demonstrativo por COLABORADOR — `sheetSummaryNote` (composição
// consolidada dos planos da pessoa, no cabeçalho da seção) e
// `SHEET_MEMBER_TOTAL_NOTE` (linha "Total — <nome>"/"Total do mês").
// v1.2: frases do DEMONSTRATIVO do Google Planilhas (`sheetFactorNote`,
// `sheetCommissionSumNote`, `sheetTotalNote`, SHEET_*_NOTE) — linguagem p/
// RH/gestor, sem jargão interno; consumidas só pelo builder
// `lib/export/comp-sheet.ts`. `entryMemoryLines`/`factorPayoutFormula`/
// `commissionMemory` seguem intocados (grade e PDF pinados).
// v1.1: memória da LINHA inteira — `entryMemoryLines` (linha de detalhe da
// grade de Lançamentos) e `factorPayoutFormula` (conta base × peso × ating.,
// também usada no title do Valor). Este módulo segue sendo o DONO ÚNICO dos
// textos pt-BR da memória de cálculo.
// Rótulos pt-BR da MEMÓRIA DE CÁLCULO da comissão por faixas — helper PURO e
// ÚNICO consumido pela grade de Lançamentos (linha de detalhe + popover da
// célula Comissão), pela Visão geral e pela visão do vendedor (my-comp-view).
// Nunca duplique estes textos em componente: o breakdown
// (CompCommissionBlockBreakdown, model.ts) já carrega os campos derivados
// (basis/basisLabel/basisMoney/triggerLabel/triggerMoney) e este módulo só
// formata. Também é o dono dos formatadores pt-BR antes duplicados em
// comp-grid/my-comp-view (fmtMoneyBRL/fmtNumBR).

import { monthKeyLabel } from "@/lib/date/month-labels";

import type { RouteTarget } from "./record-routing";

import type {
  CompBreakdown,
  CompCommissionBlockBreakdown,
  CompCommissionExtraBreakdown,
  CompFactor,
  CompFactorBreakdown,
  CompPlanConfig,
} from "./model";

export const fmtMoneyBRL = (v: number): string =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const fmtNumBR = (v: number): string =>
  v.toLocaleString("pt-BR", { maximumFractionDigits: 2 });

/** Linhas legíveis da memória de UM bloco. */
export interface CommissionMemory {
  // A multiplicação/valor: "44 (Reuniões) × R$ 12,50 = R$ 550,00",
  // "20% × R$ 9.450,00 (Vendas) = R$ 1.890,00", "R$ 750,00 (valor fixo da
  // faixa)". null quando não há faixa/gatilho ou o fator-base está sem
  // realizado (o motivo vai em tierNote).
  formula: string | null;
  // Sempre presente: faixa escolhida + gatilho, ou o motivo do zero.
  tierNote: string;
  // Repasse de memberTiersApplied — o caller decide o sufixo "faixas do membro".
  memberTiers: boolean;
}

// Gatilho/limiar na unidade do tierBy: atingimento em %, realizado em R$ ou
// número conforme o fator gatilho (triggerMoney).
function triggerFmt(cb: CompCommissionBlockBreakdown, v: number): string {
  if (cb.tierBy === "attainment") return `${fmtNumBR(v)}%`;
  return cb.triggerMoney ? fmtMoneyBRL(v) : fmtNumBR(v);
}

export function commissionMemory(
  cb: CompCommissionBlockBreakdown
): CommissionMemory {
  const mem = blockMemory(cb);
  return cb.ownRecords
    ? { ...mem, tierNote: `${mem.tierNote}; ${COMMISSION_OWN_RECORDS_NOTE}` }
    : mem;
}

/**
 * A comissão contou registros diferentes dos do indicador. Sem isto, o valor da
 * conta dela pareceria errado ao lado do realizado.
 */
export const COMMISSION_OWN_RECORDS_NOTE =
  "esta comissão conta registros diferentes dos do indicador";

/** Um adicional pronto para ler: de quem é, a conta e por que está à parte. */
export interface CommissionExtraMemory {
  /** "Adicional — Hotel Serra Azul". */
  label: string;
  /** "50% × R$ 5.300,00 = R$ 2.650,00"; null quando não há o que multiplicar. */
  formula: string | null;
  /** De qual comissão, com que taxa e de que mês ele veio. */
  note: string;
  /** O motivo digitado por quem marcou. */
  reason: string | null;
}

export function commissionExtraMemory(
  x: CompCommissionExtraBreakdown
): CommissionExtraMemory {
  const pct = x.kind === "pct";
  const quem = `Pago à parte da comissão "${x.blockLabel}"`;
  const base = {
    label: `Adicional — ${x.title}`,
    reason: x.reason ?? null,
  };
  const veio = x.from ? ` Veio de ${detailMonthText(x.from)}.` : "";
  // Falha na leitura, registro que deixou de atender às condições ou sem valor:
  // os três chegam aqui como "nada a multiplicar".
  if (!x.amount)
    return {
      ...base,
      formula: null,
      note: `${quem}, mas o registro não soma nada no indicador dela: ${fmtMoneyBRL(0)}.${veio}`,
    };
  if (x.appliedRate == null)
    return {
      ...base,
      formula: null,
      note: `${quem}. Nenhuma faixa foi alcançada no mês e ele não tem ${pct ? "porcentagem própria" : "valor próprio"}: ${fmtMoneyBRL(0)}.${veio}`,
    };
  const qtd = x.amountMoney ? fmtMoneyBRL(x.amount) : fmtNumBR(x.amount);
  const taxa =
    x.rate == null
      ? "com a mesma faixa do mês"
      : pct
        ? "com porcentagem própria"
        : "com valor por unidade próprio";
  return {
    ...base,
    formula: pct
      ? `${fmtNumBR(x.appliedRate)}% × ${qtd} = ${fmtMoneyBRL(x.value)}`
      : `${qtd} × ${fmtMoneyBRL(x.appliedRate)} = ${fmtMoneyBRL(x.value)}`,
    note: `${quem}, ${taxa}.${veio}`,
  };
}

/** A mesma explicação numa linha só (planilha, CSV e memória da linha). */
export function commissionExtraText(x: CompCommissionExtraBreakdown): string {
  const { formula, note, reason } = commissionExtraMemory(x);
  return `${formula ? `${formula} — ` : ""}${note}${reason ? ` Motivo: ${reason}` : ""}`;
}

function blockMemory(cb: CompCommissionBlockBreakdown): CommissionMemory {
  const memberTiers = cb.memberTiersApplied;
  if (cb.triggerValue == null) {
    return {
      formula: null,
      tierNote: "sem base para escolher a faixa (atingimento ou realizado em branco)",
      memberTiers,
    };
  }
  if (cb.tier == null) {
    return {
      formula: null,
      tierNote: `nenhuma faixa alcançada (${cb.triggerLabel}: ${triggerFmt(cb, cb.triggerValue)})`,
      memberTiers,
    };
  }
  const tierNote =
    cb.tierBy === "attainment"
      ? `faixa a partir de ${fmtNumBR(cb.tier.fromPct)}% (atingimento de ${cb.triggerLabel}: ${triggerFmt(cb, cb.triggerValue)})`
      : `faixa a partir de ${triggerFmt(cb, cb.tier.fromPct)} (${cb.triggerLabel}: ${triggerFmt(cb, cb.triggerValue)})`;
  if (cb.kind === "flat") {
    return {
      formula: `${fmtMoneyBRL(cb.tier.amount ?? 0)} (valor fixo da faixa)`,
      tierNote,
      memberTiers,
    };
  }
  // pct/per_unit multiplicam o basis; sem realizado no fator-base o payout é 0.
  if (cb.basis == null) {
    return {
      formula: null,
      tierNote: `${tierNote} — indicador de base sem realizado: ${fmtMoneyBRL(0)}`,
      memberTiers,
    };
  }
  const basisFmt = cb.basisMoney ? fmtMoneyBRL(cb.basis) : fmtNumBR(cb.basis);
  const basisPart = cb.basisLabel ? `${basisFmt} (${cb.basisLabel})` : basisFmt;
  const formula =
    cb.kind === "per_unit"
      ? `${basisPart} × ${fmtMoneyBRL(cb.tier.amount ?? 0)} = ${fmtMoneyBRL(cb.value)}`
      : `${fmtNumBR(cb.tier.ratePct ?? 0)}% × ${basisPart} = ${fmtMoneyBRL(cb.value)}`;
  return { formula, tierNote, memberTiers };
}

/**
 * Conta do Valor por atingimento de um fator com peso — byte-idêntica ao
 * antigo title inline da grade: "R$ 3.000,00 × 40% × 90% = R$ 1.080,00"
 * (mesma fórmula do computeEntry: base × peso/100 × ating./100).
 */
export function factorPayoutFormula(
  base: number,
  weightPct: number,
  attainmentPct: number,
  payout: number
): string {
  return `${fmtMoneyBRL(base)} × ${fmtNumBR(weightPct)}% × ${fmtNumBR(attainmentPct)}% = ${fmtMoneyBRL(payout)}`;
}

/**
 * Memória da LINHA inteira (membro×mês) para a linha de detalhe da grade:
 * um item por fator (conta do payout ou papel de gatilho), um por bloco de
 * comissão (via commissionMemory — nunca reformatar), soma/override da
 * comissão, bônus e a composição do total. A base variável NUNCA soma no
 * total estruturado — ela multiplica DENTRO dos fatores (model.ts) e já
 * aparece na conta de cada um.
 */
export function entryMemoryLines(
  config: CompPlanConfig,
  breakdown: CompBreakdown
): string[] {
  const lines: string[] = [];
  for (const f of config.factors) {
    const b = breakdown.byFactor[f.id];
    if (!b) continue;
    if (f.weightPct > 0) {
      if (b.overridden.payout) {
        // Fórmula aqui mentiria — o payout foi digitado à mão.
        lines.push(`${f.label}: ${fmtMoneyBRL(b.payout)} (manual)`);
      } else if (b.attainmentPct != null) {
        lines.push(
          `${f.label}: ${factorPayoutFormula(breakdown.base, f.weightPct, b.attainmentPct, b.payout)}`
        );
      } else {
        lines.push(
          `${f.label}: sem atingimento (meta ou realizado em branco): ${fmtMoneyBRL(0)}`
        );
      }
    } else {
      const real =
        b.realized != null
          ? `realizado ${f.money ? fmtMoneyBRL(b.realized) : fmtNumBR(b.realized)}`
          : "sem realizado";
      lines.push(`${f.label}: ${real} (usado para definir a faixa da comissão)`);
    }
  }
  for (const cb of breakdown.commissionBlocks) {
    const mem = commissionMemory(cb);
    const suffix = mem.memberTiers ? " · faixas do membro" : "";
    lines.push(
      mem.formula != null
        ? `${cb.label}: ${mem.formula} — ${mem.tierNote}${suffix}`
        : `${cb.label}: ${mem.tierNote}${suffix}`
    );
  }
  const comm = breakdown.commission;
  if (comm != null && (comm.overridden || breakdown.commissionBlocks.length > 1)) {
    const calc = breakdown.commissionBlocks.reduce((a, b) => a + b.value, 0);
    lines.push(
      comm.overridden
        ? `Comissão manual ${fmtMoneyBRL(comm.value)} (calculado ${fmtMoneyBRL(calc)})`
        : `Comissão (soma): ${fmtMoneyBRL(comm.value)}`
    );
  }
  for (const x of breakdown.commissionExtras)
    lines.push(`${commissionExtraMemory(x).label}: ${commissionExtraText(x)}`);
  if (breakdown.bonusTotal !== 0) {
    lines.push(`Bônus: ${fmtMoneyBRL(breakdown.bonusTotal)}`);
  }
  if (breakdown.totalOverridden) {
    lines.push(
      `Total manual: ${breakdown.total != null ? fmtMoneyBRL(breakdown.total) : "—"}`
    );
  } else if (breakdown.totalFormulaError) {
    lines.push("Fórmula do total sem resultado");
  } else if (breakdown.totalFromFormula) {
    lines.push(
      `Total pela fórmula do plano: ${breakdown.total != null ? fmtMoneyBRL(breakdown.total) : "—"}`
    );
  } else {
    // Composição só quando há o que compor (≥ 2 termos não-zero) — com um
    // termo só, a linha do próprio termo já conta a história.
    const terms: string[] = [];
    if (breakdown.factorsTotal !== 0)
      terms.push(`fatores ${fmtMoneyBRL(breakdown.factorsTotal)}`);
    const commValue = comm?.value ?? 0;
    if (commValue !== 0) terms.push(`comissão ${fmtMoneyBRL(commValue)}`);
    if (breakdown.extrasTotal !== 0)
      terms.push(`adicional ${fmtMoneyBRL(breakdown.extrasTotal)}`);
    if (breakdown.bonusTotal !== 0)
      terms.push(`bônus ${fmtMoneyBRL(breakdown.bonusTotal)}`);
    if (terms.length >= 2 && breakdown.total != null) {
      lines.push(`Total: ${terms.join(" + ")} = ${fmtMoneyBRL(breakdown.total)}`);
    }
  }
  return lines;
}

// ============ Frases do DEMONSTRATIVO (Google Planilhas) ============
// Linguagem p/ leitor externo (RH/colaborador): nada de "gatilho", "recorte",
// "operando" ou símbolo matemático solto (⇒, ≥, ≠). O peso já tem coluna
// própria no demonstrativo — a nota conta só a HISTÓRIA do valor. Desde a
// v1.12 este é o registro ÚNICO: o PDF e o CSV também o consomem.

export const SHEET_BASE_NOTE =
  "Não é somada ao total: multiplica o peso × atingimento de cada indicador e já está refletida no valor deles.";

export const SHEET_NO_ENTRY_NOTE = "Sem lançamento neste mês.";

// ---- Contexto do topo da planilha ----
// Responde, antes de qualquer número, as três perguntas que todo leitor faz:
// de que mês é isto, sobre qual desempenho, e se o valor já é final.

/** Mês do PAGAMENTO (competência do demonstrativo). */
export function sheetCompetenciaNote(monthLabel: string): string {
  return `Competência: ${monthLabel}`;
}

/**
 * Mês do DESEMPENHO, quando difere do de pagamento (planos com apuração sobre
 * o mês anterior). É a primeira dúvida de quem vê metas que não batem com o
 * mês — omitir isso é o que gera a pergunta.
 */
export function sheetApuracaoNote(
  apuradoLabel: string,
  /** false = só parte dos planos desloca; dizer isso evita generalizar errado. */
  allPlans: boolean
): string {
  const base = `Desempenho apurado sobre: ${apuradoLabel}`;
  return allPlans
    ? base
    : `${base} — vale para os planos que apuram sobre o mês anterior`;
}

/**
 * Situação da folha. Status MISTO é dito, nunca arredondado para "publicado" —
 * o RH precisa saber que parte ainda pode mudar.
 */
export function sheetStatusNote(published: number, total: number): string {
  if (total === 0) return "Situação: sem lançamentos";
  if (published >= total) return "Situação: publicado";
  if (published === 0) return "Situação: prévia — ainda não publicado";
  return `Situação: prévia — ${fmtNumBR(total - published)} de ${fmtNumBR(total)} lançamentos ainda não publicados`;
}

export function sheetGeneratedNote(date: Date): string {
  return `Gerado em: ${date.toLocaleDateString("pt-BR")}`;
}

// ---- Resumo da folha (uma linha por pessoa, para o RH) ----
export const SHEET_ROSTER_TITLE = "Resumo do mês";
export const SHEET_ROSTER_HEADERS = [
  "Colaborador",
  "Plano",
  "",
  "",
  "",
  "Total (R$)",
  "Situação",
] as const;
export const SHEET_ROSTER_TOTAL_LABEL = "Total geral";
export const SHEET_ROSTER_PUBLISHED = "Publicado";
export const SHEET_ROSTER_DRAFT = "Prévia";

/** Rodapé do resumo: quantas pessoas ele soma. */
export function sheetRosterTotalNote(people: number): string {
  return people === 1 ? "1 colaborador" : `${fmtNumBR(people)} colaboradores`;
}

// ---- Legenda das colunas ----
// Sete colunas sem definição obrigam o leitor a adivinhar. A legenda fecha a
// planilha porque é consulta, não introdução.
export const SHEET_LEGEND_TITLE = "Como ler este demonstrativo";
export const SHEET_LEGEND: readonly (readonly [string, string])[] = [
  ["Indicador", "O que é medido para calcular a remuneração (ex.: Vendas, Reuniões)."],
  ["Meta", "Quanto era esperado no período."],
  ["Realizado", "Quanto a pessoa efetivamente fez."],
  ["Atingimento", "O realizado dividido pela meta, em porcentagem."],
  ["Peso", "Quanto o indicador pesa no cálculo do valor."],
  ["Valor (R$)", "Quanto o indicador gerou em reais."],
  ["Comissão", "Prêmio por faixa, escolhida pelo atingimento ou pelo realizado."],
  ["Base variável", "Valor de referência que multiplica os indicadores. Não é somada ao total."],
  ["Adicional", "Registro pago à parte da conta padrão da comissão, com cálculo e motivo próprios."],
  ["Bônus", "Valores avulsos lançados pela gestão."],
  ["Memória de cálculo", "A conta que levou ao valor daquela linha."],
  ["—", "Não se aplica a esta linha."],
];

/**
 * Nota do fator p/ o demonstrativo (sem prefixo de label — o label vai na
 * coluna Item). Conta principal + anexos discretos com " · ".
 */
export function sheetFactorNote(
  f: CompFactor,
  b: CompFactorBreakdown,
  base: number
): string {
  // Fator de peso 0 não tem conta a mostrar: a coluna Valor já sai vazia, e
  // repetir "não gera valor próprio" em toda linha de todo colaborador é
  // comentário sobre o que a tabela já diz. A célula fica em BRANCO — só uma
  // intervenção MANUAL (que o leitor não tem como inferir das colunas) ainda
  // fala nessa linha.
  const semValorProprio = f.weightPct === 0 && !b.overridden.payout;

  let main = "";
  if (b.overridden.payout) {
    main = "Valor definido manualmente";
  } else if (semValorProprio) {
    main = "";
  } else if (b.attainmentPct != null) {
    main = factorPayoutFormula(base, f.weightPct, b.attainmentPct, b.payout);
  } else {
    main = `Sem atingimento (meta ou realizado em branco): ${fmtMoneyBRL(0)}`;
  }

  const extras: string[] = [];
  // Anexos sobre a META só interessam onde ela vira valor; num indicador de
  // peso 0 a meta já aparece na coluna dela e o resto é ruído.
  if (!semValorProprio) {
    if (b.targetSource === "default") extras.push("Meta padrão do plano");
    else if (b.targetSource === "member") extras.push("Meta padrão do membro");
    if (f.targetCurrency && b.target != null) {
      extras.push(
        b.targetRateMissing
          ? `Sem cotação ${f.targetCurrency} no mês — atingimento não calculado`
          : `Meta em ${f.targetCurrency}` +
              (b.targetBRL != null ? ` (equivale a ${fmtMoneyBRL(b.targetBRL)})` : "")
      );
    }
  }
  if (b.overridden.realized) extras.push("Realizado informado manualmente");
  if (b.overridden.attainmentPct)
    extras.push("Atingimento informado manualmente");
  return [main, ...extras].filter(Boolean).join(" · ");
}

/** Nota da linha "Comissão (total)" do demonstrativo. */
export function sheetCommissionSumNote(
  overridden: boolean,
  calculated: number
): string {
  return overridden
    ? `Ajuste manual (calculado: ${fmtMoneyBRL(calculated)})`
    : "Soma dos blocos de comissão";
}

export const SHEET_MEMBER_TOTAL_NOTE = "Soma dos planos acima.";

/**
 * Rótulo da linha de bônus. Compartilhado pelo demonstrativo do mês e pela aba
 * de detalhamento — a mesma linha nos dois lugares, uma única frase.
 */
export function bonusRowLabel(label: string): string {
  return label ? `Bônus — ${label}` : "Bônus";
}

/**
 * Composição consolidada da remuneração da pessoa (cabeçalho da seção do
 * demonstrativo): "Fatores R$ X + Comissão R$ Y + Bônus R$ Z". Componente
 * estruturalmente ausente (commission null = nenhum plano com blocos) ou
 * zerado fica fora; com menos de 2 termos devolve "" (o total na coluna ao
 * lado já conta a história) — mesma convenção de sheetTotalNote.
 */
export function sheetSummaryNote(
  factors: number,
  commission: number | null,
  bonus: number,
  extras = 0
): string {
  const terms: string[] = [];
  if (factors !== 0) terms.push(`Fatores ${fmtMoneyBRL(factors)}`);
  if (commission != null && commission !== 0)
    terms.push(`Comissão ${fmtMoneyBRL(commission)}`);
  if (extras !== 0) terms.push(`Adicional ${fmtMoneyBRL(extras)}`);
  if (bonus !== 0) terms.push(`Bônus ${fmtMoneyBRL(bonus)}`);
  return terms.length >= 2 ? terms.join(" + ") : "";
}

// ============ Frases do DETALHAMENTO por registro ============
// Compartilhadas pelo diálogo de conferência da tela e pelas abas Det-<Nome>
// do Google Planilhas — por isso o prefixo é `detail`, não `sheet`. Regra do
// módulo: a listagem é EVIDÊNCIA; o realizado oficial continua vindo do
// cálculo. As frases nunca afirmam que a soma listada É o realizado.

export const DETAIL_BACK_NOTE = "← Voltar para a visão geral";

export const DETAIL_EMPTY_NOTE =
  "Nenhum registro considerado neste indicador neste período.";

/**
 * Crédito de equipe ligado: a lista traz registros em nome de OUTRAS pessoas.
 * Sem esta frase o líder vê nomes que não são o dele e conclui que a conta
 * está errada — a explicação tem de vir junto do dado, não do suporte.
 */
export function detailTeamNote(names: string[]): string {
  const quem =
    names.length === 1
      ? names[0]
      : `${names.slice(0, -1).join(", ")} e ${names[names.length - 1]}`;
  return `Inclui registros da equipe creditada a este membro: ${quem}.`;
}

/**
 * Critério de crédito do membro fora do padrão (v1.13): a lista NÃO é "os
 * registros dele". `field` = rótulo do campo que identifica o membro
 * (Responsável, ou o campo escolhido no indicador).
 */
export function detailCreditNote(
  mode: "all" | "unassigned" | "own_and_unassigned",
  field: string
): string {
  if (mode === "all")
    return "Este membro recebe sobre todos os registros do indicador, de qualquer pessoa — sem critério de membro.";
  if (mode === "unassigned")
    return `Este membro recebe sobre os registros sem ${field} preenchido.`;
  return `Inclui também os registros sem ${field} preenchido.`;
}

export const DETAIL_DROPPED_FILTER_NOTE =
  "Uma das condições deste indicador não pôde ser aplicada a esta lista — os registros abaixo podem ser mais amplos que os usados no cálculo.";

export const DETAIL_UNSUPPORTED_FIELD_NOTE =
  "Esta lista não consegue reproduzir exatamente o filtro usado no cálculo — os registros abaixo podem ser mais amplos que os que entraram no valor.";

/**
 * Nota do bloco que RECEBEU outros operandos (engrenagem): o rótulo do bloco
 * segue sendo o do principal, então é aqui que se diz o que entrou junto —
 * sem isso o subtotal cresceria sem explicação.
 */
export function detailMergedAggNote(
  principal: string,
  folded: string[],
  total: number
): string {
  return detailAggNote([principal, ...folded].join(" + "), total);
}

/**
 * O que compõe o valor de UMA linha do bloco fundido:
 * "R$ 1.000,00 de Implementação + R$ 3.000,00 de MRR do contrato". Sem isto o
 * registro mostra só o total e não se sabe o que entrou nele.
 */
export function detailRowPartsNote(
  parts: { label: string; value: number }[],
  money: boolean
): string {
  const fmt = money ? fmtMoneyBRL : fmtNumBR;
  return parts.map((p) => `${fmt(p.value)} de ${p.label}`).join(" + ");
}

/**
 * Parcelas do subtotal quando as partes não compartilham unidade (soma em R$
 * dobrada com contagem). Somar daria um número sem significado; mostrar as
 * parcelas mantém o cálculo visível.
 */
export function detailSumPartsNote(
  parts: { label: string; value: number; money: boolean }[]
): string {
  return parts
    .map((p) => `${p.label}: ${p.money ? fmtMoneyBRL(p.value) : fmtNumBR(p.value)}`)
    .join(" · ");
}

/** Cabeçalho do bloco: o que a coluna de valor mostra e quantos registros entraram. */
export function detailAggNote(aggLabel: string, total: number): string {
  const registros =
    total === 1
      ? "1 registro considerado"
      : `${fmtNumBR(total)} registros considerados`;
  return `${aggLabel} · ${registros}`;
}

/** Aviso de janela: a listagem mostra só os primeiros N do recorte. */
export function detailTruncatedNote(shown: number, total: number): string {
  return `Mostrando os ${fmtNumBR(shown)} primeiros de ${fmtNumBR(total)} registros.`;
}

/** Registros desmarcados no lançamento: não entram no realizado nem na comissão. */
export function detailExcludedNote(count: number): string {
  return count === 1
    ? "1 registro foi desconsiderado neste mês e não entra no cálculo."
    : `${fmtNumBR(count)} registros foram desconsiderados neste mês e não entram no cálculo.`;
}

/** "2026-12" → "dezembro/2026": o mês dentro de uma frase. */
export function detailMonthText(ym: string): string {
  return monthKeyLabel(ym).toLowerCase();
}

/** ["a", "b", "c"] → "a, b e c". */
export function joinPt(items: string[]): string {
  return items.length > 1
    ? `${items.slice(0, -1).join(", ")} e ${items[items.length - 1]}`
    : items.join("");
}

/** "2 de novembro/2026 e 1 de outubro/2026" — quantos por mês, em ordem. */
function countByMonth(months: string[], prep: string): string {
  const counts = new Map<string, number>();
  for (const m of [...months].sort()) counts.set(m, (counts.get(m) ?? 0) + 1);
  return joinPt(
    [...counts].map(([ym, n]) => `${fmtNumBR(n)} ${prep} ${detailMonthText(ym)}`)
  );
}

/** Registros da lista que contam em OUTRO mês (um item por registro). */
export function detailMovedOutNote(to: string[]): string {
  if (to.length === 1)
    return `1 registro conta em ${detailMonthText(to[0])}, não neste mês.`;
  if (new Set(to).size === 1)
    return `${fmtNumBR(to.length)} registros contam em ${detailMonthText(to[0])}, não neste mês.`;
  return `${fmtNumBR(to.length)} registros contam em outros meses, não neste: ${countByMonth(to, "em")}.`;
}

/** Registros trazidos de outro mês que estão na lista (um item por registro). */
export function detailMovedInNote(from: string[]): string {
  if (from.length === 1)
    return `1 registro veio de ${detailMonthText(from[0])} para contar neste mês.`;
  if (new Set(from).size === 1)
    return `${fmtNumBR(from.length)} registros vieram de ${detailMonthText(from[0])} para contar neste mês.`;
  return `${fmtNumBR(from.length)} registros vieram de outros meses para contar neste: ${countByMonth(from, "de")}.`;
}

/** Etiqueta da linha trazida de outro mês. */
export function detailMovedFromTag(ym: string): string {
  return `Veio de ${detailMonthText(ym)}`;
}

/**
 * Trazido de outro mês que não apareceu na conta: mudou de dono, de etapa ou
 * de valor e não atende mais às condições do indicador. Sem o aviso, o número
 * mudaria sem ninguém saber por quê.
 */
export function detailBroughtMissingNote(count: number): string {
  return count === 1
    ? "1 registro trazido de outro mês não entrou no cálculo: ele não atende mais às condições deste indicador."
    : `${fmtNumBR(count)} registros trazidos de outros meses não entraram no cálculo: eles não atendem mais às condições deste indicador.`;
}

/** "em janeiro/2027" | "neste mês" | null (não conta em mês nenhum). */
function targetText(to: RouteTarget): string | null {
  if (to === "none") return null;
  return to === "here" ? "neste mês" : `em ${detailMonthText(to)}`;
}

/** Onde um registro conta e se é como adicional da comissão. */
export interface RouteItem {
  to: RouteTarget;
  extra?: boolean;
}

/** "1 registro não conta e 2 registros contam em janeiro/2027" (sem ponto). */
function countByTarget(
  items: RouteItem[],
  text: (item: RouteItem, one: boolean) => string
): string {
  const counts = new Map<string, { item: RouteItem; n: number }>();
  for (const item of items) {
    const key = `${item.to}${item.extra ? "+" : ""}`;
    counts.set(key, { item, n: (counts.get(key)?.n ?? 0) + 1 });
  }
  return joinPt(
    [...counts.values()]
      // Quem conta aqui, quem não conta e, por último, os meses em ordem.
      .sort(({ item: a }, { item: b }) => {
        const rank = ({ to }: RouteItem) =>
          to === "here" ? 0 : to === "none" ? 1 : 2;
        return (
          rank(a) - rank(b) ||
          a.to.localeCompare(b.to) ||
          Number(a.extra ?? false) - Number(b.extra ?? false)
        );
      })
      .map(
        ({ item, n }) =>
          `${n === 1 ? "1 registro" : `${fmtNumBR(n)} registros`} ${text(item, n === 1)}`
      )
  );
}

/**
 * Registros que uma comissão conta diferente do indicador em tela (um destino
 * por registro). Vale para os dois lados: tanto faz se quem saiu do padrão foi a
 * comissão ou o indicador.
 */
export function detailCommissionNote(label: string, items: RouteItem[]): string {
  const quem = countByTarget(items, ({ to, extra }, one) => {
    const onde = targetText(to);
    return onde == null
      ? one ? "não conta" : "não contam"
      : `${one ? "conta" : "contam"} ${onde}${extra ? ", como adicional" : ""}`;
  });
  return `A comissão "${label}" conta diferente deste indicador: ${quem}.`;
}

/**
 * Etiquetas curtas da linha para as comissões que a contam diferente do
 * indicador. O nome da comissão só entra quando há mais de uma a distinguir.
 */
export function detailCommissionTags(
  commissions: (RouteItem & { label: string })[],
  named: boolean
): string[] {
  return commissions.map(({ label, to, extra }) => {
    const quem = named ? label : "Comissão";
    if (to === "here") return `${quem}: ${extra ? "adicional" : "neste mês"}`;
    if (to === "none") return `${quem}: não conta`;
    return `${quem}: ${detailMonthText(to)}${extra ? ", como adicional" : ""}`;
  });
}

/**
 * O indicador aberto não tem ajuste nenhum, mas outro tem: quem veio pelo
 * "1 ajuste" da grade precisa saber onde ele está.
 */
export function detailElsewhereNote(labels: string[]): string {
  return `Os registros ajustados deste mês estão em ${joinPt(labels)}: clique ${labels.length === 1 ? "nesse indicador" : "num desses indicadores"}, acima, para ver.`;
}

/** Marca, na planilha, da linha que só a comissão conta neste mês. */
export const SHEET_ONLY_COMMISSION_TAG = "só na comissão, fora do subtotal";
/** Idem, para quem a comissão paga como adicional. */
export const SHEET_ONLY_EXTRA_TAG = "adicional da comissão, fora do subtotal";

/** Etiqueta de quem está na lista só porque uma comissão o trouxe. */
export function detailOnlyCommissionTag(origin: string): string {
  return `De ${detailMonthText(origin)}, só para a comissão`;
}

/** Valor digitado à mão no lançamento vence a conta feita com os registros. */
export function detailManualNote(labels: string[]): string {
  return `Há valor digitado à mão neste lançamento (${labels.join(", ")}). Ele vale mais que o cálculo: enquanto estiver lá, mudar os registros pode não alterar o que a pessoa recebe.`;
}

/**
 * Rótulo da conta de um derivado LINEAR, na ordem da fórmula: origens com
 * coeficiente positivo somam, negativo subtrai ("Vendas Totais − Vendas
 * Outbound"). É o cabeçalho do bloco de registros do derivado.
 */
export function detailDerivedLabel(parts: { label: string; coef: number }[]): string {
  return parts
    .map((p, i) => {
      const sign = p.coef < 0 ? "−" : "+";
      const mult = Math.abs(p.coef) !== 1 ? `${fmtNumBR(Math.abs(p.coef))} × ` : "";
      return i === 0 && p.coef > 0 ? `${mult}${p.label}` : `${sign} ${mult}${p.label}`;
    })
    .join(" ");
}

/**
 * Indicador DERIVADO com conta NÃO linear (razão, constante…): não há
 * registro a listar — um registro não "vale metade" numa divisão.
 */
export function detailDerivedNote(sourceLabels: string[]): string {
  if (sourceLabels.length === 0)
    return "Este indicador é calculado a partir de outros indicadores do plano e não tem registros próprios.";
  return `Este indicador é calculado a partir de ${sourceLabels.join(", ")} e não tem registros próprios — confira os registros nesses indicadores.`;
}

// ============ Frases da tela "Registros que contam" ============

/**
 * Abertura da tela. Quando o plano apura o mês anterior, o mês do registro e o
 * da remuneração são diferentes — é a primeira coisa a dizer, senão a lista de
 * dezembro só com datas de novembro parece errada.
 */
export function routeIntroNote(
  ym: string,
  apurado: string,
  /** O plano tem comissão que pode contar registros à parte do indicador? */
  hasCommissions = false,
  /** Alguma comissão do plano aceita pagar um registro como adicional? */
  hasExtras = false
): string {
  const quais =
    ym === apurado
      ? `Todo registro de ${detailMonthText(ym)} conta por padrão.`
      : `A remuneração de ${detailMonthText(ym)} paga os registros de ${detailMonthText(apurado)}, e todos contam por padrão.`;
  const onde = hasCommissions
    ? " Antes de aplicar, você marca se muda só a comissão ou também os indicadores e a meta."
    : "";
  const adicional = hasExtras
    ? ` Para pagar um registro à parte dos outros, com cálculo e motivo próprios, escolha "${ROUTE_EXTRA_CHOICE}".`
    : "";
  return `${quais} Se algum não deve contar, ou deve contar em outro mês, mude em "Conta em" e aplique.${adicional}${onde}`;
}

/** O que foi escolhido na tela e ainda não vale (um destino por registro). */
export function routeDraftNote(items: RouteItem[], ym: string): string {
  if (items.length === 0) return "";
  const quem = countByTarget(items, ({ to, extra }, one) => {
    if (to === "none") return one ? "não conta" : "não contam";
    const mes = detailMonthText(to === "here" ? ym : to);
    if (extra)
      return `${one ? "conta" : "contam"} em ${mes}, como adicional da comissão`;
    if (to === "here") return `${one ? "volta" : "voltam"} a contar em ${mes}`;
    return `${one ? "conta" : "contam"} em ${mes}`;
  });
  return `${quem}.`;
}

export const ROUTE_COMMISSIONS_TITLE = "Comissões";
export const ROUTE_COMMISSIONS_HINT = "Muda o que a pessoa recebe.";
export const ROUTE_FACTORS_TITLE = "Indicadores";
export const ROUTE_FACTORS_HINT = "Muda o realizado, a meta batida e o atingimento.";

/** A opção do "Conta em" que separa o registro da conta padrão. */
export const ROUTE_EXTRA_CHOICE = "Adicional da comissão";
export const ROUTE_EXTRA_CHOICE_HINT =
  "Pago à parte dos outros, em linha própria perto do bônus.";
export const ROUTE_EXTRA_LABEL = "Pagar como adicional, à parte dos outros registros";
export const ROUTE_EXTRA_HINT =
  "Sai da conta padrão da comissão e ganha uma linha própria perto do bônus, com o cálculo dele e o motivo.";
export const ROUTE_EXTRA_REASON_LABEL = "Motivo (aparece ao lado do valor)";
export const ROUTE_EXTRA_REASON_PLACEHOLDER =
  "Ex.: venda de novembro confirmada só em dezembro";
/** Vários registros escolhidos, cada um com o seu: vazio não apaga nenhum. */
export const ROUTE_EXTRA_MIXED = "Cada um tem o seu; escreva para trocar todos";
/** Acima dos adicionais do mês, no painel de registros. */
export const DETAIL_EXTRAS_TITLE = "Pagos à parte neste mês (adicional)";

export function routeExtraRateLabel(kind: "pct" | "per_unit", label: string): string {
  return kind === "pct"
    ? `Porcentagem em "${label}"`
    : `Valor por unidade em "${label}" (R$)`;
}

/**
 * O que acontece com o campo da taxa vazio. `rate` é a da faixa do mês em tela;
 * undefined = o registro vai para outro mês, cuja faixa ainda não se sabe.
 */
export function routeExtraRateHint(
  kind: "pct" | "per_unit",
  rate: number | null | undefined
): string {
  if (rate === undefined)
    return "Vazio usa a faixa que a pessoa atingir no mês em que ele for pago.";
  if (rate == null)
    return `Nenhuma faixa foi alcançada neste mês: vazio, o adicional fica em ${fmtMoneyBRL(0)}.`;
  return `Vazio usa a faixa do mês: ${kind === "pct" ? `${fmtNumBR(rate)}%` : fmtMoneyBRL(rate)}.`;
}

/** Comissão marcada que não tem como separar um registro. */
export function routeExtraBlockedNote(labels: string[]): string {
  const aspas = joinPt(labels.map((l) => `"${l}"`));
  return labels.length === 1
    ? `A comissão ${aspas} não multiplica o valor de cada registro, então nela não há adicional: ele conta junto com os outros.`
    : `As comissões ${aspas} não multiplicam o valor de cada registro, então nelas não há adicional: ele conta junto com os outros.`;
}

/** Quantos dos registros escolhidos entram neste item; null = todos. */
export function routeItemCount(affected: number, chosen: number): string | null {
  return affected < chosen
    ? `${fmtNumBR(affected)} de ${fmtNumBR(chosen)} registros`
    : null;
}

/**
 * Consequência do que está marcado, em frases. É aqui que a pessoa confere se
 * vai mexer só no pagamento ou também na meta — antes de aplicar.
 */
export function routeScopeNotes(args: {
  /** Rótulos marcados e, dos indicadores, as comissões cuja faixa eles definem. */
  commissions: string[];
  factors: { label: string; tierOf: string[] }[];
  /** Comissões afetadas que ficaram de fora. */
  keptCommissions: string[];
  /** Algum registro vai contar em outro mês? */
  otherMonth: boolean;
}): string[] {
  const { commissions, factors, keptCommissions } = args;
  if (commissions.length + factors.length === 0) return [];
  const aspas = (l: string) => `"${l}"`;
  const out: string[] = [];
  if (factors.length === 0)
    out.push("Só a comissão muda. Os indicadores, a meta e o atingimento ficam como estão.");
  else if (keptCommissions.length > 0)
    out.push(
      `${keptCommissions.length === 1 ? "A comissão" : "As comissões"} ${joinPt(keptCommissions.map(aspas))} ${keptCommissions.length === 1 ? "continua contando" : "continuam contando"} os mesmos registros de hoje.`
    );
  for (const f of factors)
    if (f.tierOf.length > 0)
      out.push(
        `O atingimento de ${f.label} define a faixa de ${joinPt(f.tierOf.map(aspas))}: a taxa pode mudar junto.`
      );
  if (args.otherMonth && commissions.length > 0)
    out.push("No outro mês, a comissão é paga com a faixa que a pessoa atingir lá.");
  return out;
}

/** O que aconteceu com cada mês depois de aplicar. */
export function routeSavedNotes(res: {
  recalculated?: string[];
  pending?: string[];
  failed?: string[];
  republish?: string[];
}): string[] {
  const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
  const meses = (list: string[]) => cap(joinPt(list.map(detailMonthText)));
  const out: string[] = [];
  const { recalculated = [], pending = [], failed = [], republish = [] } = res;
  if (recalculated.length > 0)
    out.push(
      `${meses(recalculated)} ${recalculated.length === 1 ? "foi recalculado" : "foram recalculados"}.`
    );
  if (pending.length > 0)
    out.push(
      pending.length === 1
        ? `${meses(pending)} ainda não foi recalculado: abra esse mês e clique em Recalcular para a mudança valer lá.`
        : `${meses(pending)} ainda não foram recalculados: abra cada um e clique em Recalcular para a mudança valer lá.`
    );
  if (failed.length > 0)
    out.push(
      `${meses(failed)}: parte dos registros não pôde ser lida e o valor pode ter saído menor. Clique em Recalcular ${failed.length === 1 ? "nesse mês" : "em cada mês"} para tentar de novo.`
    );
  if (republish.length > 0)
    out.push(
      republish.length === 1
        ? `${meses(republish)} já estava publicado: publique de novo para a base e os dashboards receberem o valor novo.`
        : `${meses(republish)} já estavam publicados: publique cada um de novo para a base e os dashboards receberem o valor novo.`
    );
  return out;
}

/** Limiar de um degrau da escada, na unidade do gatilho. */
export function detailTierLabel(
  fromPct: number,
  tierBy: "attainment" | "realized",
  money: boolean,
  /**
   * META do gatilho. Com faixas por ATINGIMENTO, "50%" sozinho é percentual de
   * coisa nenhuma — com a meta o degrau mostra também quanto isso é em
   * absoluto. Ausente (sem alvo apurado) mantém só o percentual: inventar o
   * absoluto seria pior que não mostrá-lo.
   */
  target?: number | null
): string {
  if (tierBy === "attainment") {
    const pct = `A partir de ${fmtNumBR(fromPct)}%`;
    if (target == null) return pct;
    const abs = (target * fromPct) / 100;
    return `${pct} (${money ? fmtMoneyBRL(abs) : fmtNumBR(abs)})`;
  }
  return `A partir de ${money ? fmtMoneyBRL(fromPct) : fmtNumBR(fromPct)}`;
}

/**
 * Declara a META que a escada de atingimento usa como referência, com o
 * realizado ao lado. Sem isso o leitor vê "não alcançada" sem saber o alvo.
 * null quando não há meta apurada — aí a escada fala só em percentual.
 */
export function detailTargetNote(
  triggerLabel: string,
  target: number | null,
  realized: number | null,
  money: boolean
): string | null {
  if (target == null) return null;
  const fmt = money ? fmtMoneyBRL : fmtNumBR;
  const meta = `Meta de ${triggerLabel}: ${fmt(target)}`;
  if (realized == null) return meta;
  const pct = target !== 0 ? ` = ${fmtNumBR((realized / target) * 100)}%` : "";
  return `${meta} · realizado ${fmt(realized)}${pct}`;
}

/**
 * Valor do degrau JÁ formatado — a unidade muda por tipo de bloco (% na
 * comissão percentual, R$ nas de valor fixo/por unidade), então mandar texto é
 * mais honesto que um número cru que a planilha formataria de um jeito só.
 */
export function detailTierValue(
  rung: { ratePct?: number; amount?: number },
  kind: "pct" | "flat" | "per_unit"
): string {
  if (kind === "pct")
    return rung.ratePct != null ? `${fmtNumBR(rung.ratePct)}%` : "";
  return rung.amount != null ? fmtMoneyBRL(rung.amount) : "";
}

/** Marcador do degrau: a aplicada, as alcançadas e as que ficaram acima. */
export const DETAIL_TIER_APPLIED = "faixa aplicada";
export const DETAIL_TIER_REACHED = "alcançada";
export const DETAIL_TIER_MISSED = "não alcançada";

export function detailTierMark(applied: boolean, reached: boolean): string {
  if (applied) return DETAIL_TIER_APPLIED;
  return reached ? DETAIL_TIER_REACHED : DETAIL_TIER_MISSED;
}

/** Marca discreta de divergência no subtotal (os números ficam lado a lado). */
export const DETAIL_DIVERGE_MARK = "difere do realizado";

/** Nota da linha "Total" do bloco no demonstrativo. */
export function sheetTotalNote(breakdown: CompBreakdown): string {
  if (breakdown.totalOverridden) return "Total definido manualmente";
  if (breakdown.totalFormulaError)
    return "Fórmula do total sem resultado — revise o plano";
  if (breakdown.totalFromFormula)
    return "Total calculado pela fórmula do plano";
  const terms: string[] = [];
  if (breakdown.factorsTotal !== 0)
    terms.push(`Fatores ${fmtMoneyBRL(breakdown.factorsTotal)}`);
  const commValue = breakdown.commission?.value ?? 0;
  if (commValue !== 0) terms.push(`Comissão ${fmtMoneyBRL(commValue)}`);
  if (breakdown.extrasTotal !== 0)
    terms.push(`Adicional ${fmtMoneyBRL(breakdown.extrasTotal)}`);
  if (breakdown.bonusTotal !== 0)
    terms.push(`Bônus ${fmtMoneyBRL(breakdown.bonusTotal)}`);
  return terms.length >= 2 ? terms.join(" + ") : "";
}
