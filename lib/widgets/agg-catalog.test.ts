// Paridade editor ⇄ servidor dos campos UNIFICADOS (09/12/2026): o FieldForm
// inline do construtor oferta "↔ -MRR-" (availableAggCatalogInput) e o save do
// campo 'calculado_agg' valida pelo lado defs (defsAggCatalogInput) — os dois
// precisam conhecer o mesmo ref/rótulo, senão a prévia passa e o save recusa.
import { describe, expect, it } from "vitest";

import { BUILTIN_SOURCES } from "@/lib/sources";
import { EMPTY_MANUAL_AXIS_CATALOG } from "@/lib/manual-base/families";
import type { Correspondence } from "@/lib/correspondences";
import { tokenizeFormulaText } from "@/lib/records/formula-text";
import { validateFormulaForContext } from "@/lib/records/formula-validate";
import {
  availableAggCatalogInput,
  buildAggOperandCatalog,
  defsAggCatalogInput,
} from "./agg-catalog";
import { buildAvailableFields } from "./fields";

const corrs: Correspondence[] = [
  {
    id: "c1",
    key: "mrr_unificado",
    label: "-MRR-",
    data_type: "moeda",
    members: [
      { record_type: "lead", source_key: "leads", field_ref: "mrr" },
      { record_type: "negocio", source_key: "deals", field_ref: "mrr" },
    ],
  },
  {
    id: "c2",
    key: "fonte_unificada",
    label: "Fonte",
    data_type: "texto",
    members: [{ record_type: "lead", source_key: "leads", field_ref: "custom:fonte" }],
  },
];

const TEXT = "[Σ ↔ -MRR-] /[Contagem de ↔ -MRR-]";

const serverCatalog = buildAggOperandCatalog(
  defsAggCatalogInput(
    [],
    BUILTIN_SOURCES,
    [],
    [],
    EMPTY_MANUAL_AXIS_CATALOG,
    new Set(),
    corrs
  )
);

describe("defsAggCatalogInput — campos unificados", () => {
  it("o servidor aceita a fórmula com ↔ que o construtor oferta", () => {
    const tok = tokenizeFormulaText(TEXT, serverCatalog);
    expect(tok.ok).toBe(true);
    if (!tok.ok) return;
    expect(
      tok.formula.tokens.flatMap((t) => (t.kind === "field" ? [t.ref] : []))
    ).toEqual(["agg:sum:unified:mrr_unificado", "agg:count:unified:mrr_unificado"]);
    expect(
      validateFormulaForContext(tok.formula, {
        kind: "aggregate",
        catalog: serverCatalog,
      }).ok
    ).toBe(true);
  });

  it("refs de unificado são os MESMOS do lado widget", () => {
    const available = buildAvailableFields([], corrs, BUILTIN_SOURCES);
    const widgetCatalog = buildAggOperandCatalog(
      availableAggCatalogInput(
        available,
        [],
        BUILTIN_SOURCES,
        [],
        [],
        EMPTY_MANUAL_AXIS_CATALOG
      )
    );
    const unifiedRefs = (c: typeof serverCatalog) =>
      c
        .filter((o) => o.ref.includes("unified:"))
        .map((o) => `${o.ref}|${o.label}`)
        .sort();
    expect(unifiedRefs(serverCatalog)).toEqual(unifiedRefs(widgetCatalog));
  });

  it("sem correspondências o catálogo segue sem unificados", () => {
    const plain = buildAggOperandCatalog(
      defsAggCatalogInput([], BUILTIN_SOURCES, [], [], EMPTY_MANUAL_AXIS_CATALOG)
    );
    expect(plain.some((o) => o.ref.includes("unified:"))).toBe(false);
  });
});
