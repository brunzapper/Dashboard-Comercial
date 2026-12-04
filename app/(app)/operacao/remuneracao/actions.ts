// Versão: 2.2 | Data: 28/11/2026
// v2.2 (28/11/2026): saveExcludedRecords volta a gravar POR INDICADOR
// (inputs.excluded[factorId]). A chave legada EXCLUDED_ALL_KEY é desfeita no
// primeiro save: vira a lista de cada indicador e some.
// Versão: 2.1 | Data: 28/11/2026
// v2.1 (28/11/2026): saveExcludedRecords grava a lista do LANÇAMENTO inteiro
// sob EXCLUDED_ALL_KEY (o desmarcado sai de todos os indicadores do membro no
// mês); `recordIds` é a lista COMPLETA, e as chaves por fator legadas somem.
// Versão: 2.0 | Data: 27/11/2026
// v2.0 (27/11/2026): duplicatePlan — cópia DESLIGADA (dois planos ativos com
// os mesmos membros pagariam em dobro) com métricas de meta novas, gravada
// pelo próprio savePlan (mesma régua, mesmo registro de métricas).
// Versão: 1.9 | Data: 27/11/2026
// v1.9 (27/11/2026): saveExcludedRecords — grava os registros DESMARCADOS de
// um membro × fator no lançamento (inputs.excluded) e recalcula SÓ aquele
// membro (recomputePlanMonth com memberIds). Mesmo gate de admin das demais.
// Versão: 1.8 | Data: 08/09/2026
// v1.8 (08/09/2026): a validação do savePlan (≈238 linhas: rótulos únicos,
// bounds de peso/faixa, fontes, campo de membro, condições do recorte,
// fórmulas, moedas, chave de meta automática) saiu para o módulo ÚNICO
// lib/comp/plan-validate.ts. Comportamento inalterado — o savePlan o chama
// antes de escrever e segue sendo a muralha. Motivo: a prévia do assistente
// de IA de remuneração precisa da MESMA régua, e repeti-la aqui dentro seria
// a régua paralela que a invariante 25 proíbe.
// — revalidatePath atualizado; gates/chave de área "remuneracao" intocados.)
// Versão: 1.6 | Data: 02/08/2026 (v1.6: savePlan valida campo de membro ×
// fontes EFETIVAS do fator via memberFieldSourceError (lib/comp/member-field
// — helper puro sobre o coletor de fontes de fields.ts): campo de outra
// fonte era aceito e computava 0 em silêncio.)
// Versão: 1.5 | Data: 01/08/2026
// v1.5: condições do recorte do fator (factor.filters) validadas no savePlan —
// campo do catálogo (mesma régua do memberField; operation_id proibido: coluna
// derivada fora da tradução viva de operação) e valor obrigatório nos ops com
// valor. O shape/op já chega garantido pelo parse fail-closed do model.
// v1.4: apuração sobre o mês anterior — saveTarget grava a meta no mês
// APURADO (apuracaoRef; a célula do lançamento M edita a goal de M-1 em plano
// "mes_anterior"), mas rederive/deriveTotal/publish seguem falando o mês do
// LANÇAMENTO: o deslocamento é interno aos loaders do engine (contrato
// anti-dupla-conversão). Espelho intocado (mês de pagamento).
// v1.3: comissão multi-bloco (bounds por kind), memberField validado contra o
// catálogo de campos (buildAvailableFields — nunca lista paralela),
// defaultTarget/targetCurrency por fator (moeda precisa estar habilitada) e
// alvos em moeda estrangeira nos deriveTotal/publishMonth via
// loadTargetRatesForConfig (fast path sem consulta p/ plano só-BRL).
// config.presetKey passa intacto pelo parse (identidade de plano de preset).
// v1.2: membros por operação — savePlan valida a existência dos ids de
// config.memberOperationIds (RLS recorta a org); a resolução de membros
// segue nos callers (engine/page), nunca aqui.
// Server Actions da tela de Remuneração (0112). Escrita SEMPRE admin (guard +
// RLS); leitura do vendedor é da page (RLS entrega só o próprio grupo).
// v1.1: comissão por faixas — bounds das faixas no savePlan, override
// overrides.commission no patch de célula e responsible_id como memberId nos
// computeEntry (tabela do membro vence a do plano).
// - savePlan valida cada fator pelo MESMO caminho do servidor de fórmulas
//   (buildAggOperandCatalog + validateFormulaForContext kind "aggregate" +
//   validateFkCondNames) e a fórmula LIVRE de total com kind "record" sobre o
//   catálogo comp:* (compOperandCatalog — módulo único, nunca lista paralela);
//   metricKey vazio ganha chave automática registrada no registry goal_metrics.
// - saveTarget grava o alvo como LINHA de goals (scope responsible, id
//   CANÔNICO) via lib/metas/upsert.ts — célula limpa EXCLUI a meta (nunca
//   target=0) — e re-deriva o total efetivo da entry.
// - saveEntryInputs edita overrides/bônus/base (efetivo = manual ?? calculado;
//   limpar = deletar a chave) e re-deriva o total SEM re-consultar.
// - recomputeMonth delega ao engine (runCalculatedWidget por membro×fator).
// - publishMonth materializa o espelho SÓ por createRecord/updateRecord
//   (invariante 25), dedup por mirror_record_id.
"use server";

import { revalidatePath } from "next/cache";

import { getSessionInfo } from "@/lib/auth/session";
import { isSettingsAreaDenied } from "@/lib/auth/access";
import { getActiveOrgId } from "@/lib/auth/org";
import { createClient } from "@/lib/supabase/server";
import {
  canonicalOf,
  loadResponsibleCanon,
} from "@/lib/config/responsible-canon";
import {
  createRecord,
  updateRecord,
} from "@/lib/records/actions";
import {
  deleteGoalTarget,
  registerGoalMetrics,
  upsertGoalTarget,
} from "@/lib/metas/upsert";
import { withRpcTtlCache } from "@/lib/widgets/rpc-cache";
import { withRpcMemo } from "@/lib/widgets/rpc-memo";
import {
  loadTargetRatesForConfig,
  loadTargetsByMember,
  recomputePlanMonth,
  type CompEntryRow,
  type CompPlanRow,
  type RecomputeResult,
} from "@/lib/comp/engine";
import {
  apuracaoRef,
  computeEntry,
  lastDayOfMonth,
  EXCLUDED_ALL_KEY,
  excludedRecordIds,
  MAX_EXCLUDED_PER_FACTOR,
  parseCompEntryInputs,
  parseCompPlanConfig,
  planCoversMonth,
  vigenciaLabel,
  type CompComputedRaw,
  type CompEntryInputs,
  type CompPlanConfig,
} from "@/lib/comp/model";
import {
  duplicatePlanConfig,
  duplicatePlanName,
  validateCompPlanSave,
} from "@/lib/comp/plan-validate";
import { ensureMirrorSource, mirrorFormValues } from "@/lib/comp/mirror";

export interface CompActionState {
  ok?: boolean;
  message?: string;
  planId?: string;
}

// Sanidade dos valores digitados (overrides/bônus/base/alvo).
const MAX_ABS_VALUE = 1e12;

async function ensureAdmin(): Promise<string | null> {
  const s = await getSessionInfo();
  if (!s) return "Sessão expirada.";
  if (!s.roles.includes("admin")) return "Apenas administradores.";
  if (await isSettingsAreaDenied("remuneracao"))
    return "Acesso a esta área foi bloqueado.";
  return null;
}

function cleanNumber(v: unknown): number | null {
  if (typeof v !== "number" || !Number.isFinite(v)) return null;
  if (Math.abs(v) >= MAX_ABS_VALUE) return null;
  return v;
}

function periodOk(year: number, month: number): boolean {
  return (
    Number.isInteger(year) &&
    year >= 2000 &&
    year <= 2100 &&
    Number.isInteger(month) &&
    month >= 1 &&
    month <= 12
  );
}

// ===================== Plano =====================

export interface SavePlanInput {
  planId?: string | null;
  name: string;
  active: boolean;
  baseAmountDefault: number | null;
  // CompPlanConfig cru (o cliente monta; o servidor re-parseia fail-closed).
  config: unknown;
}

export async function savePlan(input: SavePlanInput): Promise<CompActionState> {
  const err = await ensureAdmin();
  if (err) return { ok: false, message: err };

  const supabase = await createClient();
  const orgId = await getActiveOrgId();

  // Toda a validação (rótulos únicos, bounds, fontes, campo de membro,
  // condições do recorte, fórmulas, moedas, chave de meta automática) vive em
  // lib/comp/plan-validate.ts — módulo ÚNICO, para que a prévia do assistente
  // de IA use a MESMA régua em vez de uma paralela (invariante 25). Este save
  // segue sendo a muralha: nada é escrito sem passar por aqui.
  const valid = await validateCompPlanSave(supabase, orgId, {
    name: input.name,
    config: input.config,
  });
  if (!valid.ok) return { ok: false, message: valid.message };
  const { name, config } = valid;

  // Registra as chaves novas no registry (existentes são puladas — nunca
  // sobrescreve métrica em uso).
  const { error: regError } = await registerGoalMetrics(
    supabase,
    orgId,
    valid.metricDefs
  );
  if (regError) return { ok: false, message: regError };

  const row = {
    name,
    active: input.active !== false,
    base_amount_default: cleanNumber(input.baseAmountDefault),
    config,
    ...(orgId ? { organization_id: orgId } : {}),
  };
  if (input.planId) {
    const { error } = await supabase
      .from("comp_plans")
      .update({
        name: row.name,
        active: row.active,
        base_amount_default: row.base_amount_default,
        config,
      })
      .eq("id", input.planId);
    if (error) return { ok: false, message: error.message };
    revalidatePath("/operacao/remuneracao");
    return { ok: true, message: "Plano salvo.", planId: input.planId };
  }
  const { data: inserted, error } = await supabase
    .from("comp_plans")
    .insert(row)
    .select("id")
    .maybeSingle();
  if (error) return { ok: false, message: error.message };
  revalidatePath("/operacao/remuneracao");
  return {
    ok: true,
    message: "Plano criado.",
    planId: (inserted?.id as string | undefined) ?? undefined,
  };
}

export async function duplicatePlan(planId: string): Promise<CompActionState> {
  const err = await ensureAdmin();
  if (err) return { ok: false, message: err };
  const supabase = await createClient();
  const [{ data: plan, error }, { data: all }] = await Promise.all([
    supabase
      .from("comp_plans")
      .select("name, base_amount_default, config")
      .eq("id", planId)
      .maybeSingle(),
    supabase.from("comp_plans").select("name"),
  ]);
  if (error) return { ok: false, message: error.message };
  if (!plan) return { ok: false, message: "Plano não encontrado." };
  const config = parseCompPlanConfig(plan.config);
  if (!config)
    return { ok: false, message: "A configuração do plano está inválida — corrija antes de duplicar." };
  const res = await savePlan({
    planId: null,
    name: duplicatePlanName(
      plan.name as string,
      ((all ?? []) as { name: string }[]).map((p) => p.name)
    ),
    // Desligada: ligar é decisão de quem revisou a cópia.
    active: false,
    baseAmountDefault: (plan.base_amount_default as number | null) ?? null,
    config: duplicatePlanConfig(config),
  });
  return res.ok ? { ...res, message: "Plano duplicado (desligado)." } : res;
}

export async function deletePlan(planId: string): Promise<CompActionState> {
  const err = await ensureAdmin();
  if (err) return { ok: false, message: err };
  const supabase = await createClient();
  // Cascade apaga as entries; registros já PUBLICADOS ficam na Base espelho
  // (histórico — o dialog do cliente avisa; limpeza manual em /registros).
  const { error } = await supabase.from("comp_plans").delete().eq("id", planId);
  if (error) return { ok: false, message: error.message };
  revalidatePath("/operacao/remuneracao");
  return { ok: true, message: "Plano excluído." };
}

// ===================== Célula: alvo (linha de goals) =====================

export async function saveTarget(
  input: {
    planId: string;
    responsibleId: string;
    year: number;
    month: number;
    factorId: string;
    value: number | null;
  },
  // revalidate: false = save em background (célula otimista da grade): o await
  // volta após a gravação; o cliente reconcilia por refresh debounced.
  opts?: { revalidate?: boolean }
): Promise<CompActionState> {
  const err = await ensureAdmin();
  if (err) return { ok: false, message: err };
  if (!periodOk(input.year, input.month))
    return { ok: false, message: "Período inválido." };
  const supabase = await createClient();
  const orgId = await getActiveOrgId();
  const { plan, config, message } = await loadPlanConfig(supabase, input.planId);
  if (!plan || !config) return { ok: false, message };
  const factor = config.factors.find((f) => f.id === input.factorId);
  if (!factor) return { ok: false, message: "Fator desconhecido." };

  // Sempre no id CANÔNICO (as linhas da grade já são canônicas — cinto extra).
  const canon = await loadResponsibleCanon(supabase);
  const responsibleId = canonicalOf(input.responsibleId, canon);
  // A célula de alvo do lançamento M lê/grava a meta do mês APURADO (M-1 em
  // plano "mes_anterior") — coerência com loadTargetsByMember e a área Metas.
  const ref = apuracaoRef(input.year, input.month, config);
  const key = {
    year: ref.year,
    month: ref.month,
    scope: "responsible",
    responsibleId,
    metric: factor.metricKey,
  };
  const value = cleanNumber(input.value);
  const gErr =
    value == null
      ? await deleteGoalTarget(supabase, key)
      : await upsertGoalTarget(supabase, orgId, key, value);
  if (gErr) return { ok: false, message: gErr };

  // Total efetivo da entry depende do alvo — re-deriva sem re-consultar RPC.
  // Mês do LANÇAMENTO aqui (NÃO deslocar de novo: o loadTargetsByMember do
  // deriveTotal já desloca internamente — passar o ref leria a meta de M-2).
  const totalErr = await rederiveEntryTotal(supabase, orgId, {
    plan,
    config,
    responsibleId,
    year: input.year,
    month: input.month,
  });
  if (totalErr) return { ok: false, message: totalErr };
  if (opts?.revalidate !== false) {
    revalidatePath("/operacao/remuneracao");
    revalidatePath("/configuracoes/metas");
  }
  return { ok: true };
}

// Meta de UM membro × indicador gravada de uma vez para uma faixa de meses de
// LANÇAMENTO (mesma pessoa, mesmo plano, meta variando mês a mês). Cada mês
// passa por saveTarget — o ÚNICO dono da conversão apuração/goals/re-derive —,
// então nada aqui conhece goals. Meses fora da vigência do plano são pulados
// (o plano não paga lá). `value: null` limpa a meta de cada mês da faixa.
// (não exportar: arquivo "use server" só pode exportar funções async)
const MAX_TARGET_RANGE_MONTHS = 36;

export async function saveTargetRange(input: {
  planId: string;
  responsibleId: string;
  factorId: string;
  fromYear: number;
  fromMonth: number;
  toYear: number;
  toMonth: number;
  value: number | null;
}): Promise<CompActionState & { months?: number; skipped?: number }> {
  const err = await ensureAdmin();
  if (err) return { ok: false, message: err };
  if (
    !periodOk(input.fromYear, input.fromMonth) ||
    !periodOk(input.toYear, input.toMonth)
  )
    return { ok: false, message: "Período inválido." };
  const start = input.fromYear * 12 + (input.fromMonth - 1);
  const end = input.toYear * 12 + (input.toMonth - 1);
  if (end < start)
    return { ok: false, message: "O mês final é anterior ao inicial." };
  if (end - start + 1 > MAX_TARGET_RANGE_MONTHS)
    return {
      ok: false,
      message: `Dá para aplicar até ${MAX_TARGET_RANGE_MONTHS} meses por vez.`,
    };
  const supabase = await createClient();
  const { plan, config, message } = await loadPlanConfig(supabase, input.planId);
  if (!plan || !config) return { ok: false, message };

  let done = 0;
  let skipped = 0;
  for (let n = start; n <= end; n++) {
    const year = Math.floor(n / 12);
    const month = (n % 12) + 1;
    if (!planCoversMonth(config, year, month)) {
      skipped += 1;
      continue;
    }
    const res = await saveTarget(
      {
        planId: input.planId,
        responsibleId: input.responsibleId,
        year,
        month,
        factorId: input.factorId,
        value: input.value,
      },
      { revalidate: false }
    );
    if (!res.ok)
      return {
        ok: false,
        message: `${String(month).padStart(2, "0")}/${year}: ${res.message ?? "falha ao gravar a meta"}`,
      };
    done += 1;
  }
  revalidatePath("/operacao/remuneracao");
  revalidatePath("/configuracoes/metas");
  return {
    ok: true,
    months: done,
    skipped,
    message:
      `Meta aplicada em ${done} mês(es)` +
      (skipped > 0 ? ` — ${skipped} fora da vigência do plano.` : "."),
  };
}

// ===================== Célula: overrides/bônus/base =====================

export interface EntryPatch {
  // undefined = não mexe; null = limpa (volta ao calculado/default).
  baseAmount?: number | null;
  overrides?: {
    factors?: Record<
      string,
      {
        realized?: number | null;
        attainmentPct?: number | null;
        payout?: number | null;
      }
    >;
    commission?: number | null;
    total?: number | null;
  };
  bonuses?: { id: string; label: string; amount: number }[];
  note?: string | null;
}

export async function saveEntryInputs(
  input: {
    planId: string;
    responsibleId: string;
    year: number;
    month: number;
    patch: EntryPatch;
  },
  // revalidate: false = save em background (célula otimista da grade): o await
  // volta após a gravação; o cliente reconcilia por refresh debounced.
  opts?: { revalidate?: boolean }
): Promise<CompActionState> {
  const err = await ensureAdmin();
  if (err) return { ok: false, message: err };
  if (!periodOk(input.year, input.month))
    return { ok: false, message: "Período inválido." };
  const supabase = await createClient();
  const orgId = await getActiveOrgId();
  const { plan, config, message } = await loadPlanConfig(supabase, input.planId);
  if (!plan || !config) return { ok: false, message };
  const canon = await loadResponsibleCanon(supabase);
  const responsibleId = canonicalOf(input.responsibleId, canon);

  const { data: entryData } = await supabase
    .from("comp_entries")
    .select("id, responsible_id, base_amount, inputs, computed, total")
    .eq("plan_id", input.planId)
    .eq("period_year", input.year)
    .eq("period_month", input.month)
    .eq("responsible_id", responsibleId)
    .maybeSingle();
  const entry = entryData as CompEntryRow | null;

  const inputs = parseCompEntryInputs(entry?.inputs);
  const patch = input.patch ?? {};
  applyEntryPatch(inputs, config, patch);

  let baseAmount = entry?.base_amount ?? null;
  if ("baseAmount" in patch) baseAmount = cleanNumber(patch.baseAmount);

  const total = await deriveTotal(supabase, {
    plan,
    config,
    responsibleId,
    year: input.year,
    month: input.month,
    inputs,
    baseAmount,
    computed: entry?.computed,
  });

  const { error } = entry
    ? await supabase
        .from("comp_entries")
        .update({ inputs, base_amount: baseAmount, total })
        .eq("id", entry.id)
    : await supabase.from("comp_entries").insert({
        plan_id: input.planId,
        responsible_id: responsibleId,
        period_year: input.year,
        period_month: input.month,
        inputs,
        base_amount: baseAmount,
        total,
        ...(orgId ? { organization_id: orgId } : {}),
      });
  if (error) return { ok: false, message: error.message };
  if (opts?.revalidate !== false) revalidatePath("/operacao/remuneracao");
  return { ok: true };
}

// Aplica o patch sobre os inputs parseados: número saneado entra; null deleta
// a chave (volta ao calculado); undefined não mexe.
function applyEntryPatch(
  inputs: CompEntryInputs,
  config: CompPlanConfig,
  patch: EntryPatch
): void {
  const factorIds = new Set(config.factors.map((f) => f.id));
  const ovPatch = patch.overrides ?? {};
  for (const [fid, o] of Object.entries(ovPatch.factors ?? {})) {
    if (!factorIds.has(fid)) continue;
    const target = inputs.overrides.factors[fid] ?? {};
    for (const k of ["realized", "attainmentPct", "payout"] as const) {
      if (!(k in o)) continue;
      const v = cleanNumber(o[k]);
      if (v == null) delete target[k];
      else target[k] = v;
    }
    if (Object.keys(target).length === 0) delete inputs.overrides.factors[fid];
    else inputs.overrides.factors[fid] = target;
  }
  if (ovPatch && "commission" in ovPatch) {
    const v = cleanNumber(ovPatch.commission);
    if (v == null) delete inputs.overrides.commission;
    else inputs.overrides.commission = v;
  }
  if (ovPatch && "total" in ovPatch) {
    const v = cleanNumber(ovPatch.total);
    if (v == null) delete inputs.overrides.total;
    else inputs.overrides.total = v;
  }
  if (patch.bonuses) {
    inputs.bonuses = patch.bonuses
      .filter(
        (b) =>
          typeof b.id === "string" &&
          b.id !== "" &&
          typeof b.label === "string" &&
          cleanNumber(b.amount) != null
      )
      .slice(0, 20)
      .map((b) => ({ id: b.id, label: b.label.slice(0, 120), amount: b.amount }));
  }
  if ("note" in patch) {
    const note = typeof patch.note === "string" ? patch.note.trim() : "";
    if (note) inputs.note = note.slice(0, 2000);
    else delete inputs.note;
  }
}

// ===================== Registros desmarcados =====================

const RECORD_ID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Substitui a lista de registros DESMARCADOS de um membro × fator no
 * lançamento do mês e recalcula o realizado daquele membro. A lista é a
 * COMPLETA desejada (vazia = todos voltam a contar). Exige lançamento: o
 * detalhamento só abre sobre um, e criar um aqui pularia o recompute normal.
 */
export async function saveExcludedRecords(input: {
  planId: string;
  responsibleId: string;
  year: number;
  month: number;
  factorId: string;
  recordIds: string[];
}): Promise<RecomputeResult> {
  const err = await ensureAdmin();
  if (err) return { ok: false, message: err };
  if (!periodOk(input.year, input.month))
    return { ok: false, message: "Período inválido." };
  const session = await getSessionInfo();
  if (!session) return { ok: false, message: "Sessão expirada." };
  const ids = [
    ...new Set(
      (Array.isArray(input.recordIds) ? input.recordIds : []).filter(
        (id) => typeof id === "string" && RECORD_ID_RE.test(id)
      )
    ),
  ];
  if (ids.length > MAX_EXCLUDED_PER_FACTOR)
    return {
      ok: false,
      message: `Dá para desmarcar até ${MAX_EXCLUDED_PER_FACTOR} registros por indicador.`,
    };

  const supabase = await createClient();
  const orgId = await getActiveOrgId();
  const { plan, config, message } = await loadPlanConfig(supabase, input.planId);
  if (!plan || !config) return { ok: false, message };
  if (!config.factors.some((f) => f.id === input.factorId))
    return { ok: false, message: "Indicador não encontrado no plano." };
  const canon = await loadResponsibleCanon(supabase);
  const responsibleId = canonicalOf(input.responsibleId, canon);

  const { data: entryData } = await supabase
    .from("comp_entries")
    .select("id, inputs")
    .eq("plan_id", input.planId)
    .eq("period_year", input.year)
    .eq("period_month", input.month)
    .eq("responsible_id", responsibleId)
    .maybeSingle();
  const entry = entryData as { id: string; inputs: unknown } | null;
  if (!entry)
    return { ok: false, message: "Recalcule o mês antes de desmarcar registros." };

  const inputs = parseCompEntryInputs(entry.inputs);
  // Por indicador. A chave legada "*" (v2.3, valia para todos) é desfeita:
  // cada indicador herda a lista dela e ela some — senão o desmarcado
  // seguiria valendo em todo indicador mesmo depois de remarcado aqui.
  const excluded: Record<string, string[]> = {};
  const legacy = inputs.excluded?.[EXCLUDED_ALL_KEY] ?? [];
  for (const f of config.factors) {
    const merged = excludedRecordIds(inputs, f.id);
    if (merged.length > 0 && (legacy.length > 0 || inputs.excluded?.[f.id]))
      excluded[f.id] = merged;
  }
  if (ids.length > 0) excluded[input.factorId] = ids;
  else delete excluded[input.factorId];
  if (Object.keys(excluded).length > 0) inputs.excluded = excluded;
  else delete inputs.excluded;

  const { error } = await supabase
    .from("comp_entries")
    .update({ inputs })
    .eq("id", entry.id);
  if (error) return { ok: false, message: error.message };

  const rpcClient = withRpcMemo(withRpcTtlCache(supabase, `u:${session.user.id}`));
  const result = await recomputePlanMonth(supabase, rpcClient, {
    plan,
    year: input.year,
    month: input.month,
    orgId,
    memberIds: [responsibleId],
  });
  revalidatePath("/operacao/remuneracao");
  return result;
}

// ===================== Recalcular / Publicar =====================

export async function recomputeMonth(
  planId: string,
  year: number,
  month: number
): Promise<RecomputeResult> {
  const err = await ensureAdmin();
  if (err) return { ok: false, message: err };
  if (!periodOk(year, month)) return { ok: false, message: "Período inválido." };
  const session = await getSessionInfo();
  if (!session) return { ok: false, message: "Sessão expirada." };
  const supabase = await createClient();
  const orgId = await getActiveOrgId();
  const { plan, config: planConfig, message } = await loadPlanConfig(
    supabase,
    planId
  );
  if (!plan) return { ok: false, message };
  const outside = outsideVigenciaMessage(planConfig, year, month);
  if (outside) return { ok: false, message: outside };
  // Mesmas duas camadas dos widgets deferidos: memo por lote + cache TTL por
  // usuário (RPC SECURITY INVOKER).
  const rpcClient = withRpcMemo(withRpcTtlCache(supabase, `u:${session.user.id}`));
  const result = await recomputePlanMonth(supabase, rpcClient, {
    plan,
    year,
    month,
    orgId,
  });
  if (result.ok) revalidatePath("/operacao/remuneracao");
  return result;
}

export async function publishMonth(
  planId: string,
  year: number,
  month: number
): Promise<CompActionState> {
  const err = await ensureAdmin();
  if (err) return { ok: false, message: err };
  if (!periodOk(year, month)) return { ok: false, message: "Período inválido." };
  const supabase = await createClient();
  const orgId = await getActiveOrgId();
  const { plan, config, message } = await loadPlanConfig(supabase, planId);
  if (!plan || !config) return { ok: false, message };
  const outside = outsideVigenciaMessage(config, year, month);
  if (outside) return { ok: false, message: outside };

  const mirror = await ensureMirrorSource(supabase, orgId);
  if (!mirror.ok || !mirror.sourceKey)
    return { ok: false, message: mirror.message ?? "Falha ao preparar a base." };

  const [{ data: entriesData }, { data: respData }, canon] = await Promise.all([
    supabase
      .from("comp_entries")
      .select(
        "id, responsible_id, base_amount, inputs, computed, total, mirror_record_id, published_at"
      )
      .eq("plan_id", planId)
      .eq("period_year", year)
      .eq("period_month", month),
    supabase.from("responsibles").select("id, display_name"),
    loadResponsibleCanon(supabase),
  ]);
  const entries = (entriesData ?? []) as CompEntryRow[];
  const nameById = new Map(
    ((respData ?? []) as { id: string; display_name: string | null }[]).map(
      (r) => [r.id, r.display_name ?? "—"]
    )
  );
  const [targetsByMember, targetRates] = await Promise.all([
    loadTargetsByMember(supabase, {
      year,
      month,
      config,
      memberIds: entries.map((e) => e.responsible_id),
      canon,
    }),
    loadTargetRatesForConfig(supabase, config, year, month),
  ]);

  let published = 0;
  let skipped = 0;
  const nowIso = new Date().toISOString();
  for (const entry of entries) {
    const computed = entry.computed as CompComputedRaw | null;
    if (!computed || typeof computed !== "object") {
      skipped += 1;
      continue;
    }
    const inputs = parseCompEntryInputs(entry.inputs);
    const breakdown = computeEntry(
      config,
      entry.base_amount ?? plan.base_amount_default,
      inputs,
      computed.realized ?? {},
      targetsByMember.get(entry.responsible_id) ?? {},
      entry.responsible_id,
      targetRates
    );
    if (breakdown.total == null) {
      skipped += 1; // fórmula livre inválida — corrija antes de publicar
      continue;
    }
    const values = mirrorFormValues({
      config,
      breakdown,
      planName: plan.name,
      memberName: nameById.get(entry.responsible_id) ?? "—",
      responsibleId: entry.responsible_id,
      year,
      month,
      lastDay: lastDayOfMonth(year, month),
    });

    // Registro apagado à mão ⇒ FK on delete set null limpou mirror_record_id
    // — recria; senão atualiza in-place (dedup).
    if (entry.mirror_record_id) {
      const fd = new FormData();
      fd.set("record_id", entry.mirror_record_id);
      fd.set("no_revalidate", "1");
      for (const [k, v] of Object.entries(values)) fd.set(k, v);
      const res = await updateRecord({}, fd);
      if (!res.ok)
        return {
          ok: false,
          message: `Falha ao republicar ${values.core__title}: ${res.message}`,
        };
      const { error } = await supabase
        .from("comp_entries")
        .update({ published_at: nowIso })
        .eq("id", entry.id);
      if (error) return { ok: false, message: error.message };
    } else {
      const fd = new FormData();
      fd.set("source", mirror.sourceKey);
      for (const [k, v] of Object.entries(values)) fd.set(k, v);
      const res = await createRecord({}, fd);
      if (!res.ok || !res.id)
        return {
          ok: false,
          message: `Falha ao publicar ${values.core__title}: ${res.message ?? "erro"}`,
        };
      const { error } = await supabase
        .from("comp_entries")
        .update({ mirror_record_id: res.id, published_at: nowIso })
        .eq("id", entry.id);
      if (error) return { ok: false, message: error.message };
    }
    published += 1;
  }

  // Base nova entra em todos os catálogos (pickers/builder) — revalida geral.
  if (mirror.created) revalidatePath("/", "layout");
  else revalidatePath("/operacao/remuneracao");
  return {
    ok: true,
    message:
      `${published} registro(s) publicado(s) na base "Remuneração"` +
      (skipped > 0 ? ` — ${skipped} linha(s) sem cálculo pulada(s) (recalcule).` : "."),
  };
}

// ===================== Helpers =====================

// Recalcular/Publicar fora da vigência do plano criaria lançamentos de um
// critério que não valia naquele mês. Para registrar o passado por OUTRO
// critério, crie um plano com a vigência daquele período.
function outsideVigenciaMessage(
  config: CompPlanConfig | null,
  year: number,
  month: number
): string | null {
  if (!config || planCoversMonth(config, year, month)) return null;
  return `Este plano vale ${vigenciaLabel(config)} — fora desse período não calcula nem publica. Crie um plano com a vigência de ${String(month).padStart(2, "0")}/${year} para registrá-lo.`;
}

async function loadPlanConfig(
  supabase: Awaited<ReturnType<typeof createClient>>,
  planId: string
): Promise<{
  plan: CompPlanRow | null;
  config: CompPlanConfig | null;
  message?: string;
}> {
  const { data, error } = await supabase
    .from("comp_plans")
    .select("id, name, active, base_amount_default, config")
    .eq("id", planId)
    .maybeSingle();
  if (error) return { plan: null, config: null, message: error.message };
  if (!data) return { plan: null, config: null, message: "Plano não encontrado." };
  const plan = data as CompPlanRow;
  const config = parseCompPlanConfig(plan.config);
  if (!config)
    return {
      plan,
      config: null,
      message: "Configuração do plano inválida — reabra e salve o plano.",
    };
  return { plan, config };
}

// Total efetivo derivado (computeEntry) com os alvos atuais de goals — usado
// pelos saves de célula (nunca re-consulta RPC; realized vem do snapshot).
async function deriveTotal(
  supabase: Awaited<ReturnType<typeof createClient>>,
  opts: {
    plan: CompPlanRow;
    config: CompPlanConfig;
    responsibleId: string;
    year: number;
    month: number;
    inputs: CompEntryInputs;
    baseAmount: number | null;
    computed: unknown;
  }
): Promise<number | null> {
  const canon = await loadResponsibleCanon(supabase);
  const [targets, targetRates] = await Promise.all([
    loadTargetsByMember(supabase, {
      year: opts.year,
      month: opts.month,
      config: opts.config,
      memberIds: [opts.responsibleId],
      canon,
    }),
    loadTargetRatesForConfig(supabase, opts.config, opts.year, opts.month),
  ]);
  const computed = (opts.computed ?? null) as CompComputedRaw | null;
  const breakdown = computeEntry(
    opts.config,
    opts.baseAmount ?? opts.plan.base_amount_default,
    opts.inputs,
    computed?.realized ?? {},
    targets.get(opts.responsibleId) ?? {},
    opts.responsibleId,
    targetRates
  );
  return breakdown.total;
}

async function rederiveEntryTotal(
  supabase: Awaited<ReturnType<typeof createClient>>,
  orgId: string | null,
  opts: {
    plan: CompPlanRow;
    config: CompPlanConfig;
    responsibleId: string;
    year: number;
    month: number;
  }
): Promise<string | null> {
  const { data } = await supabase
    .from("comp_entries")
    .select("id, responsible_id, base_amount, inputs, computed, total")
    .eq("plan_id", opts.plan.id)
    .eq("period_year", opts.year)
    .eq("period_month", opts.month)
    .eq("responsible_id", opts.responsibleId)
    .maybeSingle();
  const entry = data as CompEntryRow | null;
  if (!entry) return null; // sem entry ainda — o total nasce no 1º save/recompute
  const total = await deriveTotal(supabase, {
    plan: opts.plan,
    config: opts.config,
    responsibleId: opts.responsibleId,
    year: opts.year,
    month: opts.month,
    inputs: parseCompEntryInputs(entry.inputs),
    baseAmount: entry.base_amount,
    computed: entry.computed,
  });
  const { error } = await supabase
    .from("comp_entries")
    .update({ total })
    .eq("id", entry.id);
  return error ? error.message : null;
}
