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
import { deleteGoalTarget, upsertGoalTarget } from "@/lib/metas/upsert";
import { DEFAULT_TOLERANCE_PCT, type IndicatorRollup } from "@/lib/indicators/model";
import { validateIndicatorSave } from "@/lib/indicators/validate";
import { revalidatePath } from "next/cache";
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
  /**
   * Regra de totalização do indicador da chave (a coluna "Ano" e a meta de
   * vários meses no gráfico seguem a mesma). null = chave sem indicador ⇒ soma.
   */
  rollup: IndicatorRollup | null;
  /** Unidade do indicador (moeda formata em R$). */
  unit: string | null;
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
    rollup: null,
    unit: null,
  };
  const session = await getSessionInfo();
  if (!session) return { ...empty, message: "Sessão expirada." };
  const key = String(metric ?? "").trim();
  if (!METRIC_RE.test(key)) return { ...empty, message: "Métrica inválida." };
  if (!validYear(year)) return { ...empty, message: "Ano inválido." };

  const supabase = await createClient();
  const orgId = await getActiveOrgId();
  let indQuery = supabase
    .from("indicators")
    .select("rollup, unit")
    .eq("key", key)
    .limit(1);
  if (orgId) indQuery = indQuery.eq("organization_id", orgId);
  const [canEdit, goalsRes, opsRes, respsRes, indRes] = await Promise.all([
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
    indQuery.maybeSingle(),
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
    rollup: (indRes.data?.rollup as IndicatorRollup | undefined) ?? null,
    unit: (indRes.data?.unit as string | undefined) ?? null,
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

/**
 * Cria a métrica de meta a partir do construtor COMO INDICADOR (0149) — o
 * MESMO catálogo de Configurações → Metas, das colunas de meta da Tabela Livre
 * e dos nós de indicador da Tree: criada no gráfico, aparece em todos eles com
 * unidade, regra de totalização e sentido. Sem fórmula de realizado (o
 * realizado do gráfico é a própria consulta do widget; a fórmula pode ser
 * completada depois em Configurações → Metas). Chave já existente como
 * indicador é REAPROVEITADA (mesmo nome = mesma meta).
 */
export async function createGoalMetricQuick(input: {
  label: string;
  unit?: string;
  rollup?: string;
  direction?: string;
}): Promise<{ ok: boolean; message?: string; key?: string; label?: string; money?: boolean }> {
  if (!(await canEditGoals()))
    return { ok: false, message: "Apenas administradores criam metas." };
  const clean = String(input?.label ?? "").trim().slice(0, 60);
  if (!clean) return { ok: false, message: "Informe o nome da meta." };
  const key = goalMetricKeyFromLabel(clean);
  if (!key) return { ok: false, message: "Nome inválido para gerar a chave." };
  const supabase = await createClient();
  const orgId = await getActiveOrgId();
  if (!orgId) return { ok: false, message: "Organização ativa não encontrada." };

  const { data: existing } = await supabase
    .from("indicators")
    .select("key, label, unit")
    .eq("organization_id", orgId)
    .eq("key", key)
    .maybeSingle();
  if (existing)
    return {
      ok: true,
      key,
      label: existing.label as string,
      money: existing.unit === "moeda",
    };

  const { data: last } = await supabase
    .from("indicators")
    .select("sort_order")
    .eq("organization_id", orgId)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();
  const v = await validateIndicatorSave(supabase, orgId, {
    key,
    label: clean,
    unit: input.unit ?? "quantidade",
    rollup: input.rollup ?? "soma",
    direction: input.direction ?? "maior_melhor",
    tolerancePct: DEFAULT_TOLERANCE_PCT,
    realized: null,
    sortOrder: Number(last?.sort_order ?? 0) + 1,
  });
  if (!v.ok) return { ok: false, message: v.message };
  const session = await getSessionInfo();
  const { error } = await supabase.from("indicators").insert({
    ...v.row,
    organization_id: orgId,
    created_by: session?.user.id ?? null,
  });
  if (error) return { ok: false, message: error.message };
  revalidatePath("/configuracoes/metas");
  return { ok: true, key, label: clean, money: v.row.unit === "moeda" };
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
