import { describe, expect, it } from "vitest";

import { compactLayout } from "./compact-layout";

describe("compactLayout", () => {
  it("sobe o widget até colar no de cima, mantendo x/w/h", () => {
    const patch = compactLayout([
      { id: "a", x: 0, y: 0, w: 4, h: 2 },
      { id: "b", x: 0, y: 10, w: 4, h: 3 },
    ]);
    expect(patch).toEqual({ b: { x: 0, y: 2, w: 4, h: 3 } });
  });

  it("não mexe em quem já está organizado", () => {
    expect(
      compactLayout([
        { id: "a", x: 0, y: 0, w: 4, h: 2 },
        { id: "b", x: 4, y: 0, w: 4, h: 2 },
      ])
    ).toEqual({});
  });

  it("resolve sobreposição: o segundo do par entra abaixo do primeiro", () => {
    const patch = compactLayout([
      { id: "a", x: 0, y: 0, w: 6, h: 4 },
      { id: "b", x: 2, y: 1, w: 6, h: 2 },
    ]);
    expect(patch.b).toEqual({ x: 2, y: 4, w: 6, h: 2 });
    expect(patch.a).toBeUndefined();
  });

  it("colunas diferentes sobem de forma independente", () => {
    const patch = compactLayout([
      { id: "a", x: 0, y: 0, w: 3, h: 5 },
      { id: "b", x: 3, y: 8, w: 3, h: 2 },
    ]);
    expect(patch).toEqual({ b: { x: 3, y: 0, w: 3, h: 2 } });
  });
});
