// Dois campos de Bases DIFERENTES com o MESMO rótulo ("Aceito por vendas?" em
// Leads e em Deals) nunca mais geram "Coluna ambígua" (08/12/2026): a Base é
// anotada pelos catálogos únicos e o tokenizador resolve por ela.
import { describe, expect, it } from "vitest";

import { BUILTIN_SOURCES } from "@/lib/sources";
import { buildAggOperandCatalog, defsAggCatalogInput } from "@/lib/widgets/agg-catalog";
import { EMPTY_MANUAL_AXIS_CATALOG } from "@/lib/manual-base/families";
import { perRecordCalcOperands } from "./calc-operands";
import type { OperandRef } from "./date-operands";
import {
  operandInsertText,
  resolveOperandText,
  tokenizeFormulaText,
} from "./formula-text";
import {
  annotateOperandBases,
  operandCustomKey,
  parseMatchCustomRef,
} from "./operand-bases";
import type { SourceDef } from "@/lib/sources";

const LEAD = "custom:bitrix_uf_crm_6ac42ebeac690";
const DEAL = "custom:bitrix_uf_crm_1791068693843";

const defs = [
  {
    field_key: "bitrix_uf_crm_6ac42ebeac690",
    label: "Aceito por vendas?",
    data_type: "selecao" as const,
    applies_to: ["lead"],
  },
  {
    field_key: "bitrix_uf_crm_1791068693843",
    label: "Aceito por vendas?",
    data_type: "selecao" as const,
    applies_to: ["negocio"],
  },
  {
    field_key: "valor_lead",
    label: "Valor",
    data_type: "numero" as const,
    applies_to: ["lead"],
  },
  {
    field_key: "valor_deal",
    label: "Valor",
    data_type: "numero" as const,
    applies_to: ["negocio"],
  },
];

const record = perRecordCalcOperands(defs, BUILTIN_SOURCES).allRefs;
const agg = buildAggOperandCatalog(
  defsAggCatalogInput(defs, BUILTIN_SOURCES, [], [], EMPTY_MANUAL_AXIS_CATALOG)
);

const fieldRefs = (r: ReturnType<typeof tokenizeFormulaText>) =>
  r.ok ? r.formula.tokens.flatMap((t) => (t.kind === "field" ? [t.ref] : [])) : r.error;

describe("rótulo repetido entre Bases", () => {
  it("os catálogos únicos anotam a Base de cada campo", () => {
    expect(record.find((o) => o.ref === LEAD)?.base?.key).toBe("leads");
    expect(record.find((o) => o.ref === DEAL)?.base?.key).toBe("deals");
    expect(agg.find((o) => o.ref === LEAD)?.base?.key).toBe("leads");
    expect(agg.find((o) => o.ref === "agg:sum:custom:valor_deal")?.base?.key).toBe(
      "deals"
    );
    // Escopado @fonte já traz a fonte no rótulo — sem anotação.
    expect(agg.find((o) => o.ref === "agg:sum:custom:valor_lead@leads")?.base).toBeUndefined();
  });

  it("forma qualificada [Base · Rótulo] (a da lista) escolhe a Base", () => {
    expect(fieldRefs(tokenizeFormulaText('[Leads · Aceito por vendas?] = "Sim"', record))).toEqual([LEAD]);
    expect(fieldRefs(tokenizeFormulaText('[Deals · Aceito por vendas?] = "Sim"', record))).toEqual([DEAL]);
    // Ordem inversa e caixa diferente também.
    expect(fieldRefs(tokenizeFormulaText('[aceito por vendas? · leads] = "Sim"', record))).toEqual([LEAD]);
    expect(
      fieldRefs(tokenizeFormulaText('CONT.SE([Leads · Aceito por vendas?]; "Sim")', agg))
    ).toEqual([LEAD]);
  });

  it("rótulo puro repetido resolve pelo contexto, nunca erro", () => {
    expect(
      fieldRefs(tokenizeFormulaText('[Aceito por vendas?] = "Sim"', record, { preferBases: ["deals"] }))
    ).toEqual([DEAL]);
    expect(
      fieldRefs(tokenizeFormulaText('[Aceito por vendas?] = "Sim"', record, { preferBases: ["leads"] }))
    ).toEqual([LEAD]);
    // Sem contexto: ordem do catálogo — determinístico, sem erro.
    const r = tokenizeFormulaText('[Aceito por vendas?] = "Sim"', record);
    expect(r.ok).toBe(true);
    expect(fieldRefs(r)).toEqual([LEAD]);
    // Fórmula agregada gravada com rótulo puro segue tokenizando.
    expect(tokenizeFormulaText("[Σ Valor]", agg, { preferBases: ["deals"] }).ok).toBe(true);
    expect(fieldRefs(tokenizeFormulaText("[Σ Valor]", agg, { preferBases: ["deals"] }))).toEqual([
      "agg:sum:custom:valor_deal",
    ]);
  });

  it("o editor insere a forma qualificada — round-trip estável", () => {
    const lead = record.find((o) => o.ref === LEAD)!;
    const deal = record.find((o) => o.ref === DEAL)!;
    expect(operandInsertText(lead, record)).toBe("Leads · Aceito por vendas?");
    expect(operandInsertText(deal, record)).toBe("Deals · Aceito por vendas?");
    // O texto inserido resolve para o MESMO campo até num catálogo que só tem o
    // outro rótulo igual ao lado (catálogo de edição ≠ catálogo do servidor).
    expect(resolveOperandText(operandInsertText(deal, record), agg)).toEqual({ ref: DEAL });
  });

  it("rótulo repetido DENTRO da mesma Base segue pedindo escolha", () => {
    const same: OperandRef[] = annotateOperandBases(
      [
        { ref: "custom:a", label: "Status" },
        { ref: "custom:b", label: "Status" },
      ],
      new Map([
        ["a", ["lead"]],
        ["b", ["lead"]],
      ]),
      BUILTIN_SOURCES
    );
    const r = tokenizeFormulaText("[Status]", same);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toContain("Coluna ambígua");
    // Sem Base nenhuma: a ref crua é a saída (comportamento anterior).
    expect(operandInsertText({ ref: "custom:x", label: "X" }, [
      { ref: "custom:x", label: "X" },
      { ref: "custom:y", label: "X" },
    ])).toBe("custom:x");
  });

  it("campo do registro CASADO repetido entre Bases resolve pela Base da fonte casada", () => {
    // SALs (Inbound) é sub-base de Leads: o casado é um lead, então só o
    // "Aceito por vendas?" de Leads tem valor nele.
    const sals: SourceDef = {
      ...BUILTIN_SOURCES.find((s) => s.key === "leads")!,
      key: "sals",
      label: "SALs (Inbound)",
      shortLabel: "SALs (Inbound)",
      builtin: false,
      parentKey: "leads",
    };
    const sources = [...BUILTIN_SOURCES, sals];
    const cat = buildAggOperandCatalog(
      defsAggCatalogInput(defs, sources, [], [], EMPTY_MANUAL_AXIS_CATALOG)
    );
    const label = "↪ SALs (Inbound): Aceito por vendas?";
    expect(cat.filter((o) => o.label === label)).toHaveLength(2);
    const r = tokenizeFormulaText(`CONT.SE([${label}] = "Sim")`, cat);
    expect(fieldRefs(r)).toEqual([`match:sals:${LEAD}`]);
    // Casado de Deals: vence o campo de Deals.
    const d = tokenizeFormulaText('CONT.SE([↪ Deals do Bitrix: Aceito por vendas?] = "Sim")', cat);
    expect(fieldRefs(d)).toEqual([`match:deals:${DEAL}`]);
    // O editor insere o rótulo puro (já diz de onde vem) e ele volta ao mesmo ref.
    const live = cat.find((o) => o.ref === `match:sals:${LEAD}`)!;
    expect(operandInsertText(live, cat)).toBe(label);
    // Por-registro também.
    const rec = perRecordCalcOperands(defs, sources).allRefs;
    expect(fieldRefs(tokenizeFormulaText(`[${label}] = "Sim"`, rec))).toEqual([
      `match:sals:${LEAD}`,
    ]);
  });

  it("parseMatchCustomRef reconhece casado (também dentro de agg:)", () => {
    expect(parseMatchCustomRef("match:sals:custom:a")).toEqual({ source: "sals", key: "a" });
    expect(parseMatchCustomRef("agg:count:match:sals:custom:a")).toEqual({
      source: "sals",
      key: "a",
    });
    expect(parseMatchCustomRef("match:sals:value")).toBeNull();
    expect(parseMatchCustomRef("custom:a")).toBeNull();
  });

  it("operandCustomKey só enxerga campo custom (nunca escopado)", () => {
    expect(operandCustomKey("custom:a")).toBe("a");
    expect(operandCustomKey("agg:sum:custom:a")).toBe("a");
    expect(operandCustomKey("agg:sum:custom:a@leads")).toBeNull();
    expect(operandCustomKey("match:leads:custom:a")).toBeNull();
    expect(operandCustomKey("value")).toBeNull();
  });
});
