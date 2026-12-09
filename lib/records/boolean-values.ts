// Versão: 1.0 | Data: 09/12/2026
// Campo Sim/Não (`booleano`): o valor GRAVADO é `true`/`false`. Módulo ÚNICO
// de duas regras (09/12/2026):
//  - FILTRO (sub-base, perfil de operação, automação, construtor, barra da
//    tabela): o valor é escolhido numa LISTA "Sim"/"Não" que grava
//    `true`/`false` — nunca texto livre. Motivo: a sub-base "SALs" tinha
//    "Aceito por vendas? = Sim" digitado à mão; o predicado compara a coluna
//    crua e "Sim" nunca casava, então a sub contava só a outra alternativa.
//  - FÓRMULA: comparar um campo Sim/Não com outro texto gera AVISO (não
//    bloqueia) dizendo que só aceita true ou false.
// PURO e client-safe (os editores são Client Components).
import type { OperandRef } from "./date-operands";
import type { Formula } from "./formulas";

export const BOOLEAN_STORED_VALUES = ["true", "false"] as const;

/** Opções da lista de valor de um campo Sim/Não (rótulo → valor gravado). */
export const BOOLEAN_FILTER_OPTIONS: { value: string; label: string }[] = [
  { value: "true", label: "Sim" },
  { value: "false", label: "Não" },
];

/** Colunas do núcleo de `records` que são Sim/Não. */
export const CORE_BOOLEAN_REFS: readonly string[] = ["closed"];

/** A lista de opções é a de um campo Sim/Não (como os carregadores a montam)? */
export function isBooleanOptionList(opts: readonly string[]): boolean {
  return (
    opts.length === BOOLEAN_STORED_VALUES.length &&
    opts.every((o, i) => o === BOOLEAN_STORED_VALUES[i])
  );
}

/** Opções de uma lista ESTÁTICA de valores de filtro: Sim/Não com rótulo,
 *  o resto com valor = rótulo. Dono único — os três editores de predicado
 *  (sub-base, perfil, automação) a usam. */
export function staticFilterOptions(
  opts: readonly string[]
): { value: string; label: string }[] {
  return isBooleanOptionList(opts)
    ? BOOLEAN_FILTER_OPTIONS
    : opts.map((o) => ({ value: o, label: o }));
}

/** Ref de filtro de um campo Sim/Não (núcleo ou `custom:`)? */
export function isBooleanFieldRef(
  ref: string,
  booleanCustomKeys: ReadonlySet<string>
): boolean {
  if (CORE_BOOLEAN_REFS.includes(ref)) return true;
  return ref.startsWith("custom:") && booleanCustomKeys.has(ref.slice(7));
}

// Chave do campo por trás de um operando de fórmula (próprio ou casado):
// `closed`, `custom:k`, `match:<fonte>:closed`, `match:<fonte>:custom:k`.
function operandFieldRef(ref: string): string {
  if (!ref.startsWith("match:")) return ref;
  const rest = ref.slice(6);
  const i = rest.indexOf(":");
  return i < 0 ? ref : rest.slice(i + 1);
}

/** Marca `isBoolean` nos operandos de campos Sim/Não (próprios e casados). */
export function annotateBooleanOperands(
  catalog: OperandRef[],
  booleanCustomKeys: ReadonlySet<string>
): OperandRef[] {
  return catalog.map((o) =>
    isBooleanFieldRef(operandFieldRef(o.ref), booleanCustomKeys)
      ? { ...o, isBoolean: true }
      : o
  );
}

const ACCEPTED = new Set<string>(BOOLEAN_STORED_VALUES);

/** Avisos de comparação de um campo Sim/Não com texto que não é true/false —
 *  `[Aceito] = "Sim"`, também dentro de CONT.SE/SOMASE/SE. Um aviso por campo. */
export function booleanLiteralWarnings(
  formula: Formula,
  catalog: OperandRef[]
): string[] {
  const byRef = new Map(catalog.map((o) => [o.ref, o]));
  const t = formula.tokens;
  const flagged = new Map<string, string>();
  const check = (fieldIdx: number, litIdx: number) => {
    const f = t[fieldIdx];
    const lit = t[litIdx];
    if (f?.kind !== "field" || lit?.kind !== "str") return;
    const op = byRef.get(f.ref);
    if (!op?.isBoolean) return;
    if (ACCEPTED.has(lit.value.trim().toLowerCase())) return;
    if (!flagged.has(f.ref)) flagged.set(f.ref, op.label);
  };
  t.forEach((tok, i) => {
    if (tok.kind !== "cmp") return;
    check(i - 1, i + 1);
    check(i + 1, i - 1);
  });
  return [...flagged.values()].map(
    (label) =>
      `"${label}" é um campo Sim/Não: na fórmula ele só aceita true ou false (ex.: [${label}] = true).`
  );
}

/** Mapa ref → valores possíveis dos campos com LISTA de valor no filtro:
 *  seleção (as próprias opções) e Sim/Não (`true`/`false`, rotulados por
 *  `staticFilterOptions`). Dono único dos três editores de predicado — custom
 *  por `custom:<key>`, override do núcleo (0086) pela coluna crua. */
export function selectOptionsByFieldFor(
  defs: readonly {
    field_key: string;
    data_type: string;
    options?: unknown[] | null;
    source_system?: string | null;
  }[]
): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const ref of CORE_BOOLEAN_REFS) out[ref] = [...BOOLEAN_STORED_VALUES];
  for (const f of defs) {
    const ref =
      f.source_system === "core" ? f.field_key : `custom:${f.field_key}`;
    if (f.data_type === "booleano") {
      out[ref] = [...BOOLEAN_STORED_VALUES];
      continue;
    }
    if (f.data_type !== "selecao") continue;
    const opts = (f.options ?? []).map((o) => String(o)).filter(Boolean);
    if (opts.length > 0) out[ref] = opts;
  }
  return out;
}
