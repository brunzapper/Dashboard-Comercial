// Versão: 1.0 | Data: 28/11/2026
// Guias de alinhamento durante o arraste (auditoria UX 28/11/2026, 8.3): o
// item em movimento é comparado aos demais em UNIDADES do grid (o RGL já
// prende tudo às células, então "alinhado" é igualdade exata). Devolve as
// linhas verticais (x) e horizontais (y) onde uma borda ou o centro do item
// coincide com a de outro widget. Puro — o grid só desenha.
export interface GuideRect {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface AlignGuides {
  /** Colunas (em unidades do grid) com guia vertical. */
  xs: number[];
  /** Linhas (em unidades do grid) com guia horizontal. */
  ys: number[];
}

export function alignGuides(
  moving: GuideRect,
  others: readonly GuideRect[]
): AlignGuides {
  const mx = [moving.x, moving.x + moving.w, moving.x + moving.w / 2];
  const my = [moving.y, moving.y + moving.h, moving.y + moving.h / 2];
  const xs = new Set<number>();
  const ys = new Set<number>();
  for (const o of others) {
    if (o.i === moving.i) continue;
    const ox = [o.x, o.x + o.w, o.x + o.w / 2];
    const oy = [o.y, o.y + o.h, o.y + o.h / 2];
    for (const a of mx) for (const b of ox) if (a === b) xs.add(a);
    for (const a of my) for (const b of oy) if (a === b) ys.add(a);
  }
  return {
    xs: [...xs].sort((a, b) => a - b),
    ys: [...ys].sort((a, b) => a - b),
  };
}
