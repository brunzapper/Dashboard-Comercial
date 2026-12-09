// Versão: 1.1 | Data: 08/12/2026
// v1.1 (08/12/2026): operando com escopo de sub expressa o grupo (condição `or`).
// GRUPO "OU" num filtro (0158). Um WidgetFilter com `field: "@or"` e
// `op: "or"` carrega em `value` uma lista de ALTERNATIVAS (WidgetFilter[]) —
// o registro passa quando casa PELO MENOS UMA delas. Os demais filtros da lista
// seguem em E com o grupo, então "Fonte em (A,B) E (Aceito = Sim OU Etapa =
// Lead Qualificado)" é [fonte, {@or: [aceito, etapa]}].
//
// Um nível só: alternativa que seja outro grupo é descartada no parse (e o RPC
// a recusa). Hoje o grupo é gravado pelo editor de SUB-BASES e pelo import da
// IA (subSources); os consumidores do predicado da sub o traduzem:
//   - RPC (`run_widget_query`/`_snapshot`, 0158) — achata as alternativas e
//     monta `(alt1 or alt2 ...)`;
//   - modo lista/Registros (PostgREST) — `postgrestOrFilter` em record-list.ts;
//   - avaliação LOCAL (automações, contagem de conectados) — fieldFilterMatches;
//   - operando com escopo de sub (`agg:…@sub`) — vira UMA condição `or`
//     (sourceScopeConds, 08/12/2026) que volta ao RPC como o mesmo `@or`.
// Este módulo é PURO e client-safe (o editor é client).
import type { WidgetFilter } from "./types";

export const OR_FILTER_FIELD = "@or";
export const OR_FILTER_OP = "or" as const;
// Teto de alternativas por grupo (o SQL cresce linear; mais que isso é sinal de
// que a condição cabe num `está em`).
export const MAX_OR_ALTERNATIVES = 20;

export function isOrFilter(f: WidgetFilter | null | undefined): boolean {
  return Boolean(f && f.field === OR_FILTER_FIELD);
}

/** Alternativas de um grupo OU ([] p/ filtro comum ou valor malformado). */
export function orAlternatives(f: WidgetFilter): WidgetFilter[] {
  if (!isOrFilter(f) || !Array.isArray(f.value)) return [];
  return (f.value as unknown[]).filter(
    (a): a is WidgetFilter =>
      Boolean(a) &&
      typeof a === "object" &&
      typeof (a as WidgetFilter).field === "string" &&
      !isOrFilter(a as WidgetFilter)
  );
}

export function makeOrFilter(alternatives: WidgetFilter[]): WidgetFilter {
  return { field: OR_FILTER_FIELD, op: OR_FILTER_OP, value: alternatives };
}

/** Condições "folha" de uma lista (as alternativas dos grupos inclusas). */
export function leafFilters(filters: WidgetFilter[]): WidgetFilter[] {
  return filters.flatMap((f) => (isOrFilter(f) ? orAlternatives(f) : [f]));
}

/**
 * Saneia uma lista vinda do jsonb/form: condições comuns passam por `parseLeaf`
 * (que devolve null p/ descartar); um grupo OU tem as alternativas saneadas pela
 * MESMA função — grupo que fica vazio some, com UMA alternativa vira condição
 * comum (mesma semântica, SQL mais simples).
 */
export function parseFiltersWithOr(
  raw: unknown,
  parseLeaf: (c: Record<string, unknown>) => WidgetFilter | null
): WidgetFilter[] {
  if (!Array.isArray(raw)) return [];
  const out: WidgetFilter[] = [];
  for (const c of raw) {
    if (!c || typeof c !== "object" || Array.isArray(c)) continue;
    const rec = c as Record<string, unknown>;
    if (rec.field === OR_FILTER_FIELD) {
      const alts: WidgetFilter[] = [];
      for (const a of Array.isArray(rec.value) ? rec.value : []) {
        if (!a || typeof a !== "object" || Array.isArray(a)) continue;
        if ((a as Record<string, unknown>).field === OR_FILTER_FIELD) continue;
        const leaf = parseLeaf(a as Record<string, unknown>);
        if (leaf) alts.push(leaf);
        if (alts.length >= MAX_OR_ALTERNATIVES) break;
      }
      if (alts.length === 1) out.push(alts[0]);
      else if (alts.length > 1) out.push(makeOrFilter(alts));
      continue;
    }
    const leaf = parseLeaf(rec);
    if (leaf) out.push(leaf);
  }
  return out;
}

/** Tira `sources`/`record_types` de uma condição (e das alternativas). */
export function stripFilterTargets(f: WidgetFilter): WidgetFilter {
  const { sources: _s, record_types: _rt, ...rest } = f;
  if (!isOrFilter(f)) return rest;
  return { ...rest, value: orAlternatives(f).map(stripFilterTargets) };
}
