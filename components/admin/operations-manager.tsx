// Versão: 2.1 | Data: 31/07/2026
// Gerência de Operações (admin): criar (com pai), RENOMEAR inline, trocar pai,
// ativar/desativar, excluir e editar o FILTRO DE PERFIL (operations.filter,
// 0083 — condições field/op/value com fonte-alvo opcional, no modelo do editor
// de sub-fontes). O filtro de Operação dos dashboards aplica responsáveis
// vinculados + este perfil (lib/config/operation-scope.ts).
// v2.1 (31/07/2026): valor de filtro AMIGÁVEL — responsável/operação/etapa e
//   campos seleção ganham picker de rótulos (FilterValuePicker). O perfil
//   compara a coluna CRUA (operationFilterSet, fora do pipeline do engine),
//   então relações GRAVAM O ID (storeAs "value") e o picker exibe o rótulo;
//   `in` guarda array (valor com vírgula sobrevive).
// v2.0 (20/07/2026): rename inline + editor de perfil (antes: nome fixo).
"use client";

import { useState, useTransition } from "react";
import { useActionState } from "react";
import { Filter, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Combobox, type ComboboxOption } from "@/components/ui/combobox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ResizableSheetContent } from "@/components/ui/resizable-sheet-content";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { notifyOnError } from "@/lib/feedback/notify";
import type { SourceKey } from "@/lib/sources";
import type { WidgetFilter } from "@/lib/widgets/types";
import {
  FilterValuePicker,
  type FilterValueSource,
} from "@/components/filters/filter-value-picker";
import { listFilterOptionCandidates } from "@/app/(app)/dashboards/actions";
import { staticFilterOptions } from "@/lib/records/boolean-values";
import {
  createOperation,
  deleteOperation,
  updateOperation,
  updateOperationFilter,
  type OpState,
} from "@/app/(app)/configuracoes/operacoes/actions";

export interface OperationRow {
  id: string;
  name: string;
  active: boolean;
  parent_operation_id: string | null;
  filter: WidgetFilter[];
}

const initial: OpState = {};

// Operadores do editor de perfil. "não está em" é um pseudo-op de EDIÇÃO:
// serializa como um `neq_ci` POR VALOR (lista de exclusão; null segue
// contando) — ao reabrir, cada valor aparece como uma condição "diferente de".
const OP_OPTIONS: ComboboxOption[] = [
  { value: "eq", label: "igual a" },
  { value: "neq_ci", label: "diferente de (nulo conta)" },
  { value: "in", label: "está em (lista, vírgulas)" },
  { value: "not_in", label: "NÃO está em (lista, vírgulas)" },
  { value: "ilike", label: "contém" },
  { value: "gt", label: "maior que" },
  { value: "gte", label: "maior ou igual a" },
  { value: "lt", label: "menor que" },
  { value: "lte", label: "menor ou igual a" },
  { value: "is_null", label: "vazio" },
  { value: "not_null", label: "não vazio" },
];
const NO_VALUE_OPS = new Set(["is_null", "not_null"]);

interface Cond {
  field: string;
  op: string;
  // Array quando veio do picker de valor (`in`/`not_in`); string no texto livre.
  value: string | string[];
  source: string; // fonte-alvo opcional ("" = todas)
}

function toConds(filter: WidgetFilter[]): Cond[] {
  return filter.map((f) => ({
    field: f.field,
    op: f.op,
    value:
      f.value == null
        ? ""
        : Array.isArray(f.value)
          ? f.value.map((v) => String(v))
          : String(f.value),
    source: (f.sources?.[0] as string) ?? "",
  }));
}

// Serializa condições → WidgetFilter[]. `in`/`not_in` em ARRAY (picker) passam
// intactos (valor com vírgula sobrevive); string divide por vírgula (digitação
// manual). `not_in` expande num `neq_ci` por valor.
function toFilter(conds: Cond[]): WidgetFilter[] {
  const out: WidgetFilter[] = [];
  for (const c of conds) {
    if (!c.field || !c.op) continue;
    const sources = c.source
      ? ({ sources: [c.source] } as Pick<WidgetFilter, "sources">)
      : {};
    if (NO_VALUE_OPS.has(c.op)) {
      out.push({ field: c.field, op: c.op as WidgetFilter["op"], ...sources });
      continue;
    }
    const lista = (
      Array.isArray(c.value) ? c.value : c.value.split(",")
    )
      .map((v) => String(v).trim())
      .filter(Boolean);
    if (c.op === "not_in") {
      for (const v of lista) {
        out.push({ field: c.field, op: "neq_ci", value: v, ...sources });
      }
      continue;
    }
    if (c.op === "in") {
      if (lista.length > 0) {
        out.push({ field: c.field, op: "in", value: lista, ...sources });
      }
      continue;
    }
    out.push({
      field: c.field,
      op: c.op as WidgetFilter["op"],
      value: Array.isArray(c.value) ? (c.value[0] ?? "") : c.value,
      ...sources,
    });
  }
  return out;
}

// Cache de MÓDULO das listas do picker de valor (responsável/operação por id;
// etapa por base-alvo) — compartilhado entre aberturas do editor.
const profileValueOptionCache = new Map<
  string,
  Promise<{ value: string; label: string }[]>
>();

// Picker de VALOR (31/07/2026): o perfil compara a COLUNA CRUA (fora do
// pipeline de filtros do engine) — relações GRAVAM O ID e o picker exibe o
// rótulo; etapa/seleção gravam o próprio rótulo. Etapa usa a base-alvo da
// condição como escopo (sem base-alvo = lista global).
function profileFilterValueSource(
  field: string,
  source: string,
  selectOptionsByField?: Record<string, string[]>
): FilterValueSource | null {
  if (field === "responsible_id" || field === "operation_id" || field === "stage") {
    const kind =
      field === "responsible_id"
        ? ("responsible" as const)
        : field === "operation_id"
          ? ("operation" as const)
          : ("stage" as const);
    const cacheKey = kind === "stage" ? `stage:${source || "*"}` : kind;
    return {
      kind,
      storeAs: "value",
      load: () => {
        const cached = profileValueOptionCache.get(cacheKey);
        if (cached) return cached;
        const p = listFilterOptionCandidates(
          kind,
          kind === "stage" && source ? [source as SourceKey] : undefined
        );
        profileValueOptionCache.set(cacheKey, p);
        return p;
      },
    };
  }
  const opts = selectOptionsByField?.[field];
  if (!opts || opts.length === 0) return null;
  return {
    kind: "static",
    storeAs: "value",
    load: () => Promise.resolve(staticFilterOptions(opts)),
  };
}

function ProfileEditor({
  operation,
  fieldOptions,
  sourceOptions,
  selectOptionsByField,
  onDone,
}: {
  operation: OperationRow;
  fieldOptions: ComboboxOption[];
  sourceOptions: ComboboxOption[];
  // Options dos campos seleção (picker de valor do filtro).
  selectOptionsByField?: Record<string, string[]>;
  onDone: () => void;
}) {
  const [conds, setConds] = useState<Cond[]>(
    operation.filter.length > 0
      ? toConds(operation.filter)
      : [{ field: "", op: "eq", value: "", source: "" }]
  );
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(
    null
  );
  const [pending, startTransition] = useTransition();

  const patch = (i: number, p: Partial<Cond>) =>
    setConds((cs) => cs.map((c, j) => (j === i ? { ...c, ...p } : c)));

  return (
    <div className="flex flex-col gap-4">
      <p className="text-muted-foreground text-xs">
        As condições valem em conjunto (E). Use a base-alvo quando o campo só
        existe numa base — sem isso, a condição zeraria as demais bases dos
        widgets. Os responsáveis vinculados à operação continuam valendo junto
        do perfil.
      </p>
      {conds.map((c, i) => (
        <div key={i} className="flex flex-wrap items-end gap-2 rounded-md border p-3">
          <div className="flex min-w-44 flex-col gap-1">
            <Label className="text-xs">Campo</Label>
            <Combobox
              options={fieldOptions}
              value={c.field}
              onValueChange={(v) => patch(i, { field: v })}
              placeholder="Campo"
              aria-label="Campo"
            />
          </div>
          <div className="flex min-w-40 flex-col gap-1">
            <Label className="text-xs">Condição</Label>
            <Combobox
              options={OP_OPTIONS}
              value={c.op}
              onValueChange={(v) => patch(i, { op: v })}
              searchable={false}
              aria-label="Condição"
            />
          </div>
          {!NO_VALUE_OPS.has(c.op) ? (
            <div className="flex min-w-44 flex-1 flex-col gap-1">
              <Label className="text-xs">Valor</Label>
              {(() => {
                const vs = profileFilterValueSource(
                  c.field,
                  c.source,
                  selectOptionsByField
                );
                return vs &&
                  ["eq", "neq_ci", "in", "not_in"].includes(c.op) ? (
                  <FilterValuePicker
                    source={vs}
                    multi={c.op === "in" || c.op === "not_in"}
                    value={c.value}
                    onChange={(value) => patch(i, { value })}
                    ariaLabel="Valor"
                  />
                ) : (
                  <Input
                    value={
                      Array.isArray(c.value) ? c.value.join(", ") : c.value
                    }
                    onChange={(e) => patch(i, { value: e.target.value })}
                    placeholder={
                      c.op === "in" || c.op === "not_in"
                        ? "valor1, valor2, ..."
                        : "valor"
                    }
                  />
                );
              })()}
            </div>
          ) : null}
          <div className="flex min-w-40 flex-col gap-1">
            <Label className="text-xs">Base-alvo (opcional)</Label>
            <Combobox
              options={[{ value: "", label: "— todas —" }, ...sourceOptions]}
              value={c.source}
              onValueChange={(v) => patch(i, { source: v })}
              placeholder="— todas —"
              aria-label="Base-alvo"
            />
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Remover condição"
            onClick={() => setConds((cs) => cs.filter((_, j) => j !== i))}
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      ))}
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            setConds((cs) => [...cs, { field: "", op: "eq", value: "", source: "" }])
          }
        >
          <Plus className="size-4" /> Condição
        </Button>
        <Button
          type="button"
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              const res = await updateOperationFilter(
                operation.id,
                toFilter(conds)
              );
              setMessage(
                res.message ? { ok: Boolean(res.ok), text: res.message } : null
              );
              if (res.ok) onDone();
            })
          }
        >
          Salvar perfil
        </Button>
        {message && !message.ok ? (
          <span className="text-destructive text-sm">{message.text}</span>
        ) : null}
      </div>
    </div>
  );
}

export function OperationsManager({
  operations,
  fieldOptions,
  sourceOptions,
  selectOptionsByField,
}: {
  operations: OperationRow[];
  fieldOptions: ComboboxOption[];
  sourceOptions: ComboboxOption[];
  selectOptionsByField?: Record<string, string[]>;
}) {
  const [state, formAction, pending] = useActionState(createOperation, initial);
  const [parentId, setParentId] = useState("");
  const [editing, setEditing] = useState<OperationRow | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<OperationRow | null>(null);
  const [, startTransition] = useTransition();

  return (
    <div className="flex flex-col gap-4">
      <form
        action={formAction}
        className="flex flex-wrap items-end gap-3 rounded-lg border p-4"
      >
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="name">Nova operação</Label>
          <Input id="name" name="name" placeholder="Ex.: High Touch" required />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="parent">Operação-pai (opcional)</Label>
          <Combobox
            id="parent"
            name="parent_operation_id"
            options={[
              { value: "", label: "— nenhuma (top-level) —" },
              ...operations.map((o) => ({ value: o.id, label: o.name })),
            ]}
            value={parentId}
            onValueChange={setParentId}
            placeholder="— nenhuma (top-level) —"
            className="min-w-56"
            aria-label="Operação-pai"
          />
        </div>
        <Button type="submit" disabled={pending}>
          <Plus className="size-4" /> Criar
        </Button>
        {state.message ? (
          <span
            className={state.ok ? "text-muted-foreground text-sm" : "text-destructive text-sm"}
          >
            {state.message}
          </span>
        ) : null}
      </form>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Operação</TableHead>
              <TableHead>Pai</TableHead>
              <TableHead>Perfil</TableHead>
              <TableHead>Ativa</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {operations.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-muted-foreground text-center">
                  Nenhuma operação.
                </TableCell>
              </TableRow>
            ) : (
              operations.map((o) => (
                <TableRow key={o.id}>
                  <TableCell className="font-medium">
                    <Input
                      defaultValue={o.name}
                      aria-label={`Nome de ${o.name}`}
                      className="h-8 max-w-56"
                      onBlur={(e) => {
                        const next = e.target.value.trim();
                        if (next && next !== o.name)
                          startTransition(async () => {
                            await notifyOnError(
                              updateOperation(o.id, { name: next }),
                              "Não foi possível renomear a operação"
                            );
                          });
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Combobox
                      options={[
                        { value: "", label: "— nenhuma —" },
                        ...operations
                          .filter((p) => p.id !== o.id)
                          .map((p) => ({ value: p.id, label: p.name })),
                      ]}
                      value={o.parent_operation_id ?? ""}
                      onValueChange={(v) =>
                        startTransition(async () => {
                          await notifyOnError(
                            updateOperation(o.id, {
                              parent_operation_id: v || null,
                            }),
                            "Não foi possível trocar o pai da operação"
                          );
                        })
                      }
                      placeholder="— nenhuma —"
                      className="min-w-48"
                      aria-label="Operação-pai"
                    />
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setEditing(o)}
                    >
                      <Filter className="size-4" />
                      {o.filter.length > 0
                        ? `${o.filter.length} condição(ões)`
                        : "Definir"}
                    </Button>
                  </TableCell>
                  <TableCell>
                    <input
                      type="checkbox"
                      defaultChecked={o.active}
                      className="size-4 accent-primary"
                      onChange={(e) =>
                        startTransition(async () => {
                          await notifyOnError(
                            updateOperation(o.id, { active: e.target.checked }),
                            "Não foi possível alterar a operação"
                          );
                        })
                      }
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Excluir"
                      onClick={() => setConfirmDelete(o)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Sheet open={editing != null} onOpenChange={(v) => !v && setEditing(null)}>
        <ResizableSheetContent
          storageKey="panel-w:operation-profile"
          defaultWidth={672}
          className="overflow-y-auto"
        >
          <SheetHeader>
            <SheetTitle>Perfil de dados — {editing?.name}</SheetTitle>
            <SheetDescription>
              Filtros que definem o recorte de dados desta operação, aplicados
              junto com os responsáveis vinculados quando o dashboard filtra
              por ela.
            </SheetDescription>
          </SheetHeader>
          <div className="p-4">
            {editing ? (
              <ProfileEditor
                key={editing.id}
                operation={editing}
                fieldOptions={fieldOptions}
                sourceOptions={sourceOptions}
                selectOptionsByField={selectOptionsByField}
                onDone={() => setEditing(null)}
              />
            ) : null}
          </div>
        </ResizableSheetContent>
      </Sheet>

      <ConfirmDialog
        open={!!confirmDelete}
        onOpenChange={(o) => !o && setConfirmDelete(null)}
        title="Excluir operação?"
        description={
          <>
            A operação <strong>{confirmDelete?.name}</strong> será removida —
            dashboards, metas e responsáveis que a referenciam deixarão de
            filtrar por ela. Esta ação não pode ser desfeita.
          </>
        }
        onConfirm={() => {
          const target = confirmDelete;
          setConfirmDelete(null);
          if (!target) return;
          startTransition(async () => {
            await notifyOnError(
              deleteOperation(target.id),
              "Não foi possível excluir a operação"
            );
          });
        }}
      />
    </div>
  );
}
