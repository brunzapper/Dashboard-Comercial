// Versão: 1.1 | Data: 22/12/2026
// v1.1 (22/12/2026): "Adicional da comissão" — o registro é pago neste mês (ou no
// mês para onde está sendo levado) à parte dos outros. As opções simples dizem
// "junto com os outros"; escolher outro mês na grade mantém o que ele já era.
// Versão: 1.0 | Data: 22/12/2026
// v1.0 (22/12/2026): "Conta em" — onde um registro conta na Remuneração: no mês
// da tela, em nenhum ou em outro mês. Só escolhe (rascunho); quem grava e
// recalcula é o "Aplicar" do painel (comp-detail-panel). As três saídas ficam à
// vista de uma vez, sem submenu: quem abre pela primeira vez vê tudo o que dá
// para fazer com o registro. O mês é sempre o da REMUNERAÇÃO, nunca o da data
// do registro (plano que apura o mês anterior desloca sozinho).
"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  ROUTE_EXTRA_CHOICE,
  ROUTE_EXTRA_CHOICE_HINT,
  detailMonthText,
} from "@/lib/comp/commission-label";
import { ymKey } from "@/lib/comp/model";
import type { RouteTarget } from "@/lib/comp/record-routing";
import { monthKeyLabel } from "@/lib/date/month-labels";
import { cn } from "@/lib/utils";

import { MonthGrid } from "./month-nav";

function Choice(props: {
  label: string;
  hint: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={props.selected}
      className={cn(
        "hover:bg-accent flex w-full items-start gap-2 rounded-md px-2 py-1.5 text-left",
        props.selected && "bg-primary/10"
      )}
      onClick={props.onClick}
    >
      <Check
        className={cn("mt-0.5 size-4 shrink-0", !props.selected && "opacity-0")}
      />
      <span className="flex flex-col">
        <span className="text-sm font-medium">{props.label}</span>
        <span className="text-muted-foreground text-xs">{props.hint}</span>
      </span>
    </button>
  );
}

export function RecordRouteMenu(props: {
  /** Do que se trata, para leitor de tela ("Onde Negócio A conta"). */
  ariaLabel: string;
  /** Situação atual; null = lista com situações diferentes ("Mudar todos"). */
  value: RouteTarget | null;
  /** Texto do botão quando `value` é null. */
  label?: string;
  /** Mês em tela ("AAAA-MM"). */
  ym: string;
  /** Mês que a pessoa veio completar: vira a primeira opção. */
  bringTo?: string | null;
  /** Mês de onde o registro veio: dá para devolvê-lo com um clique. */
  returnTo?: string | null;
  /** Escolha ainda não aplicada — o botão ganha destaque. */
  changed?: boolean;
  disabled?: boolean;
  /** Motivo de um mês não servir (fora da vigência do plano). */
  blockedReason: (year: number, month: number) => string | null;
  /** O limite de meses dito por extenso, abaixo da grade. */
  limitNote?: string | null;
  /** Ele pode ser pago como adicional de alguma comissão? */
  extraAllowed?: boolean;
  /** Onde ele é pago como adicional hoje; null = em lugar nenhum. */
  extraAt?: RouteTarget | null;
  /** `extra` ausente = manter como ele é pago hoje (só o mês muda). */
  onChange: (to: RouteTarget, extra?: boolean) => void;
}) {
  const { value, ym, extraAt = null } = props;
  // Veio justamente do mês para onde se está levando: uma opção só basta.
  const returnTo = props.returnTo !== props.bringTo ? props.returnTo : null;
  const [open, setOpen] = useState(false);
  const pick = (to: RouteTarget, extra?: boolean) => {
    setOpen(false);
    props.onChange(to === ym ? "here" : to, extra);
  };
  // O adicional é pago no mês que a pessoa veio completar, ou no da tela.
  const extraTo = props.bringTo ?? "here";
  const marked = value && value !== "here" && value !== "none" ? value : ym;
  const text =
    value == null
      ? props.label
      : value === "here"
        ? monthKeyLabel(ym)
        : value === "none"
          ? "Não conta"
          : monthKeyLabel(value);
  const shown = props.changed && extraAt != null ? `${text}, adicional` : text;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={value == null ? props.ariaLabel : `${props.ariaLabel}: ${shown}`}
          disabled={props.disabled}
          className={cn(
            "hover:bg-accent inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs whitespace-nowrap disabled:pointer-events-none disabled:opacity-60",
            // O padrão fica discreto; o que foge dele precisa saltar aos olhos.
            value != null && value !== "here" && "border-amber-500 font-medium",
            props.changed && "border-primary bg-primary/10 font-medium"
          )}
        >
          {shown}
          <ChevronDown className="text-muted-foreground size-3.5" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        // Tela baixa: rola por dentro em vez de sair da tela.
        className="max-h-(--radix-popover-content-available-height) w-72 overflow-y-auto p-2"
      >
        {props.bringTo ? (
          <Choice
            label={`Contar em ${detailMonthText(props.bringTo)}`}
            hint="Leva para o mês que você estava vendo."
            selected={value === props.bringTo && extraAt == null}
            onClick={() => pick(props.bringTo as string, false)}
          />
        ) : null}
        {returnTo ? (
          <Choice
            label={`Devolver para ${detailMonthText(returnTo)}`}
            hint="Volta a contar no mês de onde veio."
            selected={value === returnTo}
            onClick={() => pick(returnTo, false)}
          />
        ) : null}
        <Choice
          label={`Contar em ${detailMonthText(ym)}`}
          hint={
            props.returnTo
              ? "Entra na conta do mês em tela."
              : "O padrão: conta no próprio mês."
          }
          selected={value === "here" && extraAt !== "here"}
          onClick={() => pick("here", false)}
        />
        {props.extraAllowed ? (
          <Choice
            label={`${ROUTE_EXTRA_CHOICE} em ${detailMonthText(props.bringTo ?? ym)}`}
            hint={ROUTE_EXTRA_CHOICE_HINT}
            selected={extraAt === extraTo}
            onClick={() => pick(extraTo, true)}
          />
        ) : null}
        <Choice
          label="Não contar"
          hint="Fica fora da conta. Dá para voltar atrás depois."
          selected={value === "none"}
          onClick={() => pick("none", false)}
        />
        <div className="mt-2 border-t px-2 pt-2">
          <p className="text-sm font-medium">Contar em outro mês</p>
          <p className="text-muted-foreground mb-1 text-xs">
            Escolha o mês da remuneração:
          </p>
          <MonthGrid
            year={Number(marked.slice(0, 4))}
            month={Number(marked.slice(5, 7))}
            blockedReason={props.blockedReason}
            onPick={(y, m) => pick(ymKey(y, m))}
          />
          {props.limitNote ? (
            <p className="text-muted-foreground mt-1 text-xs">{props.limitNote}</p>
          ) : null}
        </div>
      </PopoverContent>
    </Popover>
  );
}
