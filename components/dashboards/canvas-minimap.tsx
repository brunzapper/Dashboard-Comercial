"use client";

// Versão: 1.0 | Data: 28/11/2026
// Mini-mapa do canvas (auditoria UX 28/11/2026, 8.3): num painel maior que a
// tela, mostra onde cada widget está e qual parte se vê agora; clicar (ou
// arrastar) no mapa leva a vista até lá. Só no modo de edição e só quando o
// canvas passa da tela — num painel que cabe inteiro ele seria ruído.
//
// Os roladores são os MESMOS da auto-rolagem do arraste: vertical no
// <main data-app-main>, horizontal no container do grid (scrollRef). O mapa
// não guarda geometria de widget: recebe os retângulos em px do canvas.

import { useEffect, useRef, useState } from "react";
import { Map as MapIcon, Minus } from "lucide-react";

import { cn } from "@/lib/utils";

export interface MinimapRect {
  id: string;
  left: number;
  top: number;
  width: number;
  height: number;
}

interface View {
  left: number;
  top: number;
  width: number;
  height: number;
  /** O canvas passa da área visível em algum eixo. */
  overflows: boolean;
}

const MAP_W = 168;
const MAP_MAX_H = 200;

function mainScroller(): HTMLElement | null {
  return document.querySelector<HTMLElement>("main[data-app-main]");
}

export function CanvasMinimap({
  canvasRef,
  scrollRef,
  canvasW,
  canvasH,
  rects,
  selectedIds,
}: {
  canvasRef: React.RefObject<HTMLDivElement | null>;
  scrollRef: React.RefObject<HTMLDivElement | null>;
  canvasW: number;
  canvasH: number;
  rects: readonly MinimapRect[];
  selectedIds: ReadonlySet<string>;
}) {
  const [view, setView] = useState<View | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const draggingRef = useRef(false);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const canvas = canvasRef.current;
      const sc = scrollRef.current;
      const main = mainScroller();
      if (!canvas || !sc || !main) return;
      const c = canvas.getBoundingClientRect();
      const s = sc.getBoundingClientRect();
      const m = main.getBoundingClientRect();
      // Janela visível = interseção do container horizontal com o <main>.
      const visLeft = Math.max(s.left, m.left);
      const visRight = Math.min(s.right, m.right);
      const visTop = Math.max(s.top, m.top);
      const visBottom = Math.min(s.bottom, m.bottom);
      setView({
        left: visLeft - c.left,
        top: visTop - c.top,
        width: Math.max(0, visRight - visLeft),
        height: Math.max(0, visBottom - visTop),
        overflows:
          c.width > visRight - visLeft + 4 || c.height > m.height * 1.15,
      });
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    schedule();
    const main = mainScroller();
    const sc = scrollRef.current;
    main?.addEventListener("scroll", schedule, { passive: true });
    sc?.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      main?.removeEventListener("scroll", schedule);
      sc?.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [canvasRef, scrollRef, canvasW, canvasH]);

  if (!view?.overflows || canvasW <= 0 || canvasH <= 0) return null;

  const scale = Math.min(MAP_W / canvasW, MAP_MAX_H / canvasH);
  const mapW = canvasW * scale;
  const mapH = canvasH * scale;

  // Leva o ponto (em px do canvas) para o CENTRO da área visível.
  function jumpTo(cx: number, cy: number, smooth: boolean) {
    const canvas = canvasRef.current;
    const sc = scrollRef.current;
    const main = mainScroller();
    if (!canvas || !sc || !main || !view) return;
    const behavior: ScrollBehavior = smooth ? "smooth" : "auto";
    main.scrollBy({ top: cy - (view.top + view.height / 2), behavior });
    sc.scrollBy({ left: cx - (view.left + view.width / 2), behavior });
  }
  function pointToCanvas(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) / scale,
      y: (e.clientY - r.top) / scale,
    };
  }

  if (collapsed) {
    return (
      <button
        type="button"
        onClick={() => setCollapsed(false)}
        className="bg-background/95 text-muted-foreground hover:text-foreground fixed right-4 bottom-20 z-30 flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs shadow-md backdrop-blur"
        title="Mostrar o mini-mapa do painel"
      >
        <MapIcon className="size-3.5" aria-hidden /> Mapa
      </button>
    );
  }

  return (
    <div
      className="bg-background/95 fixed right-4 bottom-20 z-30 flex flex-col gap-1 rounded-lg border p-2 shadow-md backdrop-blur"
      aria-label="Mini-mapa do painel"
    >
      <div className="text-muted-foreground flex items-center justify-between gap-2 text-2xs">
        <span>Mapa do painel</span>
        <button
          type="button"
          onClick={() => setCollapsed(true)}
          className="hover:text-foreground rounded p-0.5"
          aria-label="Recolher o mini-mapa"
          title="Recolher"
        >
          <Minus className="size-3" aria-hidden />
        </button>
      </div>
      <div
        role="presentation"
        className="bg-muted/40 relative cursor-pointer touch-none overflow-hidden rounded-sm"
        style={{ width: mapW, height: mapH }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          draggingRef.current = true;
          const p = pointToCanvas(e);
          jumpTo(p.x, p.y, true);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          const p = pointToCanvas(e);
          jumpTo(p.x, p.y, false);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
      >
        {rects.map((r) => (
          <div
            key={r.id}
            className={cn(
              "absolute rounded-[1px]",
              selectedIds.has(r.id) ? "bg-brand/70" : "bg-foreground/25"
            )}
            style={{
              left: r.left * scale,
              top: r.top * scale,
              width: Math.max(2, r.width * scale),
              height: Math.max(2, r.height * scale),
            }}
          />
        ))}
        <div
          className="border-brand pointer-events-none absolute rounded-sm border-2"
          style={{
            left: Math.max(0, view.left * scale),
            top: Math.max(0, view.top * scale),
            width: Math.min(mapW, view.width * scale),
            height: Math.min(mapH, view.height * scale),
          }}
        />
      </div>
    </div>
  );
}
