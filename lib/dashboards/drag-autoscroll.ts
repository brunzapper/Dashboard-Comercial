// Versão: 1.0 | Data: 28/11/2026
// Auto-rolagem durante o ARRASTE/redimensionamento de um widget (auditoria UX
// 28/11/2026, 8.3 item 4): antes o arraste só alcançava a janela visível — era
// preciso soltar, rolar e arrastar de novo. Perto da borda do rolador, a tela
// anda na direção da borda, mais rápido quanto mais perto. Puro: o grid liga o
// laço (rAF) só durante o gesto.

/** px a rolar neste quadro num eixo (negativo = para trás). */
export function edgeVelocity(
  pos: number,
  start: number,
  end: number,
  edge = 56,
  max = 22
): number {
  if (end - start <= edge * 2) return 0;
  if (pos < start + edge) {
    const depth = Math.min(edge, start + edge - pos);
    return -Math.ceil((depth / edge) * max);
  }
  if (pos > end - edge) {
    const depth = Math.min(edge, pos - (end - edge));
    return Math.ceil((depth / edge) * max);
  }
  return 0;
}
