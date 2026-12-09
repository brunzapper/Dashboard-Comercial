// Versão: 1.0 | Data: 08/12/2026
// GRUPO "OU" no predicado de sub-base (0158): parse/saneamento, o filtro que o
// engine manda ao RPC (targeting por record_type só no TOPO), a tradução do
// modo lista (PostgREST), a avaliação LOCAL das automações, a degradação do
// operando com escopo de sub e o import da IA. A execução do SQL em si é
// conferida pelo job e2e (tests/live) e pela guarda de paridade dos RPCs.
import { describe, expect, it } from "vitest";

import { EMPTY_MANUAL_AXIS_CATALOG } from "@/lib/manual-base/families";
import { BUILTIN_GOAL_METRICS } from "@/lib/metas/metrics";
import { fieldFilterMatches } from "@/lib/kanban/automations/evaluate";
import { BUILTIN_SOURCES, type SourceDef } from "@/lib/sources";
import { validateDashboardImport } from "@/lib/import/dashboard/validate";
import { sourceScopeConds } from "./calc-metrics";
import { sourceFilters } from "./engine";
import {
  isOrFilter,
  leafFilters,
  makeOrFilter,
  MAX_OR_ALTERNATIVES,
  orAlternatives,
  parseFiltersWithOr,
} from "./or-filter";
import { postgrestOrFilter } from "./record-list";
import type { WidgetFilter } from "./types";

const FONTE: WidgetFilter = {
  field: "custom:fonte",
  op: "in",
  value: ["Site", "Indicação"],
};
const ACEITO: WidgetFilter = { field: "custom:aceito", op: "eq", value: "Sim" };
const ETAPA: WidgetFilter = {
  field: "stage",
  op: "eq",
  value: "Lead Qualificado",
};
const OR = makeOrFilter([ACEITO, ETAPA]);

const SUB: SourceDef = {
  key: "leads_qualif",
  recordType: "lead",
  label: "Leads / Qualificados",
  shortLabel: "Qualificados",
  defaultPeriodField: "source_created_at",
  builtin: false,
  manualEntry: false,
  parentKey: "leads",
  filter: [FONTE, OR],
};
const CATALOG = [...BUILTIN_SOURCES, SUB];

const leafParse = (c: Record<string, unknown>): WidgetFilter | null =>
  typeof c.field === "string" && typeof c.op === "string"
    ? { field: c.field, op: c.op as WidgetFilter["op"], value: c.value }
    : null;

describe("parseFiltersWithOr", () => {
  it("mantém condições comuns e o grupo OU com as alternativas saneadas", () => {
    const out = parseFiltersWithOr(
      [FONTE, { ...OR, value: [ACEITO, { lixo: 1 }, ETAPA] }],
      leafParse
    );
    expect(out).toEqual([FONTE, OR]);
  });

  it("grupo com UMA alternativa vira condição comum; vazio some", () => {
    expect(
      parseFiltersWithOr(
        [makeOrFilter([ACEITO]), makeOrFilter([])],
        leafParse
      )
    ).toEqual([ACEITO]);
  });

  it("grupo dentro de grupo é descartado (um nível só)", () => {
    const out = parseFiltersWithOr(
      [makeOrFilter([OR, ACEITO, ETAPA])],
      leafParse
    );
    expect(out).toEqual([OR]);
  });

  it("respeita o teto de alternativas", () => {
    const many = Array.from({ length: MAX_OR_ALTERNATIVES + 5 }, (_, i) => ({
      field: "title",
      op: "eq",
      value: String(i),
    }));
    const [g] = parseFiltersWithOr([makeOrFilter(many as WidgetFilter[])], leafParse);
    expect(orAlternatives(g)).toHaveLength(MAX_OR_ALTERNATIVES);
  });

  it("leafFilters conta as alternativas", () => {
    expect(leafFilters([FONTE, OR])).toEqual([FONTE, ACEITO, ETAPA]);
  });
});

describe("sourceFilters — o grupo vai ao RPC escopado pelo record_type da pai", () => {
  it("targeting só no TOPO do grupo; alternativas sem sources/record_types", () => {
    const dirty = makeOrFilter([
      { ...ACEITO, sources: ["deals"], record_types: ["negocio"] },
      ETAPA,
    ]);
    const cat = CATALOG.map((s) =>
      s.key === SUB.key ? { ...s, filter: [FONTE, dirty] } : s
    );
    const out = sourceFilters([SUB.key], cat);
    expect(out[0]).toEqual({ field: "record_type", op: "in", value: ["lead"] });
    const grp = out.find(isOrFilter)!;
    expect(grp.record_types).toEqual(["lead"]);
    expect(grp.value).toEqual([ACEITO, ETAPA]);
  });

  it("sub absorvida pela pai não injeta o grupo", () => {
    const out = sourceFilters(["leads", SUB.key], CATALOG);
    expect(out.some(isOrFilter)).toBe(false);
  });
});

describe("modo lista (PostgREST)", () => {
  it("uma condição por alternativa, na sintaxe do .or()", () => {
    expect(postgrestOrFilter(OR)).toBe(
      "custom_fields->>aceito.eq.Sim,stage.eq.Lead Qualificado"
    );
  });

  it("ilike e is_null dentro do grupo", () => {
    expect(
      postgrestOrFilter(
        makeOrFilter([
          { field: "title", op: "ilike", value: "acme" },
          { field: "custom:x", op: "is_null" },
        ])
      )
    ).toBe("title.ilike.*acme*,custom_fields->>x.is.null");
  });

  it("sem alternativa traduzível ⇒ null (não filtra)", () => {
    expect(
      postgrestOrFilter(makeOrFilter([{ field: "match:x:y", op: "eq", value: 1 }]))
    ).toBeNull();
  });
});

describe("avaliação local (automações / contagem de conectados)", () => {
  const rawOf = (rec: Record<string, unknown>) => (ref: string) => rec[ref];
  it("casa com qualquer alternativa", () => {
    const pass = (rec: Record<string, unknown>) =>
      [FONTE, OR].every((f) => fieldFilterMatches(f, rawOf(rec)));
    expect(
      pass({ "custom:fonte": "Site", "custom:aceito": "Sim", stage: "Novo" })
    ).toBe(true);
    expect(
      pass({
        "custom:fonte": "Site",
        "custom:aceito": "Não",
        stage: "Lead Qualificado",
      })
    ).toBe(true);
    expect(
      pass({ "custom:fonte": "Site", "custom:aceito": "Não", stage: "Novo" })
    ).toBe(false);
    expect(
      pass({ "custom:fonte": "Outro", "custom:aceito": "Sim", stage: "Novo" })
    ).toBe(false);
  });

  it("grupo vazio é fail-closed", () => {
    expect(fieldFilterMatches(makeOrFilter([]), () => "x")).toBe(false);
  });
});

describe("operando com escopo de sub (agg:…@sub)", () => {
  it("grupo OU vira UMA condição `or` (não degrada mais para '—')", () => {
    const conds = sourceScopeConds(SUB.key, CATALOG);
    expect(conds).not.toBeNull();
    expect(conds!.some((c) => c.op === "or" && (c.any?.length ?? 0) > 0)).toBe(true);
  });
});

describe("import da IA — subSources com grupo @or", () => {
  const ctx = {
    sources: BUILTIN_SOURCES,
    defs: [],
    correspondenceKeys: [],
    responsibleNames: [],
    operationNames: [],
    goalMetrics: BUILTIN_GOAL_METRICS,
    manualSeries: [],
    manualAxes: EMPTY_MANUAL_AXIS_CATALOG,
  };
  const doc = (filter: unknown[]) =>
    JSON.stringify({
      formato: "dashboard-import",
      versao: 1,
      chave: "teste_or",
      bases: ["leads"],
      dashboard: { name: "Teste", visible_to_roles: [], settings: {} },
      subSources: [
        {
          key: "leads_qualif",
          parent_key: "leads",
          label: "Qualificados",
          default_period_field: "source_created_at",
          filter,
        },
      ],
      widgets: [
        {
          key: "kpi",
          title: "KPI",
          visual_type: "kpi",
          sources: ["leads_qualif"],
          dimensions: [],
          metrics: [{ field: "*", agg: "count" }],
          filters: [],
          grid_position: { x: 0, y: 0, w: 4, h: 4 },
        },
      ],
    });

  it("grupo válido passa e é gravado como @or", () => {
    const res = validateDashboardImport(
      doc([
        { field: "stage", op: "in", value: ["A", "B"] },
        {
          field: "@or",
          op: "or",
          value: [
            { field: "stage", op: "eq", value: "A" },
            { field: "title", op: "ilike", value: "x" },
          ],
        },
      ]),
      ctx
    );
    expect(res.errors).toEqual([]);
    expect(res.ok).toBe(true);
    const sub = res.preset?.subSources?.[0];
    expect(sub?.filter[1].field).toBe("@or");
    expect(orAlternatives(sub!.filter[1])).toHaveLength(2);
  });

  it("grupo aninhado é erro", () => {
    const res = validateDashboardImport(
      doc([
        {
          field: "@or",
          op: "or",
          value: [
            { field: "@or", op: "or", value: [] },
            { field: "stage", op: "eq", value: "A" },
          ],
        },
      ]),
      ctx
    );
    expect(res.errors.join("\n")).toContain("um nível só");
  });
});
