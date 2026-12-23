// Versão: 1.0 | Data: 22/12/2026
// v1.0 (22/12/2026): ADICIONAL DA COMISSÃO na tela — a explicação do valor
// (CommissionExtraNote, a mesma na grade, no cartão e no painel de registros) e
// os campos de quem o marca (ExtraFields: a caixa, o motivo e a taxa). As frases
// são de lib/comp/commission-label.ts; a conta, de computeEntry.
"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  ROUTE_EXTRA_HINT,
  ROUTE_EXTRA_LABEL,
  ROUTE_EXTRA_MIXED,
  ROUTE_EXTRA_REASON_LABEL,
  ROUTE_EXTRA_REASON_PLACEHOLDER,
  commissionExtraMemory,
  routeExtraRateHint,
  routeExtraRateLabel,
} from "@/lib/comp/commission-label";
import {
  MAX_EXTRA_REASON,
  type CompCommissionExtraBreakdown,
} from "@/lib/comp/model";
import { cn } from "@/lib/utils";

/** A conta, a origem e o motivo de um adicional, uma linha para cada. */
export function CommissionExtraNote(props: {
  extra: CompCommissionExtraBreakdown;
}) {
  const { formula, note, reason } = commissionExtraMemory(props.extra);
  return (
    <>
      {formula ? <span className="block text-xs tabular-nums">{formula}</span> : null}
      <span className="text-muted-foreground block text-xs">{note}</span>
      {reason ? <span className="block text-xs">Motivo: {reason}</span> : null}
    </>
  );
}

/** Uma comissão marcada que aceita adicional, e a taxa da faixa dela. */
export interface ExtraRateField {
  id: string;
  label: string;
  kind: "pct" | "per_unit";
  /** undefined = ele será pago em outro mês, cuja faixa ainda não se sabe. */
  rate: number | null | undefined;
}

/** O que está nos campos; null = os registros escolhidos têm valores diferentes. */
export interface ExtraForm {
  reason: string | null;
  /** Por comissão, em texto até aplicar. */
  rates: Record<string, string | null>;
}

/**
 * Taxa digitada → número; null = vazio; undefined = não é número. Na porcentagem
 * o ponto é sempre decimal ("12.5" lido como 125 pagaria dez vezes mais); no
 * valor em R$, "1.500" é milhar.
 */
export function parseExtraRate(
  text: string,
  kind: ExtraRateField["kind"]
): number | null | undefined {
  const t = text.replace(/[%\s]|R\$/g, "");
  if (t === "") return null;
  const thousands =
    t.includes(",") || (kind === "per_unit" && /^\d{1,3}(\.\d{3})+$/.test(t));
  const v = Number((thousands ? t.replace(/\./g, "") : t).replace(",", "."));
  return Number.isFinite(v) && v >= 0 ? v : undefined;
}

export function ExtraFields(props: {
  /** Todos, nenhum ou só parte dos registros escolhidos. */
  checked: boolean | "indeterminate";
  onChecked: (on: boolean) => void;
  fields: ExtraRateField[];
  form: ExtraForm;
  onReason: (text: string) => void;
  onRate: (commissionId: string, text: string) => void;
  /** Comissão marcada em que não há adicional. */
  blockedNote: string | null;
  disabled: boolean;
}) {
  const { checked, fields, form, disabled } = props;
  return (
    <div className="flex flex-col gap-3 rounded-md border p-3">
      <label className="flex cursor-pointer items-start gap-2">
        <Checkbox
          className="mt-0.5"
          checked={checked}
          disabled={disabled}
          onCheckedChange={(v) => props.onChecked(v === true)}
        />
        <span>
          <span className="font-medium">{ROUTE_EXTRA_LABEL}</span>
          <span className="text-muted-foreground block text-xs">
            {ROUTE_EXTRA_HINT}
          </span>
        </span>
      </label>
      {checked !== false ? (
        <div className="flex flex-wrap gap-3 pl-6">
          <label className="flex min-w-64 flex-2 flex-col gap-1 text-xs">
            {ROUTE_EXTRA_REASON_LABEL}
            <Input
              className="h-8"
              maxLength={MAX_EXTRA_REASON}
              placeholder={
                form.reason == null ? ROUTE_EXTRA_MIXED : ROUTE_EXTRA_REASON_PLACEHOLDER
              }
              value={form.reason ?? ""}
              disabled={disabled}
              onChange={(e) => props.onReason(e.target.value)}
            />
          </label>
          {fields.map((f) => {
            const saved = form.rates[f.id];
            const text = saved ?? "";
            const invalid = parseExtraRate(text, f.kind) === undefined;
            return (
              <label key={f.id} className="flex min-w-56 flex-1 flex-col gap-1 text-xs">
                {routeExtraRateLabel(f.kind, f.label)}
                <Input
                  className={cn("h-8", saved !== null && "max-w-32")}
                  inputMode="decimal"
                  aria-invalid={invalid}
                  placeholder={saved === null ? ROUTE_EXTRA_MIXED : undefined}
                  value={text}
                  disabled={disabled}
                  onChange={(e) => props.onRate(f.id, e.target.value)}
                />
                <span className={invalid ? "text-destructive" : "text-muted-foreground"}>
                  {invalid
                    ? "Digite só o número, como 12,5."
                    : routeExtraRateHint(f.kind, f.rate)}
                </span>
              </label>
            );
          })}
          {props.blockedNote ? (
            <p className="text-muted-foreground w-full text-xs">{props.blockedNote}</p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
