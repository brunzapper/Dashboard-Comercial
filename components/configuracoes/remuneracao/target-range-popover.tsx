// Versão: 1.0 | Data: 03/12/2026
// "Metas em período": grava a meta de UM membro × indicador para uma faixa de
// meses de lançamento de uma vez (mesmo plano, meta variando mês a mês — antes
// só dava para digitar célula a célula, mês a mês). Só chama saveTargetRange;
// a conversão apuração/goals/re-derive é do saveTarget (dono único). Meses
// fora da vigência do plano são pulados no servidor e o aviso volta na mensagem.
"use client";

import { useState, useTransition } from "react";
import { CalendarRange } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { notifyActionError } from "@/lib/feedback/notify";
import { saveTargetRange } from "@/app/(app)/operacao/remuneracao/actions";

const SELECT_CLASS =
  "border-input bg-background h-8 w-full rounded-md border px-2 text-sm";

function parseNumber(text: string): number | null {
  const t = text.trim().replace(/\./g, "").replace(",", ".");
  if (t === "") return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function splitYm(v: string): { year: number; month: number } | null {
  const m = /^(\d{4})-(\d{2})$/.exec(v);
  return m ? { year: Number(m[1]), month: Number(m[2]) } : null;
}

export function TargetRangePopover(props: {
  planId: string;
  members: { id: string; label: string }[];
  factors: { id: string; label: string }[];
  year: number;
  month: number;
  onDone: (message: string) => void;
}) {
  const ym = `${props.year}-${String(props.month).padStart(2, "0")}`;
  const [open, setOpen] = useState(false);
  const [memberId, setMemberId] = useState(props.members[0]?.id ?? "");
  const [factorId, setFactorId] = useState(props.factors[0]?.id ?? "");
  const [from, setFrom] = useState(ym);
  const [to, setTo] = useState(ym);
  const [value, setValue] = useState("");
  const [pending, startTransition] = useTransition();

  const apply = (clear: boolean) => {
    const f = splitYm(from);
    const t = splitYm(to);
    const v = clear ? null : parseNumber(value);
    if (!memberId || !factorId || !f || !t) return;
    if (!clear && v == null) {
      notifyActionError("Metas em período", "Informe o valor da meta.");
      return;
    }
    startTransition(async () => {
      const res = await saveTargetRange({
        planId: props.planId,
        responsibleId: memberId,
        factorId,
        fromYear: f.year,
        fromMonth: f.month,
        toYear: t.year,
        toMonth: t.month,
        value: v,
      });
      if (!res.ok) {
        notifyActionError("Metas em período", res.message);
        return;
      }
      props.onDone(res.message ?? "Meta aplicada.");
      setOpen(false);
    });
  };

  if (props.members.length === 0 || props.factors.length === 0) return null;
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button type="button" size="sm" variant="outline">
          <CalendarRange className="size-4" /> Metas em período
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-80 p-3">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium">Meta em vários meses</p>
          <p className="text-muted-foreground text-xs">
            Grava a mesma meta em cada mês do período (meses de lançamento).
            Depois ajuste um mês específico direto na grade.
          </p>
          <label className="flex flex-col gap-1 text-xs">
            Responsável
            <select
              className={SELECT_CLASS}
              value={memberId}
              onChange={(e) => setMemberId(e.target.value)}
            >
              {props.members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs">
            Indicador
            <select
              className={SELECT_CLASS}
              value={factorId}
              onChange={(e) => setFactorId(e.target.value)}
            >
              {props.factors.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>
          <div className="flex items-center gap-2">
            <label className="flex flex-1 flex-col gap-1 text-xs">
              De
              <Input
                type="month"
                className="h-8"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
              />
            </label>
            <label className="flex flex-1 flex-col gap-1 text-xs">
              Até
              <Input
                type="month"
                className="h-8"
                value={to}
                onChange={(e) => setTo(e.target.value)}
              />
            </label>
          </div>
          <label className="flex flex-col gap-1 text-xs">
            Meta
            <Input
              className="h-8 text-right"
              inputMode="decimal"
              placeholder="Valor da meta"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") apply(false);
              }}
            />
          </label>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              size="sm"
              onClick={() => apply(false)}
              disabled={pending}
            >
              {pending ? "Aplicando…" : "Aplicar"}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => apply(true)}
              disabled={pending}
            >
              Limpar período
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
