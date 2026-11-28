// Versão: 1.0 | Data: 28/11/2026
// Aviso de tela estreita (auditoria de UX, G4). O app é desktop-first: tabelas,
// calendário e o construtor dependem de largura (praticamente não há classes de
// breakpoint). Em vez de deixar a pessoa descobrir sozinha, abaixo de 1024px
// mostramos uma faixa fixa, dispensável por sessão. Alvo declarado: ≥ 1024px.
"use client";

import { useState, useSyncExternalStore } from "react";
import { Monitor, X } from "lucide-react";

import { Button } from "@/components/ui/button";

export const MIN_SUPPORTED_WIDTH = 1024;
const STORAGE_KEY = "narrow-screen-notice:dismissed";

function subscribeResize(cb: () => void) {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
}

export function NarrowScreenNotice() {
  // Largura da janela como store externo (sem setState em efeito).
  const narrow = useSyncExternalStore(
    subscribeResize,
    () => window.innerWidth < MIN_SUPPORTED_WIDTH,
    () => false
  );
  const [dismissed, setDismissed] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  });

  if (!narrow || dismissed) return null;
  return (
    <div
      role="status"
      className="bg-warning/15 text-foreground border-warning/40 fixed inset-x-0 bottom-0 z-50 flex items-start gap-3 border-t px-4 py-3 text-sm"
    >
      <Monitor className="mt-0.5 size-4 shrink-0" aria-hidden />
      <p className="flex-1">
        Esta tela foi desenhada para janelas a partir de {MIN_SUPPORTED_WIDTH}px
        de largura. Em telas menores algumas áreas (tabelas, calendário e o
        construtor de widgets) ficam apertadas; use um computador ou gire o
        aparelho para melhor resultado.
      </p>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Dispensar aviso"
        onClick={() => {
          setDismissed(true);
          try {
            window.sessionStorage.setItem(STORAGE_KEY, "1");
          } catch {
            // sem storage: só some até o próximo carregamento
          }
        }}
      >
        <X className="size-4" />
      </Button>
    </div>
  );
}
