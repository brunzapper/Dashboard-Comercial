// Versão: 1.1 | Data: 08/12/2026
// v1.1 (08/12/2026): campos do registro CASADO (`match:<fonte>:custom:<key>`,
//   rótulo "↪ <Fonte>: <Campo>") também ganham Base + `matchSourceRoot` (a Base
//   raiz da fonte casada). Dois campos de mesmo nome em Bases diferentes viram
//   dois operandos casados de rótulo idêntico; só o da Base da fonte casada tem
//   valor no registro casado, e é ele que o tokenizador escolhe.
// BASE de cada operando de fórmula — o que permite que dois campos de Bases
// diferentes com o MESMO rótulo ("Aceito por vendas?" em Leads e em Negócios)
// nunca mais virem "Coluna ambígua".
//
// O rótulo do operando segue LIMPO e load-bearing (round-trip texto⇄tokens);
// a Base entra num metadado à parte (`OperandRef.base`), preenchido aqui a
// partir do `applies_to` do campo. Só ganha Base o campo custom que pertence a
// EXATAMENTE uma Base raiz — campo de todas as Bases (applies_to vazio) ou de
// várias segue sem, e núcleo/meta/manual/escopados (`…@fonte`, que já trazem a
// fonte no rótulo) também.
//
// Os catálogos ÚNICOS (buildAggOperandCatalog, perRecordCalcOperands) chamam
// annotateOperandBases no fim — nenhum sítio monta isso à mão. O tokenizador
// (lib/records/formula-text.ts) usa a Base para:
//   - aceitar a forma QUALIFICADA `[Leads · Aceito por vendas?]` — a MESMA que
//     a lista de campos exibe (displayLabel: "Base · Rótulo");
//   - resolver o rótulo PURO repetido entre Bases pelo contexto (Bases do
//     widget/campo) e, sem contexto, pela ordem do catálogo — nunca erro.
// Módulo puro (client+server).
import type { OperandRef } from "./date-operands";
import { rootSources, type SourceDef } from "@/lib/sources";

export interface OperandBase {
  key: string;
  label: string;
  shortLabel: string;
}

// Separador da forma qualificada — o mesmo de displayLabel (operand-display).
export const BASE_QUALIFIER_SEP = " · ";

/** Campo custom por trás do ref (`custom:x`, `agg:sum:custom:x`); null p/
 *  qualquer outro (núcleo, match:, unified:, meta:, manual:, escopado @fonte). */
export function operandCustomKey(ref: string): string | null {
  let inner = ref;
  if (inner.startsWith("agg:")) {
    if (inner.includes("@")) return null;
    const rest = inner.slice(4);
    const i = rest.indexOf(":");
    if (i < 0) return null;
    inner = rest.slice(i + 1);
  }
  return inner.startsWith("custom:") ? inner.slice(7) : null;
}

/** `match:<fonte>:custom:<key>` (também dentro de `agg:<fn>:`) → fonte casada
 *  + chave do campo custom; null para qualquer outro ref. */
export function parseMatchCustomRef(
  ref: string
): { source: string; key: string } | null {
  let inner = ref;
  if (inner.startsWith("agg:")) {
    if (inner.includes("@")) return null;
    const rest = inner.slice(4);
    const i = rest.indexOf(":");
    if (i < 0) return null;
    inner = rest.slice(i + 1);
  }
  if (!inner.startsWith("match:")) return null;
  const rest = inner.slice(6);
  const i = rest.indexOf(":");
  if (i <= 0) return null;
  const field = rest.slice(i + 1);
  return field.startsWith("custom:")
    ? { source: rest.slice(0, i), key: field.slice(7) }
    : null;
}

/** Base única de um campo a partir do applies_to (record_types). */
export function baseOfAppliesTo(
  appliesTo: readonly string[] | null | undefined,
  sources: readonly SourceDef[]
): OperandBase | null {
  if (!appliesTo || appliesTo.length !== 1) return null;
  const src = rootSources([...sources]).find(
    (s) => s.recordType === appliesTo[0]
  );
  return src
    ? { key: src.key, label: src.label, shortLabel: src.shortLabel }
    : null;
}

/** Anota `base` nos operandos de campo custom de uma só Base. */
export function annotateOperandBases(
  catalog: OperandRef[],
  appliesToByKey: ReadonlyMap<string, readonly string[] | null | undefined>,
  sources: readonly SourceDef[]
): OperandRef[] {
  return catalog.map((o) => {
    if (o.base) return o;
    const match = parseMatchCustomRef(o.ref);
    if (match) {
      const base = baseOfAppliesTo(appliesToByKey.get(match.key), sources);
      if (!base) return o;
      const src = sources.find((s) => s.key === match.source);
      const root = src
        ? rootSources([...sources]).find((r) => r.recordType === src.recordType)
        : undefined;
      return { ...o, base, ...(root ? { matchSourceRoot: root.key } : {}) };
    }
    const key = operandCustomKey(o.ref);
    if (key == null) return o;
    const base = baseOfAppliesTo(appliesToByKey.get(key), sources);
    return base ? { ...o, base } : o;
  });
}

/** Texto da forma qualificada: "Leads · Aceito por vendas?". */
export function qualifiedOperandLabel(o: Pick<OperandRef, "label" | "base">): string {
  return o.base ? `${o.base.shortLabel}${BASE_QUALIFIER_SEP}${o.label}` : o.label;
}

/** A Base casa o qualificador digitado (rótulo curto, completo ou key). */
export function baseMatchesQualifier(base: OperandBase, qualifier: string): boolean {
  const q = qualifier.trim().toLocaleLowerCase("pt-BR");
  return [base.shortLabel, base.label, base.key].some(
    (t) => t.trim().toLocaleLowerCase("pt-BR") === q
  );
}
