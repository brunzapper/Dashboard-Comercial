// Versão: 1.1 | Data: 22/12/2026
// v1.1 (22/12/2026): monthKeyLabel — "AAAA-MM" → "Dezembro/2026" (a tela de
// registros da Remuneração fala de meses guardados como chave).
// Versão: 1.0 | Data: 31/07/2026
// Rótulos de mês em pt-BR + aritmética pura de mês, compartilhados pelas
// telas com navegação/seleção mensal (Remuneração admin/vendedor; a lista era
// duplicada em remuneracao-manager e goals-manager). Client-safe (sem I/O).

export const MONTH_LABELS = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

/** "2026-12" → "Dezembro/2026"; chave fora do formato volta como veio. */
export function monthKeyLabel(key: string): string {
  const m = /^(\d{4})-(\d{2})$/.exec(key);
  const label = m ? MONTH_LABELS[Number(m[2]) - 1] : undefined;
  return m && label ? `${label}/${m[1]}` : key;
}

/** Soma `delta` meses (mês 1-12) com rollover de ano — sem Date/fuso. */
export function addMonths(
  year: number,
  month: number,
  delta: number
): { year: number; month: number } {
  const total = year * 12 + (month - 1) + delta;
  return { year: Math.floor(total / 12), month: (((total % 12) + 12) % 12) + 1 };
}
