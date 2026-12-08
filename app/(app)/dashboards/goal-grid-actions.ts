// Versão: 1.0 | Data: 08/12/2026
// Server Actions da GRADE DE METAS aberta pelo construtor de widget
// ("Comparar com meta" → "Cadastrar valores"): metas MÊS A MÊS de uma métrica
// de meta, em três níveis — total (global), por operação e por responsável.
//
// Os valores são linhas de `goals` (as MESMAS de Configurações → Metas e da
// Remuneração): escrita SÓ por `upsertGoalTarget`/`deleteGoalTarget`
// (lib/metas/upsert.ts — a dança find-then-update única). Célula vazia EXCLUI
// a meta (nunca target = 0 — ausência ≠ zero). Gate de escrita = admin + área
// "metas" não bloqueada (a RLS `goals_write` já exige admin; aqui a mensagem
// sai amigável). Leitura é org-wide (RLS `goals_select`). Responsáveis são só
// os PRINCIPAIS ativos (apelidos não têm meta própria — a meta mora no id
// canônico, que é o que a dimensão do gráfico entrega após o merge).
"use server";

import { isSettingsAreaDenied } from "@/lib/auth/access";
import { getActiveOrgId } from "@/lib/auth/org";
import { getSessionInfo } from "@/lib/auth/session";
import { goalMetricKeyFromLabel } from "@/lib/metas/metrics";
import {
  deleteGoalTarget,
  registerGoalMetrics,
  upsertGoalTarget,
} from "@/lib/metas/upsert";
import { createClient } from "@/lib/supabase/server";

export type GoalGridScope = "global" | "operation" | "responsible";

export interface GoalGridCell {
  scope: GoalGridScope;
  /** id da operação/responsável; null no total (global). */
  entityId: string | null;
  month: number; // 1..12
  target: number;
}

export interface GoalGridData {
  ok: boolean;
  message?: string;
  canEdit: boolean;
  operations: { id: string; label: string }[];
  responsibles: { id: string; label: string }[];
  cells: GoalGridCell[];
}

const METRIC_RE = /^[a-z0-9_]{1,40}$/;
const MAX_CHANGES = 2000;

async function canEditGoals(): Promise<boolean> {
  const s = await getSessionInfo();
  if (!s || !s.roles.includes("admin")) return false;
  return !(await isSettingsAreaDenied("metas"));
}

function validYear(year: number): boolean {
  return Number.isInteger(year) && year >= 2000 && year <= 2100;
}

export async function loadGoalGrid(
  metric: string,
  year: number
): Promise<GoalGridData> {
  const empty: GoalGridData = {
    ok: false,
    canEdit: false,
    operations: [],
    responsibles: [],
    cells: [],
  };
  const session = await getSessionInfo();
  if (!session) return { ...empty, message: "Sessão expirada." };
  const key = String(metric ?? "").trim();
  if (!METRIC_RE.test(key)) return { ...empty, message: "Métrica inválida." };
  if (!validYear(year)) return { ...empty, message: "Ano inválido." };

  const supabase = await createClient();
  const [canEdit, goalsRes, opsRes, respsRes] = await Promise.all([
    canEditGoals(),
    supabase
      .from("goals")
      .select("period_month, scope, operation_id, responsible_id, target")
      .eq("period_year", year)
      .eq("metric", key)
      .not("period_month", "is", null),
    supabase
      .from("operations")
      .select("id, name")
      .eq("active", true)
      .order("name"),
    supabase
      .from("responsibles")
      .select("id, display_name")
      .eq("active", true)
      .is("canonical_id", null)
      .order("display_name"),
  ]);
  if (goalsRes.error) return { ...empty, message: goalsRes.error.message };

  const cells: GoalGridCell[] = [];
  for (const g of goalsRes.data ?? []) {
    const month = Number(g.period_month);
    const target = Number(g.target);
    if (!Number.isFinite(target) || month < 1 || month > 12) continue;
    const scope = g.scope as GoalGridScope;
    if (scope === "global") cells.push({ scope, entityId: null, month, target });
    else if (scope === "operation" && g.operation_id)
      cells.push({ scope, entityId: g.operation_id as string, month, target });
    else if (scope === "responsible" && g.responsible_id)
      cells.push({ scope, entityId: g.responsible_id as string, month, target });
  }
  return {
    ok: true,
    canEdit,
    operations: (opsRes.data ?? []).map((o) => ({
      id: o.id as string,
      label: o.name as string,
    })),
    responsibles: (respsRes.data ?? []).map((r) => ({
      id: r.id as string,
      label: r.display_name as string,
    })),
    cells,
  };
}

export interface GoalGridChange {
  scope: GoalGridScope;
  entityId: string | null;
  month: number;
  /** null = célula limpa ⇒ exclui a meta. */
  target: number | null;
}

export async function saveGoalGrid(
  metric: string,
  year: number,
  changes: GoalGridChange[]
): Promise<{ ok: boolean; message?: string; saved: number; failed: number }> {
  if (!(await canEditGoals()))
    return {
      ok: false,
      message: "Apenas administradores podem cadastrar metas.",
      saved: 0,
      failed: 0,
    };
  const key = String(metric ?? "").trim();
  if (!METRIC_RE.test(key))
    return { ok: false, message: "Métrica inválida.", saved: 0, failed: 0 };
  if (!validYear(year))
    return { ok: false, message: "Ano inválido.", saved: 0, failed: 0 };
  if (!Array.isArray(changes) || changes.length === 0)
    return { ok: true, saved: 0, failed: 0 };
  if (changes.length > MAX_CHANGES)
    return {
      ok: false,
      message: `Máximo de ${MAX_CHANGES} células por gravação.`,
      saved: 0,
      failed: 0,
    };

  const supabase = await createClient();
  const orgId = await getActiveOrgId();
  let saved = 0;
  let failed = 0;
  let firstError: string | null = null;
  const valid = changes.filter(
    (c) =>
      (c.scope === "global" || c.scope === "operation" || c.scope === "responsible") &&
      Number.isInteger(c.month) &&
      c.month >= 1 &&
      c.month <= 12 &&
      (c.scope === "global" || (typeof c.entityId === "string" && c.entityId)) &&
      (c.target === null || Number.isFinite(c.target))
  );
  failed += changes.length - valid.length;

  // Lotes pequenos em paralelo: cada célula é um find + write.
  const CHUNK = 8;
  for (let i = 0; i < valid.length; i += CHUNK) {
    const results = await Promise.all(
      valid.slice(i, i + CHUNK).map((c) => {
        const goalKey = {
          year,
          month: c.month,
          scope: c.scope,
          operationId: c.scope === "operation" ? c.entityId : null,
          responsibleId: c.scope === "responsible" ? c.entityId : null,
          metric: key,
        };
        return c.target === null
          ? deleteGoalTarget(supabase, goalKey)
          : upsertGoalTarget(supabase, orgId, goalKey, c.target);
      })
    );
    for (const err of results) {
      if (err) {
        failed += 1;
        firstError ??= err;
      } else saved += 1;
    }
  }
  return {
    ok: failed === 0,
    ...(firstError ? { message: firstError } : {}),
    saved,
    failed,
  };
}

/** Cria uma métrica de meta a partir do construtor; devolve a chave gerada. */
export async function createGoalMetricQuick(
  label: string,
  money?: boolean
): Promise<{ ok: boolean; message?: string; key?: string; label?: string }> {
  if (!(await canEditGoals()))
    return { ok: false, message: "Apenas administradores criam métricas de meta." };
  const clean = String(label ?? "").trim().slice(0, 60);
  if (!clean) return { ok: false, message: "Informe o nome da métrica." };
  const key = goalMetricKeyFromLabel(clean);
  if (!key) return { ok: false, message: "Nome inválido para gerar a chave." };
  const supabase = await createClient();
  const orgId = await getActiveOrgId();
  const { error } = await registerGoalMetrics(supabase, orgId, [
    { key, label: clean, ...(money === true ? { money: true } : {}) },
  ]);
  if (error) return { ok: false, message: error };
  // Chave já existente é reaproveitada (mesmo nome = mesma métrica).
  return { ok: true, key, label: clean };
}

/** Operações/responsáveis (principais) ativos — seletor de escopo fixo. */
export async function loadGoalScopeOptions(): Promise<{
  operations: { id: string; label: string }[];
  responsibles: { id: string; label: string }[];
}> {
  const session = await getSessionInfo();
  if (!session) return { operations: [], responsibles: [] };
  const supabase = await createClient();
  const [opsRes, respsRes] = await Promise.all([
    supabase.from("operations").select("id, name").eq("active", true).order("name"),
    supabase
      .from("responsibles")
      .select("id, display_name")
      .eq("active", true)
      .is("canonical_id", null)
      .order("display_name"),
  ]);
  return {
    operations: (opsRes.data ?? []).map((o) => ({
      id: o.id as string,
      label: o.name as string,
    })),
    responsibles: (respsRes.data ?? []).map((r) => ({
      id: r.id as string,
      label: r.display_name as string,
    })),
  };
}
