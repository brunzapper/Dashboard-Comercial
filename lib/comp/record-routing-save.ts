// Versão: 1.2 | Data: 22/12/2026
// v1.2 (22/12/2026): a escolha pode vir com `extra` (pagar como adicional da
// comissão): motivo e taxa entram limpos, e taxa fora do limite é recusada.
// Versão: 1.1 | Data: 22/12/2026
// v1.1 (22/12/2026): cada escolha diz em quais indicadores e em quais comissões
// vale (RouteChange.factorIds/commissionIds) — saíram o indicador único e o
// "todos". E consulta que falha no recálculo vira aviso: a comissão que não
// conseguiu ler os registros dela sairia R$ 0,00 sem ninguém saber por quê.
// Versão: 1.0 | Data: 22/12/2026
// v1.0 (22/12/2026): grava "em que mês cada registro conta" e recalcula SÓ o
// que mudou — núcleo da action saveRecordRoutes (gates e sessão ficam lá, aqui
// só o que dá para testar com um banco de mentira). A regra é de
// record-routing.ts (applyRouteChanges); este módulo lê os lançamentos do
// membro no plano, grava os que mudaram e chama o recálculo de cada mês afetado.
//
// Três respostas para a tela, porque mexer num mês mexe em outro:
//  - `recalculated`: meses com o número já atualizado;
//  - `pending`: meses que mudaram mas ainda não foram calculados (o mês que vem
//    não tem lançamento — a escolha está guardada e entra quando ele existir);
//  - `republish`: meses já publicados na base, que seguem com o valor antigo
//    nos dashboards até publicar de novo.
import type { SupabaseClient } from "@supabase/supabase-js";

import { detailMonthText } from "./commission-label";
import {
  recomputePlanMonth,
  type CompPlanRow,
} from "./engine";
import {
  MAX_EXCLUDED_PER_FACTOR,
  MAX_MOVED_PER_FACTOR,
  commissionFactorIds,
  isYearMonth,
  parseCommissionExtra,
  parseCompEntryInputs,
  planCoversMonth,
  vigenciaLabel,
  ymKey,
  type CompPlanConfig,
} from "./model";
import { MAX_ABS_VALUE, MAX_TIER_RATE_PCT } from "./plan-validate";
import { applyRouteChanges, type RouteChange } from "./record-routing";

const RECORD_ID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Registros mexidos numa gravação só (o botão "todos" de uma lista grande). */
export const MAX_ROUTE_CHANGES = 500;

export interface SaveRoutesResult {
  ok: boolean;
  message?: string;
  /**
   * Com `ok: false`: a gravação aconteceu (toda ou em parte) antes do erro, e a
   * tela precisa recarregar para mostrar o que ficou.
   */
  saved?: boolean;
  recalculated?: string[];
  pending?: string[];
  /** Recalculados com alguma consulta que falhou: o número pode estar menor. */
  failed?: string[];
  republish?: string[];
}

interface EntryRow {
  id: string;
  period_year: number;
  period_month: number;
  inputs: unknown;
  computed: unknown;
  published_at: string | null;
  updated_at: string | null;
}

/** Motivo e taxas de um adicional como vieram da tela, só com o que serve. */
function cleanExtra(
  raw: RouteChange["extra"],
  commissionIds: string[]
): RouteChange["extra"] {
  if (raw == null || typeof raw !== "object") return undefined;
  const { reason } = parseCommissionExtra({ reason: raw.reason }) ?? {};
  const rates = Object.fromEntries(
    commissionIds.flatMap((id) => {
      const rate = raw.rates?.[id];
      return typeof rate === "number" && Number.isFinite(rate)
        ? [[id, rate] as const]
        : [];
    })
  );
  return { ...(reason ? { reason } : {}), rates };
}

const parts = (ym: string) => ({
  year: Number(ym.slice(0, 4)),
  month: Number(ym.slice(5, 7)),
});

export async function saveRecordRouting(
  supabase: SupabaseClient,
  rpcClient: SupabaseClient,
  input: {
    plan: CompPlanRow;
    config: CompPlanConfig;
    /** Id CANÔNICO do membro. */
    responsibleId: string;
    year: number;
    month: number;
    changes: RouteChange[];
    orgId: string | null;
  }
): Promise<SaveRoutesResult> {
  const { plan, config } = input;
  const ym = ymKey(input.year, input.month);
  const factorIds = config.factors.map((f) => f.id);
  const commissions = config.commissions ?? [];
  // Comissão que só depende da meta não tem registro a escolher separado.
  const commissionIds = commissions
    .filter((b) => commissionFactorIds(b).length > 0)
    .map((b) => b.id);
  const known = (ids: unknown, valid: string[]) =>
    Array.isArray(ids) ? valid.filter((id) => ids.includes(id)) : [];

  // Última escolha de cada registro; o que não tem forma de id/mês, ou não vale
  // para nada do plano, não entra.
  const byRecord = new Map<string, RouteChange>();
  for (const c of Array.isArray(input.changes) ? input.changes : []) {
    if (typeof c?.recordId !== "string" || !RECORD_ID_RE.test(c.recordId)) continue;
    if (c.to !== "here" && c.to !== "none" && !isYearMonth(c.to)) continue;
    const scope = {
      factorIds: known(c.factorIds, factorIds),
      commissionIds: known(c.commissionIds, commissionIds),
    };
    if (scope.factorIds.length + scope.commissionIds.length === 0) continue;
    const extra = cleanExtra(c.extra, scope.commissionIds);
    byRecord.set(c.recordId, {
      recordId: c.recordId,
      to: c.to === ym ? "here" : c.to,
      ...scope,
      ...(extra ? { extra } : {}),
    });
  }
  const changes = [...byRecord.values()];
  if (changes.length === 0)
    return { ok: false, message: "Nenhuma mudança para aplicar." };
  if (changes.length > MAX_ROUTE_CHANGES)
    return {
      ok: false,
      message: `Dá para mudar até ${MAX_ROUTE_CHANGES} registros de uma vez.`,
    };

  // Mesmos limites das faixas do plano: a taxa do adicional entra na mesma conta.
  for (const block of commissions) {
    const pct = block.kind !== "per_unit";
    const over = changes.some((c) => {
      const rate = c.extra?.rates?.[block.id];
      return (
        rate != null && (rate < 0 || (pct ? rate > MAX_TIER_RATE_PCT : rate >= MAX_ABS_VALUE))
      );
    });
    if (over)
      return {
        ok: false,
        message: pct
          ? `A porcentagem do adicional precisa ficar entre 0 e ${MAX_TIER_RATE_PCT}.`
          : "O valor por unidade do adicional está fora do limite.",
      };
  }

  // Mês fora da vigência não tem lançamento deste plano: o registro sairia
  // daqui e não contaria em lugar nenhum.
  for (const target of new Set([ym, ...changes.map((c) => c.to)])) {
    if (!isYearMonth(target)) continue;
    const t = parts(target);
    if (planCoversMonth(config, t.year, t.month)) continue;
    return {
      ok: false,
      message: `Este plano não vale em ${detailMonthText(target)} (vigência: ${vigenciaLabel(config)}). Escolha outro mês ou ajuste a vigência na aba Plano.`,
    };
  }

  const { data, error } = await supabase
    .from("comp_entries")
    .select(
      "id, period_year, period_month, inputs, computed, published_at, updated_at"
    )
    .eq("plan_id", plan.id)
    .eq("responsible_id", input.responsibleId);
  if (error) return { ok: false, message: error.message };
  const rows = new Map(
    ((data ?? []) as EntryRow[]).map((r) => [
      ymKey(r.period_year, r.period_month),
      r,
    ])
  );

  const { inputsByMonth, affected } = applyRouteChanges({
    factorIds,
    commissions,
    ym,
    entries: [...rows].map(([key, r]) => ({
      ym: key,
      inputs: parseCompEntryInputs(r.inputs),
      updatedAt: r.updated_at,
    })),
    changes,
  });

  for (const inputs of inputsByMonth.values()) {
    if (
      Object.values(inputs.excluded ?? {}).some(
        (ids) => ids.length > MAX_EXCLUDED_PER_FACTOR
      )
    )
      return {
        ok: false,
        message: `Dá para deixar de contar até ${MAX_EXCLUDED_PER_FACTOR} registros por indicador em cada mês.`,
      };
    if (
      [
        ...Object.values(inputs.moved ?? {}),
        ...Object.values(inputs.commissionRoutes ?? {}),
      ].some((m) => Object.keys(m).length > MAX_MOVED_PER_FACTOR)
    )
      return {
        ok: false,
        message: `Dá para mudar até ${MAX_MOVED_PER_FACTOR} registros por indicador ou comissão em cada mês.`,
      };
  }

  let saved = false;
  for (const [key, inputs] of inputsByMonth) {
    const row = rows.get(key);
    // Lançamento que não existe só pode ser o do mês em tela: a escolha mora
    // na origem, e os outros meses tocados já existem.
    const { error: writeError } = row
      ? await supabase.from("comp_entries").update({ inputs }).eq("id", row.id)
      : await supabase.from("comp_entries").insert({
          plan_id: plan.id,
          responsible_id: input.responsibleId,
          period_year: parts(key).year,
          period_month: parts(key).month,
          inputs,
          ...(input.orgId ? { organization_id: input.orgId } : {}),
        });
    if (writeError)
      return {
        ok: false,
        saved,
        message: saved
          ? `Só parte das escolhas foi gravada (${writeError.message}). Confira na lista o que ficou.`
          : `Não deu para gravar: ${writeError.message}`,
      };
    saved = true;
  }

  // O mês em tela recalcula sempre (é o que o botão promete); os outros, só os
  // afetados que já têm número — criar o cálculo de um mês que ninguém abriu
  // seria decidir por quem fecha a folha.
  const recalculated: string[] = [];
  const pending: string[] = [];
  const failed: string[] = [];
  for (const key of [ym, ...affected.filter((m) => m !== ym)]) {
    if (key !== ym && !rows.get(key)?.computed) {
      pending.push(key);
      continue;
    }
    // Um mês por vez: cada recálculo já abre as próprias consultas em paralelo.
    const res = await recomputePlanMonth(supabase, rpcClient, {
      plan,
      ...parts(key),
      orgId: input.orgId,
      memberIds: [input.responsibleId],
    });
    if (!res.ok) {
      if (key !== ym) {
        pending.push(key);
        continue;
      }
      return {
        ok: false,
        saved: true,
        message: `As escolhas foram gravadas, mas o mês não foi recalculado: ${res.message ?? "erro desconhecido"}`,
      };
    }
    recalculated.push(key);
    if (res.queryErrors) failed.push(key);
  }

  return {
    ok: true,
    recalculated,
    pending,
    ...(failed.length > 0 ? { failed } : {}),
    republish: affected.filter((m) => rows.get(m)?.published_at != null),
  };
}
