// Versão: 2.0 | Data: 22/12/2026
// v2.0 (22/12/2026): os registros que contam em outro mês (record-routing.ts)
// vão para a grade e para a Visão geral — é o que marca "2 ajustes" ao lado da
// pessoa, inclusive no mês que RECEBEU o registro.
// Versão: 1.9 | Data: 08/09/2026 (v1.9: maxDuration = 300 — a página hospeda
// o painel de IA da Operação (escopo `remuneracao`) e um turno tem orçamento
// de 240s (AI_LOOP_TURN_BUDGET_MS) + o apply.)
// Versão: 1.8 | Data: 05/08/2026 (v1.8: página movida de
// /configuracoes/remuneracao para /operacao/remuneracao — sub-aba da área
// Operação (cards do hub Workspace). A chave de ÁREA "remuneracao" segue
// HISTÓRICA (requireSettingsArea/isSettingsAreaDenied intocados — precedente
// fontes/log/moedas); conteúdo/props/params (?ano/?mes/?plano/?aba) idênticos.)
// Versão: 1.7 | Data: 02/08/2026 (v1.7: export p/ Google Planilhas (0115) —
// os dois ramos carregam a URL do Web App configurada (sync_config
// 'comp_sheets_webapp' via loadCompSheetsWebappUrl): admin recebe a URL
// (default do popover de config); vendedor recebe só o boolean.)
// Versão: 1.6 | Data: 01/08/2026 (v1.6: aba "geral" (VISÃO GERAL) — landing
// do admin SEM `?plano` (a ausência do plano decide; `?aba=plano` vence; 0
// planos segue forçando o editor): memória de cálculo de todos os membros de
// todos os planos ATIVOS do mês. Dados da visão geral (entries com plan_id de
// todos os ativos numa query + targets/rates POR PLANO — 1+P+(0..P) queries
// paralelas, ~5 planos; teto ~1000 do PostgREST folgado p/ planos×membros)
// carregam SÓ nessa aba (padrão editorCatalog), e o gate é SIMÉTRICO: na
// "geral" as queries do plano selecionado não rodam (a grade não renderiza).)
// Versão: 1.5 | Data: 01/08/2026 (v1.5: select de field_definitions do
// catálogo do editor inclui `options` — picker estático de valor dos campos
// seleção nas condições do recorte do fator.)
// v1.4: ano da URL < 2020 cai no mês/ano
// correntes — URLs velhas presas em 2000 (pré-v1.3) escapavam do fix e as
// setas nunca saíam de lá (chegou a recriar entry órfã em produção); as
// actions seguem aceitando 2000-2100. Aba vira query `?aba=plano` decidida no
// SERVER: o catálogo do editor (sources/correspondences/field_definitions/
// metrics/currencies → prop única `editorCatalog`) só carrega nessa aba — a
// troca de mês na grade deixa de pagar ~7 queries + payload RSC do editor.
// Ondas: gate → básicos (plans/responsibles/canon/operations) → resto num
// único Promise.all (opScopes ∥ entries ∥ targets ∥ rates ∥ catálogo). Ramo
// vendedor: alvos/taxas por plano em paralelo, não mais em série.)
// v1.3: fix do ano padrão — sem ?ano o clamp
// Math.max(2000, Number("")) virava 2000 (truthy) e o fallback do ano ATUAL
// nunca rodava: a página sempre abria em "Julho/2000". Ano agora valida como
// o mês: range ok usa, senão cai no ano corrente.
// v1.2: alvos em moeda estrangeira — os dois
// ramos resolvem targetRates no server via loadTargetRatesForConfig e o ramo
// admin carrega as moedas habilitadas p/ o editor de planos.
// v1.1: membros por operação — ramo admin carrega operations +
// loadOperationScopes do catálogo inteiro e passa operationMembersById ao
// manager; editor mostra membros efetivos ao vivo.
// Tela de Remuneração variável (0112). A área NÃO tem gate de papel
// (AREA_GATES.remuneracao = {}): a page ramifica — admin vê o gestor completo
// (planos + grade mensal); demais papéis veem "Minha remuneração" (read-only;
// a RLS de comp_entries entrega só o próprio grupo canônico). Overrides
// allow/deny da área seguem valendo (deny esconde tudo).
import { requireSettingsArea } from "@/lib/auth/access";
import { getSessionInfo } from "@/lib/auth/session";
import { getActiveOrgId } from "@/lib/auth/org";
import { createClient } from "@/lib/supabase/server";
import { loadSources } from "@/lib/config/sources";
import { loadCorrespondences } from "@/lib/correspondences";
import { loadGoalMetrics } from "@/lib/config/goal-metrics";
import {
  canonicalOf,
  loadResponsibleCanon,
} from "@/lib/config/responsible-canon";
import { todayBrasiliaIso } from "@/lib/date/today";
import type { FieldDefinition } from "@/lib/records/types";
import { buildAvailableFields } from "@/lib/widgets/fields";
import { loadOperationScopes } from "@/lib/config/operation-scope";
import {
  loadTargetRatesForConfig,
  loadTargetsByMember,
  operationMembersFromScopes,
} from "@/lib/comp/engine";
import { parseCompPlanConfig, planCoversMonth } from "@/lib/comp/model";
import { loadRecordMoves, type RecordMove } from "@/lib/comp/record-routing";
import { loadCompSheetsWebappUrl } from "@/lib/comp/sheets-export";
import {
  RemuneracaoManager,
  type CompEntryClientRow,
  type CompPlanClientRow,
} from "@/components/configuracoes/remuneracao/remuneracao-manager";
import { MyCompView } from "@/components/configuracoes/remuneracao/my-comp-view";

// Título da aba (template do layout completa "— {appName}").
export const metadata = { title: "Remuneração" };
// Turno do assistente de IA tem orçamento de 240s (AI_LOOP_TURN_BUDGET_MS).
export const maxDuration = 300;

const str = (v: string | string[] | undefined): string =>
  typeof v === "string" ? v : "";

export default async function RemuneracaoPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireSettingsArea("remuneracao");
  const sp = await searchParams;
  const session = await getSessionInfo();
  const isAdmin = session?.roles.includes("admin") ?? false;
  const supabase = await createClient();

  const today = todayBrasiliaIso(); // YYYY-MM-DD (dia de Brasília)
  // Piso 2020 (não 2000, o range das actions): URL velha presa em ?ano=2000
  // passa a cair no ano corrente em vez de reabrir a armadilha.
  const yearRaw = Number(str(sp.ano));
  const year =
    Number.isInteger(yearRaw) && yearRaw >= 2020 && yearRaw <= 2100
      ? yearRaw
      : Number(today.slice(0, 4));
  const monthRaw = Number(str(sp.mes));
  const month =
    Number.isInteger(monthRaw) && monthRaw >= 1 && monthRaw <= 12
      ? monthRaw
      : Number(today.slice(5, 7));

  const header = (
    <div>
      <h1 className="text-2xl font-semibold">Remuneração</h1>
      <p className="text-muted-foreground text-sm">
        {isAdmin
          ? "Planos de remuneração variável: fatores com peso e atingimento, exceções manuais, bônus e publicação numa base de dados para dashboards."
          : "Sua remuneração variável no mês — calculada pelo plano definido pela gestão."}
      </p>
    </div>
  );

  if (!isAdmin) {
    // ===== Vendedor: "Minha remuneração" (read-only, RLS filtra) =====
    const [
      { data: own },
      canon,
      { data: plansData },
      { data: entriesData },
    ] = await Promise.all([
      supabase
        .from("responsibles")
        .select("id")
        .eq("user_id", session?.user.id ?? "")
        .eq("active", true),
      loadResponsibleCanon(supabase),
      supabase
        .from("comp_plans")
        .select("id, name, active, base_amount_default, config, updated_at")
        .eq("active", true)
        .order("name"),
      supabase
        .from("comp_entries")
        .select(
          "id, plan_id, responsible_id, base_amount, inputs, computed, total, mirror_record_id, published_at, updated_at"
        )
        .eq("period_year", year)
        .eq("period_month", month),
    ]);
    const ownIds = ((own ?? []) as { id: string }[]).map((r) => r.id);
    const canonId = ownIds.length > 0 ? canonicalOf(ownIds[0], canon) : null;
    // Só os planos VIGENTES no mês (config.vigencia): a mesma pessoa pode ter
    // planos diferentes em meses diferentes.
    const plans = ((plansData ?? []) as CompPlanClientRow[]).filter((p) =>
      planCoversMonth(parseCompPlanConfig(p.config), year, month)
    );

    // Alvos do mês por plano (goals é org-wide legível; só o próprio canônico)
    // + taxas de moeda de alvo por plano (fast path {} p/ plano só-BRL).
    // Todos os planos em PARALELO (o laço em série pagava 2 RTT por plano).
    const targetsByPlan: Record<string, Record<string, number | null>> = {};
    const targetRatesByPlan: Record<string, Record<string, number | null>> = {};
    if (canonId) {
      await Promise.all(
        plans.map(async (plan) => {
          const config = parseCompPlanConfig(plan.config);
          if (!config) return;
          const [targets, rates] = await Promise.all([
            loadTargetsByMember(supabase, {
              year,
              month,
              config,
              memberIds: [canonId],
              canon,
            }),
            loadTargetRatesForConfig(supabase, config, year, month),
          ]);
          targetsByPlan[plan.id] = targets.get(canonId) ?? {};
          targetRatesByPlan[plan.id] = rates;
        })
      );
    }

    return (
      <div className="flex flex-col gap-6">
        {header}
        <MyCompView
          plans={plans}
          entries={
            (entriesData ?? []) as (CompEntryClientRow & { plan_id: string })[]
          }
          targetsByPlan={targetsByPlan}
          targetRatesByPlan={targetRatesByPlan}
          year={year}
          month={month}
          linked={canonId != null}
        />
      </div>
    );
  }

  // ===== Admin: gestor completo =====
  const orgId = await getActiveOrgId();
  // Onda 1 — básicos, invariantes à aba (pills/grade/membros precisam).
  const [
    { data: plansData },
    { data: respData },
    canon,
    { data: opsData },
    sheetsUrl,
  ] = await Promise.all([
    supabase
      .from("comp_plans")
      .select("id, name, active, base_amount_default, config, updated_at")
      .order("name"),
    supabase
      .from("responsibles")
      .select("id, display_name")
      .eq("active", true)
      .order("display_name"),
    loadResponsibleCanon(supabase),
    supabase.from("operations").select("id, name, active").order("name"),
    loadCompSheetsWebappUrl(supabase, orgId),
  ]);
  const operations = (opsData ?? []) as {
    id: string;
    name: string;
    active: boolean;
  }[];
  const plans = (plansData ?? []) as CompPlanClientRow[];
  // Aba decidida no SERVER: `?aba=plano` vence; sem planos força o editor;
  // sem `?plano` VÁLIDO a página abre na VISÃO GERAL (a ausência do plano é o
  // que expressa a aba geral — nenhum valor de query próprio); com `?plano`,
  // grade (back-compat de links; plano apagado cai na geral).
  const requestedPlanId =
    plans.find((p) => p.id === str(sp.plano))?.id ?? null;
  const aba: "geral" | "grade" | "plano" =
    plans.length === 0 || str(sp.aba) === "plano"
      ? "plano"
      : requestedPlanId == null
        ? "geral"
        : "grade";
  // Fallback plans[0] preservado: o editor ("Novo plano" com planos) e as
  // pills dependem de um plano corrente mesmo sem `?plano`.
  const selectedPlanId = requestedPlanId ?? plans[0]?.id ?? null;

  // Linhas da grade: ativos CANÔNICOS (apelido nunca vira linha — mesma regra
  // do engine; a consulta expande o grupo no choke point).
  const responsibles = ((respData ?? []) as {
    id: string;
    display_name: string | null;
  }[])
    .filter((r) => !canon.canonicalById.has(r.id))
    .map((r) => ({ id: r.id, label: r.display_name ?? "—" }));

  const selectedConfig = (() => {
    const plan = plans.find((p) => p.id === selectedPlanId);
    return plan ? parseCompPlanConfig(plan.config) : null;
  })();

  // Onda 2 — tudo em paralelo: escopos de operação (catálogo INTEIRO — o
  // editor mostra membros efetivos ao vivo; loadOperationScopes já é batelado,
  // 2 queries), dados do mês — gate SIMÉTRICO: na aba "geral" as queries do
  // plano selecionado não rodam (a grade não renderiza) e vice-versa —, SÓ na
  // aba Plano o catálogo do editor e SÓ na "geral" os dados da visão geral.
  const wantsEditor = aba === "plano";
  const wantsOverview = aba === "geral";
  // Visão geral: só planos ativos E vigentes no mês navegado.
  const activePlans = plans.filter(
    (p) =>
      p.active && planCoversMonth(parseCompPlanConfig(p.config), year, month)
  );
  const [
    opScopes,
    { data: entriesData },
    targets,
    targetRates,
    { data: overviewEntriesData },
    overviewByPlan,
    recordMoves,
    sources,
    correspondences,
    fieldsRes,
    metrics,
    curRes,
  ] = await Promise.all([
    loadOperationScopes(
      supabase,
      operations.map((o) => o.id)
    ),
    selectedPlanId && !wantsOverview
      ? supabase
          .from("comp_entries")
          .select(
            "id, responsible_id, base_amount, inputs, computed, total, mirror_record_id, published_at, updated_at"
          )
          .eq("plan_id", selectedPlanId)
          .eq("period_year", year)
          .eq("period_month", month)
      : Promise.resolve({ data: [] as unknown[] }),
    (async () => {
      if (!selectedConfig || wantsOverview) return {};
      const map = await loadTargetsByMember(supabase, {
        year,
        month,
        config: selectedConfig,
        memberIds: responsibles.map((r) => r.id),
        canon,
      });
      return Object.fromEntries(map);
    })(),
    selectedConfig && !wantsOverview
      ? loadTargetRatesForConfig(supabase, selectedConfig, year, month)
      : Promise.resolve({} as Record<string, number | null>),
    // Visão geral: entries do mês de TODOS os planos ativos numa query, COM
    // plan_id no select (espelho do ramo vendedor). Sem paginação — o teto
    // default do PostgREST (~1000) é folgado p/ planos×membros.
    wantsOverview && activePlans.length > 0
      ? supabase
          .from("comp_entries")
          .select(
            "id, plan_id, responsible_id, base_amount, inputs, computed, total, mirror_record_id, published_at, updated_at"
          )
          .in(
            "plan_id",
            activePlans.map((p) => p.id)
          )
          .eq("period_year", year)
          .eq("period_month", month)
      : Promise.resolve({ data: null }),
    // Alvos/taxas POR PLANO ativo (mesmo laço paralelo do ramo vendedor;
    // memberIds = todos os canônicos — superconjunto dos membros, mesma
    // escolha da grade). Custo: P queries de goals + 0..P de currency_rates.
    (async () => {
      if (!wantsOverview) return null;
      const targetsByPlan: Record<
        string,
        Record<string, Record<string, number | null>>
      > = {};
      const targetRatesByPlan: Record<
        string,
        Record<string, number | null>
      > = {};
      await Promise.all(
        activePlans.map(async (plan) => {
          const config = parseCompPlanConfig(plan.config);
          if (!config) return;
          const [map, rates] = await Promise.all([
            loadTargetsByMember(supabase, {
              year,
              month,
              config,
              memberIds: responsibles.map((r) => r.id),
              canon,
            }),
            loadTargetRatesForConfig(supabase, config, year, month),
          ]);
          targetsByPlan[plan.id] = Object.fromEntries(map);
          targetRatesByPlan[plan.id] = rates;
        })
      );
      return { targetsByPlan, targetRatesByPlan };
    })(),
    // Só o MARCADOR de ajustes depende disto (o cálculo lê por conta própria e
    // para se falhar) — a tela não cai por ele.
    loadRecordMoves(supabase, {
      planIds: wantsOverview
        ? activePlans.map((p) => p.id)
        : selectedPlanId && !wantsEditor
          ? [selectedPlanId]
          : [],
    }).catch((e): RecordMove[] => {
      console.error("[remuneracao] falha ao ler registros de outro mês:", e);
      return [];
    }),
    wantsEditor ? loadSources(supabase, orgId) : Promise.resolve(null),
    wantsEditor ? loadCorrespondences(supabase, orgId) : Promise.resolve(null),
    wantsEditor
      ? supabase
          .from("field_definitions")
          .select(
            // `options` alimenta o picker estático de valor dos campos seleção
            // nas condições do recorte do fator (plan-editor v1.5).
            "field_key, label, data_type, formula, applies_to, currency_code, currency_mode, allow_negative, show_as_percent, options"
          )
      : Promise.resolve({ data: null }),
    wantsEditor ? loadGoalMetrics(supabase) : Promise.resolve(null),
    wantsEditor
      ? supabase
          .from("currencies")
          .select("code, label")
          .eq("enabled", true)
          .order("sort_order")
      : Promise.resolve({ data: null }),
  ]);
  const operationMembersById = operationMembersFromScopes(opScopes, canon);

  // Catálogo do editor de planos (prop única anulável — a aba Lançamentos não
  // paga o payload; o manager exibe placeholder até a navegação de aba chegar).
  const editorCatalog = (() => {
    if (!wantsEditor || !sources || !correspondences || !metrics) return null;
    const allFields = (fieldsRes.data ?? []) as FieldDefinition[];
    return {
      metrics,
      allFields,
      sources,
      available: buildAvailableFields(allFields, correspondences, sources),
      currencies: (
        (curRes.data ?? []) as { code: string; label: string }[]
      ).map((c) => ({ value: c.code, label: `${c.label} (${c.code})` })),
    };
  })();

  // Payload da Visão geral (prop única anulável — padrão editorCatalog).
  const overview = wantsOverview
    ? {
        entries: ((overviewEntriesData ?? []) as (CompEntryClientRow & {
          plan_id: string;
        })[]),
        targetsByPlan: overviewByPlan?.targetsByPlan ?? {},
        targetRatesByPlan: overviewByPlan?.targetRatesByPlan ?? {},
      }
    : null;

  return (
    <div className="flex flex-col gap-6">
      {header}
      <RemuneracaoManager
        plans={plans}
        selectedPlanId={selectedPlanId}
        aba={aba}
        year={year}
        month={month}
        entries={(entriesData ?? []) as CompEntryClientRow[]}
        responsibles={responsibles}
        targets={targets}
        targetRates={targetRates}
        recordMoves={recordMoves}
        editorCatalog={editorCatalog}
        overview={overview}
        operations={operations}
        operationMembersById={operationMembersById}
        sheetsWebappUrl={sheetsUrl}
      />
    </div>
  );
}
