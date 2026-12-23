// Versão: 1.2 | Data: 22/12/2026
// v1.2: no tema escuro a caixa MARCADA volta a ser preenchida — o fundo do
// escuro (dark:bg-input/30) vencia o da marca, e o visto preto sumia nele.
// Versão: 1.1 | Data: 03/08/2026
// Componente Checkbox (shadcn/ui, new-york) sobre radix-ui.
"use client";

import * as React from "react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";
import { CheckIcon, MinusIcon } from "lucide-react";

import { cn } from "@/lib/utils";

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative border-input dark:bg-input/30 after:absolute after:-inset-2 after:content-[''] data-[state=checked]:bg-brand data-[state=checked]:text-brand-foreground data-[state=checked]:border-brand dark:data-[state=checked]:bg-brand dark:data-[state=indeterminate]:bg-brand data-[state=indeterminate]:bg-brand data-[state=indeterminate]:text-brand-foreground data-[state=indeterminate]:border-brand focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="flex items-center justify-center text-current transition-none"
      >
        {props.checked === "indeterminate" ? (
          <MinusIcon className="size-3.5" />
        ) : (
          <CheckIcon className="size-3.5" />
        )}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
