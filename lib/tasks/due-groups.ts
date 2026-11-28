// Versão: 1.0 | Data: 28/11/2026
// Agrupamento da lista de Tarefas por PRAZO (auditoria de UX, T1): em vez de
// 500 linhas planas, cabeçalhos "Atrasadas · Hoje · Próximos 7 dias · Depois ·
// Sem prazo · Concluídas". Puro e determinístico (a data de hoje entra por
// parâmetro) para testar sem relógio. A lista já chega ordenada pelo servidor
// (abertas por vencimento, depois sem prazo, depois concluídas), então os
// grupos saem CONSECUTIVOS — o cabeçalho só marca a mudança de grupo.
import { addDaysIso } from "@/lib/date/days";
import { todayBrasiliaIso } from "@/lib/date/today";

export type DueGroup =
  | "atrasadas"
  | "hoje"
  | "proximos_7"
  | "depois"
  | "sem_prazo"
  | "concluidas";

export const DUE_GROUP_LABELS: Record<DueGroup, string> = {
  atrasadas: "Atrasadas",
  hoje: "Hoje",
  proximos_7: "Próximos 7 dias",
  depois: "Depois",
  sem_prazo: "Sem prazo",
  concluidas: "Concluídas",
};

export function dueGroupOf(
  task: { due_date: string | null; completed_at: string | null },
  todayIso: string = todayBrasiliaIso()
): DueGroup {
  if (task.completed_at) return "concluidas";
  if (!task.due_date) return "sem_prazo";
  const due = task.due_date.slice(0, 10);
  if (due < todayIso) return "atrasadas";
  if (due === todayIso) return "hoje";
  if (due <= addDaysIso(todayIso, 7)) return "proximos_7";
  return "depois";
}

/** Contagem por grupo (para "Atrasadas (12)"). */
export function countDueGroups(
  tasks: { due_date: string | null; completed_at: string | null }[],
  todayIso: string = todayBrasiliaIso()
): Record<DueGroup, number> {
  const out: Record<DueGroup, number> = {
    atrasadas: 0,
    hoje: 0,
    proximos_7: 0,
    depois: 0,
    sem_prazo: 0,
    concluidas: 0,
  };
  for (const t of tasks) out[dueGroupOf(t, todayIso)]++;
  return out;
}
