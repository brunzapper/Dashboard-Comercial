import { describe, expect, it } from "vitest";

import { edgeVelocity } from "./drag-autoscroll";

describe("edgeVelocity", () => {
  it("parado no meio não rola", () => {
    expect(edgeVelocity(400, 0, 800)).toBe(0);
  });
  it("perto do fim rola para a frente, mais rápido quanto mais perto", () => {
    const near = edgeVelocity(790, 0, 800);
    const far = edgeVelocity(760, 0, 800);
    expect(near).toBeGreaterThan(far);
    expect(far).toBeGreaterThan(0);
  });
  it("perto do início rola para trás", () => {
    expect(edgeVelocity(5, 0, 800)).toBeLessThan(0);
  });
  it("fora do rolador fica no teto", () => {
    expect(edgeVelocity(2000, 0, 800)).toBe(22);
  });
  it("rolador pequeno demais não rola", () => {
    expect(edgeVelocity(10, 0, 100)).toBe(0);
  });
});
