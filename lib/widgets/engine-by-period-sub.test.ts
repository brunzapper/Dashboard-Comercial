// Versão: 1.0 | Data: 09/12/2026
// "Agrupar período" (runWidgetByPeriod) com SUB-BASE (09/12/2026): o lead
// trazido pela sub usa a data DA SUB no unificado, o operando com escopo
// `agg:count:*@sub` conta pela busca e pela data do escopo, e o mesmo lead
// nunca entra duas vezes na perna (exibição pela sub + perna pela pai).
import { describe, expect, it } from "vitest";

import type { Correspondence } from "@/lib/correspondences";
import { runWidget } from "@/lib/widgets/engine";
import type { AvailableField } from "@/lib/widgets/fields";
import type { WidgetConfig } from "@/lib/widgets/types";
import { BUILTIN_SOURCES, type SourceDef } from "@/lib/sources";
import { fakeSupabase, type RecordedQuery } from "@/tests/helpers/fake-supabase";

const leads = BUILTIN_SOURCES.find((s) => s.key === "leads")!;
const CATALOG: SourceDef[] = [
  ...BUILTIN_SOURCES,
  {
    ...leads,
    key: "sals",
    label: "SALs",
    shortLabel: "SALs",
    builtin: false,
    parentKey: "leads",
    defaultPeriodField: "source_created_at",
    filter: [{ field: "custom:fonte", op: "eq", value: "Site" }],
  },
];
const CORRS: Correspondence[] = [
  {
    id: "1",
    key: "data",
    label: "Data",
    data_type: "data",
    members: [
      { record_type: "negocio", source_key: "deals", field_ref: "custom:assinatura" },
      { record_type: "lead", source_key: "leads", field_ref: "custom:movido" },
      { record_type: "lead", source_key: "sals", field_ref: "source_created_at" },
    ],
  },
];
const AVAILABLE: AvailableField[] = [
  {
    field: "unified:data",
    label: "Data",
    isNumeric: false,
    isDate: true,
    unifiedMembers: { negocio: "custom:assinatura", lead: "custom:movido" },
  },
];

const lead = (id: string, fonte: string, created: string, moved: string) => ({
  id,
  record_type: "lead",
  source_created_at: created,
  custom_fields: { fonte, movido: moved },
});
const deal = (id: string, date: string) => ({
  id,
  record_type: "negocio",
  custom_fields: { assinatura: date },
});
// SAL criado em OUTUBRO e movido em NOVEMBRO; lead fora da sub em outubro.
const LEADS = [
  lead("L1", "Site", "2026-10-05T10:00:00-03:00", "2026-11-10"),
  lead("L2", "Outro", "2026-10-06T10:00:00-03:00", "2026-10-07"),
];
const DEALS = [deal("D1", "2026-10-20"), deal("D2", "2026-11-03")];

const stepsText = (q: RecordedQuery) => JSON.stringify(q.steps);
const recordsHandler = (q: RecordedQuery) => {
  const t = stepsText(q);
  // Paginação (fetchAll): só a 1ª página tem linhas.
  const range = [...q.steps].reverse().find((st) => st.method === "range");
  if (range && Number(range.args[0]) > 0) return { data: [] };
  if (t.includes('"is_mock",true')) return { data: [] };
  const rows: unknown[] = [];
  if (t.includes("negocio")) rows.push(...DEALS);
  if (t.includes('"lead"')) {
    // A sub recorta pela fonte; a pai traz todos os leads.
    rows.push(...(t.includes("Site") ? LEADS.filter((l) => l.custom_fields.fonte === "Site") : LEADS));
  }
  return { data: rows };
};

const config = (
  metricSources: string[],
  ref = "agg:count:*@sals"
): WidgetConfig => ({
  source: "records",
  sources: ["deals", "sals"],
  dimensions: [{ field: "unified:data", transform: "month_name", dateAgg: "avg" }],
  metrics: [
    {
      field: "calc:formula",
      agg: "sum",
      calc: true,
      label: "SALs",
      sources: metricSources,
      formula: { tokens: [{ kind: "field", ref }] },
    },
  ],
  filters: [],
  visual_type: "linha",
});

describe("Agrupar período com sub-base", () => {
  it("SAL conta no mês de CRIAÇÃO (data da sub), não no de movimentação", async () => {
    const { db, queries } = fakeSupabase({ tables: { records: recordsHandler, record_matches: [] } });
    const data = await runWidget(
      db,
      config(["deals", "leads", "sals"]),
      AVAILABLE,
      null,
      [],
      {},
      undefined,
      CATALOG,
      CORRS
    );
    expect(queries.length).toBeGreaterThan(0);
    const byMonth = Object.fromEntries(
      data.rows.map((r) => [String(r.dim_1), r.metric_1])
    );
    expect(byMonth).toEqual({ Outubro: 1, Novembro: 0 });
  });

  it("lead exibido pela sub e trazido pela pai na perna conta UMA vez", async () => {
    const { db } = fakeSupabase({
      tables: { records: recordsHandler, record_matches: [] },
    });
    // Perna Deals+Leads (a pai vem por fora): cada lead conta pela data DA
    // PAI (movimentação), uma vez só — L1 (SAL) não repete em outubro.
    const data = await runWidget(
      db,
      config(["deals", "leads"], "agg:count:*"),
      AVAILABLE,
      null,
      [],
      {},
      undefined,
      CATALOG,
      CORRS
    );
    const byMonth = Object.fromEntries(
      data.rows.map((r) => [String(r.dim_1), r.metric_1])
    );
    expect(byMonth).toEqual({ Outubro: 2, Novembro: 2 });
  });
});
