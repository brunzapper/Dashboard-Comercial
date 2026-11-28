// Versão: 1.0 | Data: 28/11/2026
// Menu "Gerenciar" do cabeçalho de /registros (auditoria de UX, R2). O cabeçalho
// tinha 9 botões do mesmo peso — importar/exportar (uso diário) misturados com
// administração rara (Bases, Campos, Sync, Base manual, Log, Lixeira). As ações
// raras agora moram aqui; o gate de cada item continua sendo do chamador (a
// página só passa os itens que a pessoa pode ver).
"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface ManageMenuItem {
  href: string;
  label: string;
}

export function ManageMenu({ items }: { items: ManageMenuItem[] }) {
  if (items.length === 0) return null;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-1">
          Gerenciar
          <ChevronDown className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {items.map((i) => (
          <DropdownMenuItem key={i.href} asChild>
            <Link href={i.href}>{i.label}</Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
