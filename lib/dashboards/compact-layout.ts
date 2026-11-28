// Versão: 1.0 | Data: 28/11/2026
// "Organizar" do modo edição (auditoria UX/UI 28/11/2026, 8.3): compacta o
// layout PARA CIMA sem trocar colunas nem tamanhos. Cada widget, em ordem de
// leitura, sobe até o primeiro espaço livre da própria coluna (gravidade);
// sobreposições existentes se resolvem porque o 2º do par só entra onde não
// colide. Puro — o grid aplica o patch pelo escritor único de layout.
import type { GridPosition } from "@/lib/widgets/types";

export interface CompactItem extends GridPosition {
  id: string;
}

function overlap(a: GridPosition, b: GridPosition): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

/** Posições novas SÓ dos widgets que mudaram de linha (vazio = já organizado). */
export function compactLayout(items: readonly CompactItem[]): Record<string, GridPosition> {
  const ordered = [...items].sort(
    (a, b) => a.y - b.y || a.x - b.x || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)
  );
  const placed: GridPosition[] = [];
  const patch: Record<string, GridPosition> = {};
  for (const it of ordered) {
    const candidates = [0, ...placed.map((r) => r.y + r.h)].sort((a, b) => a - b);
    let y = it.y;
    for (const cand of candidates) {
      const probe = { x: it.x, y: cand, w: it.w, h: it.h };
      if (!placed.some((o) => overlap(probe, o))) {
        y = cand;
        break;
      }
    }
    placed.push({ x: it.x, y, w: it.w, h: it.h });
    if (y !== it.y) patch[it.id] = { x: it.x, y, w: it.w, h: it.h };
  }
  return patch;
}
