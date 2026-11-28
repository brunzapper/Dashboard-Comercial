// Versão: 1.0 | Data: 10/07/2026
// Fase 10: controles reutilizáveis de aparência (color picker nativo + hex).
// Usados pelo menu de fundo do dashboard e pelo editor de aparência do widget.
"use client";

import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

// Normaliza uma cor para o <input type="color"> (que só aceita #rrggbb).
function toHexInput(v: string | undefined): string {
  if (v && /^#[0-9a-fA-F]{6}$/.test(v)) return v;
  return "#3b82f6";
}

export function ColorField({
  label,
  value,
  onChange,
  onClear,
  className,
}: {
  label?: string;
  value: string | undefined;
  onChange: (v: string) => void;
  onClear?: () => void;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {label ? <Label className="text-xs">{label}</Label> : null}
      <div className="flex items-center gap-2">
        {/* 28/11/2026: sem valor, o <input type=color> mostrava AZUL (o valor
            de fallback do navegador), parecendo uma cor escolhida. Agora uma
            amostra xadrez ("sem cor definida") cobre o seletor; o clique passa
            direto para ele. */}
        <span className="relative inline-flex">
          <input
            type="color"
            aria-label={label ?? "Cor"}
            value={toHexInput(value)}
            onChange={(e) => onChange(e.target.value)}
            className="border-input h-8 w-10 cursor-pointer rounded-md border bg-transparent p-0.5"
          />
          {!value ? (
            <span
              aria-hidden
              title="Sem cor definida (usa o padrão)"
              className="pointer-events-none absolute inset-0 rounded-md border bg-[length:8px_8px] bg-[linear-gradient(45deg,#d4d4d8_25%,transparent_25%,transparent_75%,#d4d4d8_75%),linear-gradient(45deg,#d4d4d8_25%,#fff_25%,#fff_75%,#d4d4d8_75%)] bg-[position:0_0,4px_4px]"
            />
          ) : null}
        </span>
        <input
          type="text"
          value={value ?? ""}
          placeholder="Padrão"
          onChange={(e) => onChange(e.target.value)}
          className="border-input h-8 w-28 rounded-md border bg-transparent px-2 text-xs tabular-nums outline-none"
        />
        {onClear && value ? (
          <button
            type="button"
            onClick={onClear}
            className="text-muted-foreground hover:text-foreground text-xs underline"
          >
            limpar
          </button>
        ) : null}
      </div>
    </div>
  );
}
