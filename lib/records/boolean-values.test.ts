// Campo Sim/Não (09/12/2026): filtro por LISTA que grava true/false e aviso
// na fórmula quando o campo é comparado com outro texto.
import { describe, expect, it } from "vitest";

import { tokenizeFormulaText } from "./formula-text";
import { validateFormulaForContext } from "./formula-validate";
import { perRecordCalcOperands } from "./calc-operands";
import {
  BOOLEAN_FILTER_OPTIONS,
  booleanLiteralWarnings,
  selectOptionsByFieldFor,
  staticFilterOptions,
} from "./boolean-values";
import {
  buildAggOperandCatalog,
  defsAggCatalogInput,
} from "@/lib/widgets/agg-catalog";
import { BUILTIN_GOAL_METRICS } from "@/lib/metas/metrics";
import { EMPTY_MANUAL_AXIS_CATALOG } from "@/lib/manual-base/families";
import { BUILTIN_SOURCES } from "@/lib/sources";

const DEFS = [
  { field_key: "aceito", label: "Aceito por vendas?", data_type: "booleano", options: null, applies_to: ["lead"] },
  { field_key: "origem", label: "Origem", data_type: "selecao", options: ["Site", "Indicação"], applies_to: ["lead"] },
  { field_key: "qtd", label: "Qtd", data_type: "numero", options: null, applies_to: ["lead"] },
];

describe("lista de valor do filtro", () => {
  it("Sim/Não entra com true/false; seleção com as opções", () => {
    const m = selectOptionsByFieldFor(DEFS);
    expect(m["custom:aceito"]).toEqual(["true", "false"]);
    expect(m["custom:origem"]).toEqual(["Site", "Indicação"]);
    expect(m.closed).toEqual(["true", "false"]);
    expect(m["custom:qtd"]).toBeUndefined();
  });
  it("a lista Sim/Não exibe Sim/Não e GRAVA true/false", () => {
    expect(staticFilterOptions(["true", "false"])).toEqual(BOOLEAN_FILTER_OPTIONS);
    expect(BOOLEAN_FILTER_OPTIONS.map((o) => o.value)).toEqual(["true", "false"]);
    expect(staticFilterOptions(["Site"])).toEqual([{ value: "Site", label: "Site" }]);
  });
});

describe("aviso na fórmula", () => {
  const aggCatalog = buildAggOperandCatalog(
    defsAggCatalogInput(
      DEFS as never,
      BUILTIN_SOURCES,
      BUILTIN_GOAL_METRICS,
      [],
      EMPTY_MANUAL_AXIS_CATALOG
    )
  );
  const warn = (text: string) => {
    const t = tokenizeFormulaText(text, aggCatalog);
    if (!t.ok) throw new Error(t.error);
    return validateFormulaForContext(t.formula, {
      kind: "aggregate",
      catalog: aggCatalog,
      sources: BUILTIN_SOURCES,
    }).warnings;
  };

  it('CONT.SE([Aceito] = "Sim") avisa que só aceita true ou false', () => {
    const w = warn('CONT.SE([Aceito por vendas?] = "Sim")');
    expect(w).toHaveLength(1);
    expect(w[0]).toContain("só aceita true ou false");
  });
  it("true/false e campos que não são Sim/Não não avisam", () => {
    expect(warn('CONT.SE([Aceito por vendas?] = "true")')).toEqual([]);
    expect(warn('CONT.SE([Origem] = "Site")')).toEqual([]);
  });
  it("vale também na fórmula por registro (SE)", () => {
    const { allRefs } = perRecordCalcOperands(DEFS as never, BUILTIN_SOURCES);
    const t = tokenizeFormulaText('SE([Aceito por vendas?] = "Sim"; 1; 0)', allRefs);
    if (!t.ok) throw new Error(t.error);
    expect(booleanLiteralWarnings(t.formula, allRefs)).toHaveLength(1);
  });
});
