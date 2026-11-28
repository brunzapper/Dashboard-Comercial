import { describe, expect, it } from "vitest";

import { countDueGroups, dueGroupOf } from "./due-groups";

const TODAY = "2026-11-28";
const t = (due: string | null, done = false) => ({
  due_date: due,
  completed_at: done ? "2026-11-01T00:00:00Z" : null,
});

describe("dueGroupOf", () => {
  it("classifica por prazo e estado", () => {
    expect(dueGroupOf(t("2026-11-27"), TODAY)).toBe("atrasadas");
    expect(dueGroupOf(t("2026-11-28"), TODAY)).toBe("hoje");
    expect(dueGroupOf(t("2026-12-05"), TODAY)).toBe("proximos_7");
    expect(dueGroupOf(t("2026-12-06"), TODAY)).toBe("depois");
    expect(dueGroupOf(t(null), TODAY)).toBe("sem_prazo");
    expect(dueGroupOf(t("2026-01-01", true), TODAY)).toBe("concluidas");
  });

  it("aceita due_date com horário", () => {
    expect(dueGroupOf(t("2026-11-28T09:00:00"), TODAY)).toBe("hoje");
  });
});

describe("countDueGroups", () => {
  it("conta cada grupo", () => {
    const c = countDueGroups(
      [t("2026-11-01"), t("2026-11-02"), t("2026-11-28"), t(null), t(null, true)],
      TODAY
    );
    expect(c).toMatchObject({
      atrasadas: 2,
      hoje: 1,
      sem_prazo: 1,
      concluidas: 1,
      depois: 0,
    });
  });
});
