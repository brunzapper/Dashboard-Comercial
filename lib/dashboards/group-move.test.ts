import { describe, expect, it } from "vitest";

import { groupMovePatch, liveSelection, toggleSelection } from "./group-move";

const a = { id: "a", x: 10, y: 10, w: 20, h: 10 };
const b = { id: "b", x: 40, y: 12, w: 20, h: 10 };

describe("groupMovePatch", () => {
  it("move todos pelo deslocamento do arrastado", () => {
    const p = groupMovePatch("a", { x: 15, y: 30 }, [a, b], 120, 400);
    expect(p.get("a")).toEqual({ x: 15, y: 30 });
    expect(p.get("b")).toEqual({ x: 45, y: 32 });
  });

  it("limita o grupo inteiro quando um membro encostaria na borda", () => {
    // arrastado (b) solto em x=5 ⇒ dx=-35, mas a só pode recuar 10.
    const p = groupMovePatch("b", { x: 5, y: 12 }, [a, b], 120, 400);
    expect(p.get("a")).toEqual({ x: 0, y: 10 });
    expect(p.get("b")).toEqual({ x: 30, y: 12 });
  });

  it("limita pela borda direita e pelo teto", () => {
    const p = groupMovePatch("a", { x: 200, y: -50 }, [a, b], 120, 400);
    // b.x + b.w deve caber em 120 ⇒ dx máx = 60; a.y/b.y ≥ 0 ⇒ dy mín = -10.
    expect(p.get("b")).toEqual({ x: 100, y: 2 });
    expect(p.get("a")).toEqual({ x: 70, y: 0 });
  });

  it("deslocamento nulo não gera patch", () => {
    expect(groupMovePatch("a", { x: 10, y: 10 }, [a, b], 120, 400).size).toBe(0);
  });

  it("arrastado fora do grupo não move nada", () => {
    expect(groupMovePatch("z", { x: 0, y: 0 }, [a, b], 120, 400).size).toBe(0);
  });
});

describe("seleção", () => {
  it("toggle acrescenta e remove sem mutar", () => {
    const s0 = new Set<string>(["a"]);
    const s1 = toggleSelection(s0, "b");
    expect([...s1].sort()).toEqual(["a", "b"]);
    expect([...toggleSelection(s1, "a")]).toEqual(["b"]);
    expect([...s0]).toEqual(["a"]);
  });

  it("liveSelection descarta o que não está na tela", () => {
    expect([...liveSelection(new Set(["a", "x"]), ["a", "b"])]).toEqual(["a"]);
  });
});
