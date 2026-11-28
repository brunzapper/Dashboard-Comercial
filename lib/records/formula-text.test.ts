import { describe, expect, it } from "vitest";

import { suggestSimilarLabels } from "./formula-text";

const catalog = [
  { label: "Soma de MRR" },
  { label: "Soma de Receita" },
  { label: "Contagem de Deals" },
  { label: "Ticket médio do MRR" },
];

describe("suggestSimilarLabels", () => {
  it("lista até 3 rótulos parecidos, os que contêm o texto primeiro", () => {
    expect(suggestSimilarLabels("mrr", catalog)).toEqual([
      "Soma de MRR",
      "Ticket médio do MRR",
    ]);
  });

  it("casa por palavras em comum e ignora acentos/caixa", () => {
    expect(suggestSimilarLabels("Contagem deals", catalog)[0]).toBe(
      "Contagem de Deals"
    );
    expect(suggestSimilarLabels("MEDIO", catalog)).toEqual([
      "Ticket médio do MRR",
    ]);
  });

  it("sem nada parecido devolve vazio", () => {
    expect(suggestSimilarLabels("xyz", catalog)).toEqual([]);
    expect(suggestSimilarLabels("   ", catalog)).toEqual([]);
  });
});
