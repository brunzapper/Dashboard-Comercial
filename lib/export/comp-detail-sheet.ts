// Versão: 1.11 | Data: 22/12/2026
// v1.11 (22/12/2026): ADICIONAIS da comissão antes dos bônus, e a linha do
// registro diz quando ele foi pago à parte.
// Versão: 1.10 | Data: 22/12/2026
// v1.10 (22/12/2026): COMISSÃO com escolha própria — a linha que só a comissão
// conta neste mês entra marcada ("só na comissão, fora do subtotal"), a que ela
// conta em outro lugar leva a etiqueta, e uma linha `info` diz o que mudou por
// comissão. O subtotal segue sendo o do indicador.
// Versão: 1.9 | Data: 22/12/2026
// v1.9 (22/12/2026): CONTAR EM OUTRO MÊS — o registro levado sai da aba (não
// foi pago neste mês) e uma linha `info` diz para qual foi; o trazido entra com
// o mês de origem ao lado do nome, porque a data dele é de outro mês e sem isso
// a aba pareceria errada. Só kinds existentes: o .gs não muda.
// Versão: 1.8 | Data: 27/11/2026
// v1.8: registros DESMARCADOS no lançamento saem da aba (não entram no que foi
// pago) e uma linha `info` diz quantos — kind existente, sem republicar o .gs.
// Versão: 1.7 | Data: 28/08/2026
// v1.7: linhas de BÔNUS por plano (kind `bonus`, já existente na whitelist e
// já formatado pelo .gs — não exige republicar o script). O bônus não tem
// registros por trás, mas ENTRA no total do mês; sem estas linhas a aba
// fechava com um "Total" que incluía um valor que não aparecia nela.
// Rótulo compartilhado com a aba do mês via bonusRowLabel (commission-label).
// Versão: 1.6 | Data: 22/08/2026
// v1.6: saiu a linha "Cada X vale R$ Y" — a fórmula do bloco de comissão logo
// abaixo já diz o valor por unidade. A coluna "Vale (R$)" por registro fica.
// Versão: 1.5 | Data: 22/08/2026
// v1.5: coluna "Descrição" em bloco fundido — a composição do valor de cada
// linha ("R$ 1.000,00 de Implementação + R$ 3.000,00 de MRR do contrato").
// Versão: 1.4 | Data: 19/08/2026
// v1.4: a coluna "Operando" saiu (bloco fundido agora traz UMA linha por
// registro, sem origem única) e a escada por atingimento declara a meta.
// Versão: 1.3 | Data: 17/08/2026
// v1.3: fusão detectada por `mergedFrom` (não mais pelo rótulo "Somados", que
// saiu quando o bloco passou a herdar o rótulo do PRINCIPAL) e subtotal com as
// parcelas quando as partes dobradas têm unidades diferentes.
// Versão: 1.2 | Data: 17/08/2026
// v1.2: MEMÓRIA DE CÁLCULO no lugar da prosa — a coluna de texto do cabeçalho
// do fator carrega a conta do payout, entra a linha "cada X vale R$ Y", a
// escada de faixas (com as NÃO alcançadas visíveis, que é o que explica a
// aplicada), a coluna "Vale (R$)" por registro e o bloco de comissão do plano.
// A conferência virou numérica (realizado × somado lado a lado).
// Versão: 1.1 | Data: 16/08/2026
// v1.1: um sub-bloco por OPERANDO da fórmula (é assim que o cálculo consulta —
// ver lib/comp/detail.ts). Com um operando só, o cabeçalho do fator já o
// descreve e a conferência mora no subtotal; com dois ou mais, cada operando
// ganha cabeçalho e subtotal próprios e o fator avisa que o valor vem da
// combinação — nada de comparar um Σ que não corresponde ao número.
// Versão: 1.0 | Data: 16/08/2026
// Builder PURO das abas de DETALHAMENTO por colaborador (Det-<Nome>) do export
// p/ Google Planilhas — payload v3. Consome a matriz do núcleo
// lib/comp/detail.ts (que é o mesmo do diálogo de conferência da tela) e a
// converte no grid de largura FIXA (COMP_SHEET_COLS) com `kinds` paralelo às
// rows; o Apps Script formata por kind e resolve os hiperlinks.
//
// A aba é EVIDÊNCIA: cada bloco de fator mostra o realizado OFICIAL no
// cabeçalho e a soma dos registros listados no subtotal, com a nota de
// conferência do commission-label (dono único das frases pt-BR) explicando
// quando os dois divergem. Nunca apresente a soma listada como "o realizado".
//
// A cada export a aba é recriada do zero (clear()) e só com o período pedido —
// abas Det-* órfãs são removidas pelo script.
import {
  bonusRowLabel,
  commissionExtraMemory,
  commissionExtraText,
  DETAIL_BACK_NOTE,
  DETAIL_DIVERGE_MARK,
  DETAIL_EMPTY_NOTE,
  SHEET_ONLY_COMMISSION_TAG,
  SHEET_ONLY_EXTRA_TAG,
  detailCommissionNote,
  detailCommissionTags,
  detailExcludedNote,
  detailMovedFromTag,
  detailMovedInNote,
  detailMovedOutNote,
  detailTierLabel,
  detailTierMark,
  detailRowPartsNote,
  detailSumPartsNote,
  detailTargetNote,
  detailTierValue,
  type RouteItem,
} from "@/lib/comp/commission-label";
import type {
  CompDetailCommission,
  CompDetailFactor,
  CompDetailMember,
  CompDetailOperand,
} from "@/lib/comp/detail";
import { rowCounts } from "@/lib/comp/record-routing";
import type {
  CompSheetPayloadSheet,
  CompSheetRowKind,
} from "@/lib/comp/sheets-export";

import { COMP_SHEET_COLS, padSheetRow, type SheetCell, type SheetRow } from "./comp-sheet";

/**
 * Cabeçalho da tabela de registros (a 6ª coluna é o rótulo do valor do fator).
 * Em bloco FUNDIDO a 4ª vira "Descrição": ali o valor da linha soma campos
 * diferentes, e é isso que o leitor precisa ver. Em bloco de um operando só o
 * cabeçalho da coluna de valor já diz o que está somado, então fica o
 * responsável.
 */
function detailHeaderCells(valueLabel: string, merged: boolean): SheetCell[] {
  return [
    "Data",
    "Registro",
    // "Base" colidia com "Base variável" (o R$ que multiplica os indicadores)
    // na MESMA planilha — aqui é a fonte de onde o registro veio.
    "Origem",
    merged ? "Descrição" : "Responsável",
    "Etapa",
    valueLabel,
    // "Vale (R$)" era lido como vale-refeição/vale-transporte num documento
    // que circula no RH.
    "Quanto gerou (R$)",
  ];
}

/** Escada de faixas + memória de UM bloco de comissão. */
function pushCommission(
  c: CompDetailCommission,
  push: (kind: CompSheetRowKind, cells: SheetCell[], link?: string | null) => void
) {
  push("detailFactorMoney", [c.label, "", "", "", "", c.value, c.formula ?? ""]);
  push("detailMemory", [c.tierNote]);
  // A escada por atingimento só faz sentido com a meta declarada.
  const meta =
    c.tierBy === "attainment"
      ? detailTargetNote(
          c.triggerLabel,
          c.triggerTarget,
          c.triggerRealized,
          c.triggerMoney
        )
      : null;
  if (meta) push("detailMemory", [meta]);
  for (const t of c.tiers) {
    push(t.applied ? "detailTierApplied" : "detailTier", [
      detailTierLabel(t.fromPct, c.tierBy, c.triggerMoney, c.triggerTarget),
      "",
      "",
      "",
      "",
      detailTierValue(t, c.kind),
      detailTierMark(t.applied, t.reached),
    ]);
  }
}

function pushOperand(
  operand: CompDetailOperand,
  money: boolean,
  // Rótulo próprio só quando o fator tem mais de um operando — com um só, o
  // cabeçalho do fator já disse tudo e repetir seria ruído.
  withHeader: boolean,
  /** Realizado a confrontar; null quando não há número único a comparar. */
  compareTo: number | null,
  push: (kind: CompSheetRowKind, cells: SheetCell[], link?: string | null) => void
) {
  if (withHeader) {
    push(money ? "detailFactorMoney" : "detailFactor", [
      operand.label,
      "",
      "",
      "",
      "",
      "",
      operand.aggNote,
    ]);
  }
  for (const warning of operand.warnings) push("info", [warning]);
  if (operand.rows.length === 0) {
    push("info", [DETAIL_EMPTY_NOTE]);
    return;
  }
  const merged = operand.mergedFrom.length > 0;
  // Quem não conta neste mês (desmarcado ou levado para outro) fica fora da aba
  // — quem lê a planilha confere o que foi pago; a linha de aviso diz quantos
  // saíram e para onde. Os trazidos entram, com o mês de origem ao lado do nome.
  // Quem veio só por uma comissão nunca foi deste mês para o indicador: quem
  // fala dele é a frase da comissão.
  const doIndicador = operand.rows.filter(
    (r) => r.movedFrom != null || r.origin == null
  );
  const desmarcados = doIndicador.filter((r) => r.excluded).length;
  if (desmarcados > 0) push("info", [detailExcludedNote(desmarcados)]);
  const levados = doIndicador.flatMap((r) =>
    r.movedTo && !r.excluded ? [r.movedTo] : []
  );
  if (levados.length > 0) push("info", [detailMovedOutNote(levados)]);
  const trazidos = operand.rows.flatMap((r) =>
    r.movedFrom && rowCounts(r) ? [r.movedFrom] : []
  );
  if (trazidos.length > 0) push("info", [detailMovedInNote(trazidos)]);
  const porComissao = new Map<string, RouteItem[]>();
  for (const c of operand.rows.flatMap((r) => r.commissions))
    porComissao.set(c.label, [...(porComissao.get(c.label) ?? []), c]);
  for (const [label, items] of porComissao)
    push("info", [detailCommissionNote(label, items)]);
  push("detailHeader", detailHeaderCells(operand.valueLabel, merged));
  for (const r of operand.rows) {
    const conta = rowCounts(r);
    // Fora do indicador, mas pago por uma comissão neste mês: aparece, dizendo
    // que não entra no subtotal — senão a comissão não teria como ser conferida.
    if (!conta && !r.commissions.some((c) => c.to === "here")) continue;
    const marcas = [
      ...(r.movedFrom ? [detailMovedFromTag(r.movedFrom).toLowerCase()] : []),
      ...(conta
        ? detailCommissionTags(r.commissions, r.commissions.length > 1).map((t) =>
            t.charAt(0).toLowerCase() + t.slice(1)
          )
        : [
            r.commissions.some((c) => c.to === "here" && !c.extra)
              ? SHEET_ONLY_COMMISSION_TAG
              : SHEET_ONLY_EXTRA_TAG,
          ]),
    ];
    push(money ? "detailRowMoney" : "detailRow", [
      r.date,
      marcas.length > 0 ? `${r.title} (${marcas.join("; ")})` : r.title,
      r.sourceLabel,
      merged && r.parts.length > 0
        ? detailRowPartsNote(r.parts, money)
        : r.responsibleLabel,
      r.stage,
      r.value ?? r.valueText,
      r.contribution ?? "",
    ]);
  }
  // Confronto NUMÉRICO (o texto explicativo saiu): realizado e somado lado a
  // lado, com marca discreta só quando divergem.
  const diverge =
    compareTo != null &&
    operand.listedSum != null &&
    Math.abs(compareTo - operand.listedSum) >= 0.01;
  push(money ? "detailSubtotalMoney" : "detailSubtotal", [
    `Subtotal — ${operand.label}`,
    "",
    "",
    "",
    compareTo ?? "",
    operand.listedSum ?? "",
    // Parcelas quando as partes dobradas não compartilham unidade: some o
    // número único, mas o cálculo continua visível.
    operand.sumParts.length > 0
      ? detailSumPartsNote(operand.sumParts)
      : diverge
        ? DETAIL_DIVERGE_MARK
        : "",
  ]);
}

function pushFactor(
  factor: CompDetailFactor,
  push: (kind: CompSheetRowKind, cells: SheetCell[], link?: string | null) => void
) {
  const money = factor.money;
  const multi = factor.operands.length > 1;
  push(money ? "detailFactorMoney" : "detailFactor", [
    factor.label,
    "",
    "",
    "",
    "",
    factor.realized ?? "",
    // Coluna de MEMÓRIA, não de prosa: a conta do valor por atingimento.
    factor.payoutFormula ?? "",
  ]);
  // As comissões que este fator move, com a escada completa — inclusive as
  // faixas acima do alcançado.
  for (const c of factor.commissions) pushCommission(c, push);
  for (const warning of factor.warnings) push("info", [warning]);
  if (factor.operands.length === 0) {
    push("info", [DETAIL_EMPTY_NOTE]);
    return;
  }
  // A conferência só existe quando há um número único a confrontar (fórmula de
  // um operando puro) — nesse caso ela mora ao lado do Σ, no subtotal.
  const compareTo =
    !multi && factor.listedForCompare != null ? factor.realized : null;
  for (let i = 0; i < factor.operands.length; i += 1) {
    if (i > 0) push("blank", []);
    pushOperand(factor.operands[i], money, multi, multi ? null : compareTo, push);
  }
}

/**
 * Uma aba por colaborador. `overviewTabName` é o alvo do link "voltar" — o
 * script resolve o `gid` na hora (o payload só carrega o NOME da aba).
 */
export function compDetailSheets(
  members: CompDetailMember[],
  opts: { monthLabel: string; overviewTabName: string }
): CompSheetPayloadSheet[] {
  return members.map((member) => {
    const rows: SheetRow[] = [];
    const kinds: CompSheetRowKind[] = [];
    const links: (string | null)[] = [];
    const push = (
      kind: CompSheetRowKind,
      cells: SheetCell[],
      link: string | null = null
    ) => {
      rows.push(padSheetRow(cells));
      kinds.push(kind);
      links.push(link);
    };

    push("detailBack", [DETAIL_BACK_NOTE], opts.overviewTabName);
    for (const plan of member.plans) {
      push("blank", []);
      push("planHeader", [plan.planName]);
      for (let i = 0; i < plan.factors.length; i += 1) {
        if (i > 0) push("blank", []);
        pushFactor(plan.factors[i], push);
      }
      // A comissão aparece nos DOIS lugares: dentro do fator que a dispara
      // (onde a escada explica o número do fator) e aqui, como bloco do plano
      // — é ela que soma no total, e sem bloco próprio o leitor não a acha.
      for (const c of plan.commissions) {
        push("blank", []);
        pushCommission(c, push);
      }
      // Bônus: sem registros por trás (é valor manual com um motivo), mas
      // ENTRA no total do mês. Sem estas linhas a aba fechava com um "Total"
      // que incluía um valor ausente da aba inteira — no documento onde a
      // pessoa vai justamente conferir. Mesma ordem da aba do mês.
      // Os adicionais da comissão vêm antes, como na aba do mês.
      if (plan.extras.length + plan.bonuses.length > 0) push("blank", []);
      for (const x of plan.extras) {
        push("bonus", [
          commissionExtraMemory(x).label,
          "",
          "",
          "",
          "",
          x.value,
          commissionExtraText(x),
        ]);
      }
      for (const b of plan.bonuses) {
        push("bonus", [bonusRowLabel(b.label), "", "", "", "", b.amount, ""]);
      }
    }
    push("blank", []);
    push("blank", []);
    push("memberTotal", [
      `Total — ${member.label}`,
      "",
      "",
      "",
      "",
      member.monthTotal ?? "",
      "",
    ]);

    return {
      tabName: member.tabName,
      headers: padSheetRow([
        `Detalhamento — ${member.label} — ${opts.monthLabel}`,
      ]) as string[],
      rows,
      kinds,
      links,
    };
  });
}

export { COMP_SHEET_COLS };
