// Operando com escopo de uma sub-base cujo filtro tem grupo "OU" (0158) —
// `[Contagem de registros · SALs]` — deixou de degradar para "—" (08/12/2026):
// o grupo vira UMA condição `or`, volta ao RPC como o mesmo `@or` e é avaliado
// localmente com a mesma semântica.
import { describe, expect, it } from "vitest";

import { condAggKey } from "@/lib/records/formulas";
import { BUILTIN_SOURCES, type SourceDef } from "@/lib/sources";
import {
  condFilters,
  lowerSourceScopedOperands,
  parseCondBasisKey,
  recordMatchesConds,
  sourceScopeConds,
} from "./calc-metrics";
import { makeOrFilter } from "./or-filter";

const leads = BUILTIN_SOURCES.find((s) => s.key === "leads")!;
const sals: SourceDef = {
  ...leads,
  key: "sals",
  label: "SALs (Inbound)",
  shortLabel: "SALs",
  builtin: false,
  parentKey: "leads",
  filter: [
    { field: "custom:fonte", op: "in", value: ["Site", "Indicação"] },
    makeOrFilter([
      { field: "custom:aceito", op: "eq", value: "true" },
      { field: "stage", op: "eq", value: "Lead Qualificado" },
    ]),
  ],
};
const sources = [...BUILTIN_SOURCES, sals];

describe("escopo de sub-base com grupo OU", () => {
  it("vira uma condição `or` em vez de degradar", () => {
    const conds = sourceScopeConds("sals", sources);
    expect(conds).not.toBeNull();
    expect(conds![2]).toEqual({
      ref: "@or",
      op: "or",
      any: [
        { ref: "custom:aceito", op: "=", value: "true" },
        { ref: "stage", op: "=", value: "Lead Qualificado" },
      ],
    });
  });

  it("chave de basis faz round-trip e volta ao RPC como o mesmo @or", () => {
    const lowered = lowerSourceScopedOperands(
      { tokens: [{ kind: "field", ref: "agg:count:*@sals" }] },
      sources
    );
    const t = lowered.tokens[0];
    expect(t.kind === "field" && t.ref.startsWith("aggif:")).toBe(true);
    const key = t.kind === "field" ? t.ref : "";
    const parsed = parseCondBasisKey(key)!;
    expect(parsed.scope).toBe("sals");
    expect(condAggKey({ agg: "count", field: "*", conds: parsed.conds, scope: "sals" })).toBe(key);
    const filters = condFilters(parsed.conds);
    expect(filters[2]).toEqual(
      makeOrFilter([
        { field: "custom:aceito", op: "eq_ci", value: "true" },
        { field: "stage", op: "eq_ci", value: "Lead Qualificado" },
      ])
    );
  });

  it("avaliação local: casa quando QUALQUER alternativa casa", () => {
    const conds = sourceScopeConds("sals", sources)!;
    const rec = (v: Record<string, unknown>) => (ref: string) => v[ref] ?? null;
    const base = { record_type: "lead", "custom:fonte": "Site" };
    expect(recordMatchesConds(rec({ ...base, "custom:aceito": "true" }), conds)).toBe(true);
    expect(recordMatchesConds(rec({ ...base, stage: "Lead Qualificado" }), conds)).toBe(true);
    expect(recordMatchesConds(rec({ ...base, stage: "Novo" }), conds)).toBe(false);
  });

  it("alternativa não expressável (ilike) segue degradando", () => {
    const bad: SourceDef = {
      ...sals,
      key: "bad",
      filter: [makeOrFilter([{ field: "title", op: "ilike", value: "x" }])],
    };
    expect(sourceScopeConds("bad", [...sources, bad])).toBeNull();
  });
});
