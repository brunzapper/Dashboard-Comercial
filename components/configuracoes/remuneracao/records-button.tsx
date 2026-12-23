// Versão: 1.2 | Data: 22/12/2026
// v1.2 (22/12/2026): a frase diz também que dá para pagar à parte (adicional).
// Versão: 1.1 | Data: 22/12/2026
// v1.1 (22/12/2026): a frase diz também que dá para mudar só a comissão.
// Versão: 1.0 | Data: 22/12/2026
// v1.0 (22/12/2026): a porta de entrada da tela "Registros que contam", igual na
// grade de Lançamentos e nos cartões da Visão geral. Existia só um ícone que
// aparecia ao passar o mouse no Realizado — ninguém o encontrava. O botão tem
// nome, fica sempre à vista e diz quantos registros já fogem do padrão.
"use client";

import { ListChecks } from "lucide-react";

import { Button } from "@/components/ui/button";

/** A frase que ensina o caminho, dita onde o botão está. */
export function RecordsHint() {
  return (
    <p className="text-muted-foreground flex items-start gap-2 text-sm">
      <ListChecks className="mt-0.5 size-4 shrink-0" />
      <span>
        Todo registro conta por padrão. Para tirar um da conta, fazer ele contar
        em outro mês ou pagá-lo à parte, como adicional da comissão, clique em{" "}
        <span className="text-foreground font-medium">Registros</span> na pessoa.
        Dá para mudar só a comissão, sem mexer na meta.
      </span>
    </p>
  );
}

export function RecordsButton(props: {
  memberLabel: string;
  /** Registros que não contam, foram levados ou vieram de outro mês. */
  adjusted: number;
  onClick: () => void;
}) {
  const { adjusted } = props;
  const ajustes = adjusted === 1 ? "1 ajuste" : `${adjusted} ajustes`;
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="h-7 px-2 text-xs"
      aria-label={
        adjusted > 0
          ? `Registros de ${props.memberLabel}: ${ajustes}`
          : `Registros de ${props.memberLabel}`
      }
      title={
        adjusted > 0
          ? "Há registros que não contam ou contam em outro mês. Clique para ver."
          : "Veja os registros do mês e escolha quais contam."
      }
      onClick={props.onClick}
    >
      <ListChecks className="size-3.5" />
      Registros
      {adjusted > 0 ? (
        <span className="rounded-full bg-amber-500/15 px-1.5 text-amber-700 dark:text-amber-400">
          {ajustes}
        </span>
      ) : null}
    </Button>
  );
}
