import { describe, expect, it } from "vitest";

import { filterFieldOptions, normalizeSearch } from "./field-picker";

const opt = (label: string, group = "Deals", searchText = "") => ({
  value: label,
  label,
  group,
  searchText,
});

describe("filterFieldOptions", () => {
  const all = [
    opt("MRR (Proposta)"),
    opt("Conversão (High)"),
    opt("Ticket Médio (Bitrix)"),
    opt("Data da assinatura", "Estudo", "UF_CRM_123"),
    opt("MRR do contrato", "Estudo"),
  ];

  it("sem busca devolve tudo, na ordem original", () => {
    expect(filterFieldOptions(all, "  ").map((o) => o.label)).toEqual(
      all.map((o) => o.label)
    );
  });

  it("'MRR' só devolve quem contém MRR (antes o fuzzy casava tudo)", () => {
    const r = filterFieldOptions(all, "MRR").map((o) => o.label);
    expect(r).toEqual(["MRR (Proposta)", "MRR do contrato"]);
  });

  it("ignora acento e caixa", () => {
    expect(filterFieldOptions(all, "conversao").map((o) => o.label)).toEqual([
      "Conversão (High)",
    ]);
  });

  it("todos os termos precisam casar; casa também código e grupo", () => {
    expect(filterFieldOptions(all, "uf_crm").map((o) => o.label)).toEqual([
      "Data da assinatura",
    ]);
    expect(filterFieldOptions(all, "estudo mrr").map((o) => o.label)).toEqual([
      "MRR do contrato",
    ]);
  });

  it("rótulo que COMEÇA com o termo vem antes do que só contém", () => {
    const r = filterFieldOptions(
      [opt("Valor do MRR"), opt("MRR final")],
      "mrr"
    ).map((o) => o.label);
    expect(r).toEqual(["MRR final", "Valor do MRR"]);
  });
});

describe("normalizeSearch", () => {
  it("remove acentos e baixa a caixa", () => {
    expect(normalizeSearch("Métrica ÇÃO")).toBe("metrica cao");
  });
});
