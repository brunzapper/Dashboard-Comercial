// Versão: 1.0 | Data: 28/11/2026
// Seleção múltipla no canvas (auditoria UX 28/11/2026, 8.3): Shift+clique
// junta widgets num grupo, e arrastar QUALQUER um deles leva os outros junto
// pelo mesmo deslocamento. O RGL só sabe mover um item por gesto; o grupo é
// aplicado no DROP, a partir das posições BASE. Puro — o grid só aplica.
//
// O deslocamento é UM para o grupo inteiro e é limitado para que NENHUM
// membro saia do canvas: se o arrastado foi solto rente à borda esquerda e
// outro membro está mais à esquerda que ele, o grupo para onde o primeiro
// encosta — inclusive o próprio arrastado, que recua o necessário. Mover só
// parte do grupo (ou esmagar um membro contra a borda) desmancharia o
// arranjo que a pessoa montou, que é o motivo de selecionar em grupo.

export interface GroupRect {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Posições finais de TODOS os membros (o arrastado incluso), ou um mapa vazio
 * quando o deslocamento efetivo é zero. `dropped` é onde o RGL soltou o
 * arrastado; `members` são as BASES do grupo (o arrastado incluso).
 */
export function groupMovePatch(
  draggedId: string,
  dropped: { x: number; y: number },
  members: readonly GroupRect[],
  cols: number,
  maxRows: number
): Map<string, { x: number; y: number }> {
  const out = new Map<string, { x: number; y: number }>();
  const dragged = members.find((m) => m.id === draggedId);
  if (!dragged) return out;
  let dx = dropped.x - dragged.x;
  let dy = dropped.y - dragged.y;
  for (const m of members) {
    // Limites do deslocamento que mantêm ESTE membro dentro do canvas.
    dx = Math.max(dx, -m.x);
    dx = Math.min(dx, cols - m.w - m.x);
    dy = Math.max(dy, -m.y);
    dy = Math.min(dy, maxRows - m.h - m.y);
  }
  if (dx === 0 && dy === 0) return out;
  for (const m of members) out.set(m.id, { x: m.x + dx, y: m.y + dy });
  return out;
}

/** Alterna `id` na seleção (devolve um Set novo — estado imutável). */
export function toggleSelection(
  selected: ReadonlySet<string>,
  id: string
): Set<string> {
  const next = new Set(selected);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  return next;
}

/**
 * Seleção EFETIVA: só ids que ainda estão na tela. Widget excluído ou de
 * outra aba sai da seleção — mover em grupo nunca mira o que ninguém vê.
 */
export function liveSelection(
  selected: ReadonlySet<string>,
  visibleIds: readonly string[]
): Set<string> {
  const vis = new Set(visibleIds);
  return new Set([...selected].filter((id) => vis.has(id)));
}
