import { describe, expect, it } from "vitest";

import { alignGuides } from "./align-guides";

describe("alignGuides", () => {
  it("borda esquerda e topo alinhados geram guias", () => {
    const g = alignGuides({ i: "m", x: 10, y: 20, w: 5, h: 5 }, [
      { i: "a", x: 10, y: 0, w: 8, h: 4 },
      { i: "b", x: 40, y: 20, w: 3, h: 3 },
    ]);
    expect(g.xs).toEqual([10]);
    expect(g.ys).toEqual([20]);
  });

  it("centros alinhados também contam", () => {
    const g = alignGuides({ i: "m", x: 0, y: 0, w: 4, h: 2 }, [
      { i: "a", x: 1, y: 30, w: 2, h: 2 },
    ]);
    expect(g.xs).toEqual([2]);
  });

  it("ignora o próprio item e devolve vazio sem alinhamento", () => {
    const g = alignGuides({ i: "m", x: 3, y: 3, w: 3, h: 3 }, [
      { i: "m", x: 3, y: 3, w: 3, h: 3 },
      { i: "a", x: 50, y: 50, w: 7, h: 7 },
    ]);
    expect(g).toEqual({ xs: [], ys: [] });
  });
});
