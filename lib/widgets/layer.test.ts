import { describe, expect, it } from "vitest";

import { clampWidgetLayer, nextWidgetLayer, widgetLayerZ } from "./layer";

describe("camada de widget", () => {
  it("sanea valores fora da faixa e não numéricos", () => {
    expect(clampWidgetLayer(9)).toBe(3);
    expect(clampWidgetLayer(-9)).toBe(-3);
    expect(clampWidgetLayer("2")).toBe(0);
    expect(clampWidgetLayer(1.6)).toBe(2);
  });

  it("z-index fica entre 1 e 7 (abaixo das sobreposições do canvas)", () => {
    expect(widgetLayerZ(undefined)).toBe(4);
    expect(widgetLayerZ(-3)).toBe(1);
    expect(widgetLayerZ(3)).toBe(7);
  });

  it("trazer para frente passa de todos; enviar para trás fica abaixo de todos", () => {
    expect(nextWidgetLayer(0, [0, 1], "front")).toBe(2);
    expect(nextWidgetLayer(0, [0, -1], "back")).toBe(-2);
    expect(nextWidgetLayer(2, [0], "front")).toBe(2);
    expect(nextWidgetLayer(3, [3], "front")).toBe(3);
  });
});
