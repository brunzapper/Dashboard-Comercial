// Versão: 1.1 | Data: 10/09/2026
// v1.1 (10/09/2026): SELEÇÃO MÚLTIPLA na visão lista — concluir e
//   excluir várias de uma vez. O universo é a lista FILTRADA (`filtered`),
//   nunca a consulta inteira. A visão kanban já tinha seleção própria.
// Shell client da página Tarefas: filtros (status/responsável), visão lista ou
// quadro por fase (fases default + as presentes nas tarefas), criação. A RLS
// já escopa o vendedor às próprias tarefas — os filtros são só de exibição.
"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { List, SquareKanban } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Combobox, type ComboboxOption } from "@/components/ui/combobox";
import { cn } from "@/lib/utils";
import type { OptionItem } from "@/lib/records/types";
import type { TaskRow } from "@/lib/tasks/types";
import { classifyDue } from "@/lib/tasks/alerts";
import { taskBoardData } from "@/lib/tasks/kanban";
import { moveTaskPhase } from "@/lib/tasks/actions";
import { useDataChanged } from "@/lib/tasks/events";
import {
  DEFAULT_TASK_PHASES,
  type KanbanSettings,
} from "@/lib/kanban/types";
import type { KanbanColumnCards } from "@/lib/kanban/data";
import {
  KanbanBoard,
  type KanbanDragPayload,
} from "@/components/kanban/kanban-board";
import { useBulkSelection } from "@/lib/feedback/use-bulk-selection";
import { TaskList } from "./task-list";
import { TasksBulkBar } from "./tasks-bulk-bar";
import { TaskSheet, type TaskFormContext } from "./task-sheet";

const STATUS_OPTIONS: ComboboxOption[] = [
  { value: "abertas", label: "Abertas" },
  { value: "atrasadas", label: "Atrasadas" },
  { value: "concluidas", label: "Concluídas" },
  { value: "todas", label: "Todas" },
];

type View = "lista" | "kanban";

// v1.3 (28/11/2026): a lista renderizava as 500 tarefas de uma vez (≈2.000
// elementos interativos). Agora mostra PAGE_SIZE por vez ("Mostrar mais") e
// avisa quando o servidor cortou em 500 (totalCount > tasks.length).
const PAGE_SIZE = 100;

export function TarefasClient({
  tasks,
  totalCount,
  responsibles,
  canFilterResponsible,
  taskCtx,
}: {
  tasks: TaskRow[];
  /** Total real no banco (a consulta carrega no máximo 500). */
  totalCount: number;
  responsibles: OptionItem[];
  canFilterResponsible: boolean;
  taskCtx: TaskFormContext;
}) {
  const router = useRouter();
  const [view, setView] = useState<View>("lista");
  const [status, setStatus] = useState("abertas");
  const [responsavel, setResponsavel] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);

  // Event bus: mutação vinda do sino/widgets enquanto esta página está aberta
  // → re-renderiza o RSC (as próprias mutações da página já revalidam /tarefas).
  useDataChanged((d) => {
    if (d.kind !== "record") router.refresh();
  });

  const responsibleLabels = useMemo(
    () => Object.fromEntries(responsibles.map((r) => [r.id, r.label])),
    [responsibles]
  );

  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      if (responsavel && t.responsible_id !== responsavel) return false;
      const done = Boolean(t.completed_at);
      if (status === "abertas") return !done;
      if (status === "concluidas") return done;
      if (status === "atrasadas") return classifyDue(t) === "atrasada";
      return true;
    });
  }, [tasks, status, responsavel]);

  // Seleção múltipla da visão LISTA. O universo é `filtered`: marcar "todas"
  // com um filtro ativo não pode alcançar o que o filtro escondeu.
  // O universo é o que está EM TELA (fatia visível), nunca o que ficou atrás
  // de "Mostrar mais".
  const shown = useMemo(() => filtered.slice(0, limit), [filtered, limit]);
  const filteredIds = useMemo(() => shown.map((t) => t.id), [shown]);
  const bulk = useBulkSelection(filteredIds);
  const selectedTasks = useMemo(
    () => shown.filter((t) => bulk.selected.has(t.id)),
    [shown, bulk.selected]
  );

  // Quadro por fase: fases default + extras presentes (boards personalizados).
  const boardSettings = useMemo<KanbanSettings>(() => {
    const known = new Set(DEFAULT_TASK_PHASES.map((p) => p.key));
    const extras = [...new Set(filtered.map((t) => t.phase))].filter(
      (p) => !known.has(p)
    );
    return {
      mode: "tarefas",
      columns: [
        ...DEFAULT_TASK_PHASES,
        ...extras.map((key) => ({ key, label: key })),
      ],
    };
  }, [filtered]);

  const boardData = useMemo(
    () => taskBoardData(shown, boardSettings, responsibleLabels),
    [shown, boardSettings, responsibleLabels]
  );

  const moreNotice = (
    <>
      {shown.length < filtered.length ? (
            <div className="flex items-center justify-between gap-3 rounded-md border px-3 py-2 text-sm">
              <span className="text-muted-foreground">
                Mostrando {shown.length} de {filtered.length} tarefas.
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLimit((l) => l + PAGE_SIZE)}
              >
                Mostrar mais {Math.min(PAGE_SIZE, filtered.length - shown.length)}
              </Button>
            </div>
          ) : null}
          {totalCount > tasks.length ? (
            <p className="text-muted-foreground text-xs" role="note">
              Há {totalCount} tarefas no total; esta tela carrega as primeiras{" "}
              {tasks.length} (abertas primeiro, por vencimento). Use o filtro de
              responsável ou conclua/arquive as antigas para ver as demais.
            </p>
          ) : null}
    </>
  );

  async function onMoveTask(
    payload: KanbanDragPayload,
    targetKey: string,
    targetCol: KanbanColumnCards
  ) {
    return moveTaskPhase(
      payload.cardId,
      targetKey,
      Boolean(targetCol.completesTask)
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex rounded-md border p-0.5">
          <Button
            variant="ghost"
            size="sm"
            className={cn("h-7 gap-1 px-2", view === "lista" && "bg-muted")}
            onClick={() => setView("lista")}
            aria-pressed={view === "lista"}
          >
            <List className="size-4" />
            Lista
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={cn("h-7 gap-1 px-2", view === "kanban" && "bg-muted")}
            onClick={() => setView("kanban")}
            aria-pressed={view === "kanban"}
          >
            <SquareKanban className="size-4" />
            Por fase
          </Button>
        </div>

        <Combobox
          options={STATUS_OPTIONS}
          value={status}
          onValueChange={(v) => {
            setStatus(v);
            setLimit(PAGE_SIZE);
          }}
          searchable={false}
          className="w-36"
          aria-label="Status"
        />
        {canFilterResponsible ? (
          <Combobox
            options={[
              { value: "", label: "Todos os responsáveis" },
              ...responsibles.map((r) => ({ value: r.id, label: r.label })),
            ]}
            value={responsavel}
            onValueChange={(v) => {
              setResponsavel(v);
              setLimit(PAGE_SIZE);
            }}
            className="w-52"
            aria-label="Responsável"
          />
        ) : null}

        <div className="ml-auto">
          <TaskSheet ctx={taskCtx} />
        </div>
      </div>

      {view === "lista" ? (
        <>
          <TaskList
            tasks={shown}
            groupByDue
            ctx={taskCtx}
            responsibleLabels={responsibleLabels}
            emptyMessage="Nenhuma tarefa neste filtro."
            selection={{ selected: bulk.selected, onToggle: bulk.toggle }}
            allState={bulk.allState}
            onToggleAll={bulk.toggleAll}
          />
          {moreNotice}
          <TasksBulkBar
            tasks={selectedTasks}
            onClear={bulk.clear}
            onDone={() => {
              bulk.clear();
              router.refresh();
            }}
          />
        </>
      ) : (
        <>
        {moreNotice}
        <KanbanBoard
          data={boardData}
          settings={boardSettings}
          canMove
          recordCtx={{
            fields: [],
            responsibles,
            operations: [],
            userRoles: [],
            canEditValues: false,
            canManageFields: false,
          }}
          taskCtx={taskCtx}
          onMove={onMoveTask}
          columnExtra={(col) => (
            <TaskSheet
              ctx={taskCtx}
              defaults={{ phase: col.key }}
              triggerLabel={`Nova tarefa em ${col.label}`}
              iconTrigger
            />
          )}
        />
        </>
      )}
    </div>
  );
}
