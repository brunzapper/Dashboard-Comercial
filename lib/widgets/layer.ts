// Versão: 1.0 | Data: 28/11/2026
// Camada de widget (settings.layer — auditoria UX 28/11/2026, 8.3). Puro: o
// grid traduz a camada em z-index do item e o servidor só grava o inteiro
// saneado. Faixa curta de propósito: o z-index do item precisa ficar ABAIXO
// das sobreposições do canvas (âncoras de criação z-20, conectores z-30).
export const WIDGET_LAYER_MAX = 3;

export function clampWidgetLayer(v: unknown): number {
  const n = typeof v === "number" && Number.isFinite(v) ? Math.round(v) : 0;
  return Math.max(-WIDGET_LAYER_MAX, Math.min(WIDGET_LAYER_MAX, n));
}

/** z-index do item do grid (1..7; camada 0 = 4). */
export function widgetLayerZ(layer: unknown): number {
  return clampWidgetLayer(layer) + WIDGET_LAYER_MAX + 1;
}

/**
 * Camada nova ao trazer para frente / enviar para trás: passa de TODOS os
 * outros (máx+1 / mín−1), presa à faixa.
 */
export function nextWidgetLayer(
  current: number,
  others: readonly number[],
  dir: "front" | "back"
): number {
  const pool = others.map(clampWidgetLayer);
  if (dir === "front") {
    const top = pool.length > 0 ? Math.max(...pool) : 0;
    return clampWidgetLayer(Math.max(current, top + 1));
  }
  const bottom = pool.length > 0 ? Math.min(...pool) : 0;
  return clampWidgetLayer(Math.min(current, bottom - 1));
}
