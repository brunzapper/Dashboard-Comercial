// Versão: 1.9 | Data: 10/10/2026
// v1.9 (10/10/2026): filtro rápido "Tem tarefa" vira o filtro `task:`
//   (quickTaskFilters) — o engine o resolve em `id in (...)`.
// v1.8 (02/10/2026): Tabela de metas legada ('metas') vira Tabela Livre na
//   leitura (normalizeLegacyWidget) — as actions enxergam o mesmo widget que
//   a page.
// Versão: 1.7 | Data: 10/08/2026
// v1.7 (10/08/2026): filtro rápido de período no MESMO campo do período
//   efetivo ASSUME o período (period = pMap) em vez de anulá-lo e virar
//   filtros pré-sintetizados — a comparação (e closedWeek/metas/moeda) volta
//   a funcionar com o período rápido; PERIOD_ALL segue anulando; cruzamento
//   (campo diferente) inalterado. Espelho da page e do viewer de snapshot.
// v1.6 (26/07/2026): loadWidgetScope fatiado em loadDashboardScopeBundle
//   (parte compartilhada: catálogo/prefs/períodos, 1× por dashboard) +
//   scopeForWidget (parte por-widget) — a action deferida em LOTE
//   (runDeferredWidgets) reusa o bundle p/ N widgets. Comportamento e
//   consultas do loadWidgetScope inalterados.
// v1.5 (26/07/2026): agrupamento de responsáveis (0101) — a exceção do
//   vendedor expande os responsáveis dele p/ o GRUPO (apelidos ∪ principal),
//   paridade com a page e com a auth_responsible_ids do banco.
// v1.4 (23/07/2026): "Filtro por campo" com settings.valueScope 'all' — o
//   fallback do ?ff_ vem da célula compartilhada __ff__/sel de
//   dashboard_table_cells em vez de lastFieldFilters (espelho da page).
// v1.3 (23/07/2026): escopo de BASES do board (settings.sourceScope) aplicado
//   ao catálogo (applySourceScope + collectBoardSourceKeys) — paridade com a
//   page (invariante 12): as actions deferidas enxergam o mesmo universo.
// v1.2 (21/07/2026): montagem dos filtros de visualização extraída para
//   resolveWidgetViewScope (export) — as actions DEFERIDAS (runQuickTable/
//   runKanbanWidget) passam a montar o MESMO escopo da page (filtros rápidos
//   __qf__, ?tf_, ?ff_ com fallback lastFieldFilters, tradução de operação e
//   __pw__), em vez de cópias parciais que divergiam. O escopo devolve também
//   `correspondences` (evita recarga nos consumidores).
// v1.1 (18/07/2026): fontes por métrica — @period dos filtros rápidos cobre
//   também as fontes das métricas (widgetQuerySources), espelho da page.
// Reconstrói, no servidor, o ESCOPO efetivo de um widget de dashboard a partir
// do banco + URL (não confia em config vinda do client): widget/campos/fontes,
// período efetivo (resolver único da page, lib/widgets/period-resolve.ts) e os
// filtros de visualização espelhados da page ([id]/page.tsx): filtros rápidos
// do card, barra embutida da tabela (?tf_<id>) e widgets "Filtro por campo"
// (?ff_<id>). Extraído de app/(app)/dashboards/export-actions.ts para ser
// compartilhado com a action de paginação do modo lista
// (fetchWidgetRecordsPage) — os dois DEVEM enxergar o mesmo recorte.
import { normalizeLegacyWidget } from "@/lib/widgets/quick-table/goal-convert";
import type { SupabaseClient } from "@supabase/supabase-js";

import type { SessionInfo } from "@/lib/auth/session";
import { getActiveOrgId } from "@/lib/auth/org";
import type { FieldDefinition } from "@/lib/records/types";
import { isCoreDef } from "@/lib/records/core-defs";
import { loadSources } from "@/lib/config/sources";
import {
  applySourceScope,
  collectBoardSourceKeys,
} from "@/lib/config/source-scope";
import { isKnownSource, type SourceKey } from "@/lib/sources";
import type { SourceDef } from "@/lib/sources";
import { resolveFkFilterNames } from "@/lib/widgets/engine";
import { buildAvailableFields, type AvailableField } from "@/lib/widgets/fields";
import { widgetQuerySources } from "@/lib/widgets/metric-sources";
import { quickTableBI } from "@/lib/widgets/quick-table/model";
import {
  loadCorrespondences,
  type Correspondence,
} from "@/lib/correspondences";
import {
  createPeriodResolver,
  type PeriodPrefs,
} from "@/lib/widgets/period-resolve";
import {
  applyPeriodToFilters,
  resolvePeriodSelection,
  type DashboardPeriod,
} from "@/lib/widgets/period";
import {
  FF_COL_KEY,
  FF_ROW_KEY,
  PW_COL_KEY,
  PW_ROW_KEY,
  QF_ROW_KEY,
  applyPeriodWindowChoice,
  parseSharedFieldFilter,
  hasQuickValue,
  isPeriodEntry,
  parsePeriodWindowChoice,
  isTaskQuickEntry,
  parseQuickFilterValue,
  quickTaskFilters,
  quickOptionsFilter,
  type QuickFilterValue,
} from "@/lib/widgets/quick-filters";
import { parseViewFilter, viewStateToFilters } from "@/lib/widgets/view-filters";
import {
  collectOperationFilterIds,
  loadOperationScopes,
  translateOperationFilters,
} from "@/lib/config/operation-scope";
import {
  expandResponsibleIds,
  loadResponsibleCanon,
} from "@/lib/config/responsible-canon";
import type {
  DashboardSettings,
  Widget,
  WidgetConfig,
  WidgetFilter,
  WidgetSettings,
} from "@/lib/widgets/types";

const FIELD_DEF_COLS =
  "id, field_key, label, data_type, options, visible_to_roles, editable_by_roles, is_local, show_in_builder, formula, allow_negative, currency_code, currency_mode, show_as_percent, sort_order, applies_to, source_system, source_field_id, write_back";

export interface WidgetScope {
  widget: Widget;
  config: WidgetConfig;
  period: DashboardPeriod | null;
  available: AvailableField[];
  allFields: FieldDefinition[];
  sources: SourceDef[];
  correspondences: Correspondence[];
}

export type WidgetScopeResult =
  | { ok: true; scope: WidgetScope }
  | { ok: false; message: string };

// ============================================================================
// Filtros de visualização de UM widget (assembly ÚNICA, espelho da page):
// filtros rápidos do card (__qf__, com exceção do vendedor e interação do
// filtro de período com o período geral), barra embutida da tabela (?tf_),
// widgets "Filtro por campo" (?ff_ com fallback lastFieldFilters), tradução
// de OPERAÇÃO (operation-scope) e janela de períodos (__pw__ → settings
// efetivos). Usada por loadWidgetScope e pelas actions deferidas (kanban) —
// NUNCA remonte esses filtros à mão em uma action nova.
// ============================================================================

export interface WidgetViewScopeArgs {
  widget: Widget;
  // Todos os widgets do dashboard (p/ localizar os "Filtro por campo").
  widgets: Widget[];
  available: AvailableField[];
  allFields: FieldDefinition[];
  sources: SourceDef[];
  prefSettings: PeriodPrefs;
  // searchParams já no shape da page (valores string | string[]).
  sp: Record<string, string | string[] | undefined>;
  // Resolver de período da MESMA renderização (resolveFieldBySource p/ o mapa
  // por fonte dos campos unificados).
  resolver: Pick<
    ReturnType<typeof createPeriodResolver>,
    "resolveFieldBySource"
  >;
  // Período efetivo do widget JÁ resolvido (periodByWidget) — pode ser anulado
  // aqui quando um filtro rápido de período assume o mesmo campo.
  period: DashboardPeriod | null;
}

export interface WidgetViewScope {
  // Filtros de visualização resolvidos (SEM widget.filters — o chamador
  // decide mesclá-los; a page/loadWidgetScope sempre mesclam).
  filters: WidgetFilter[];
  period: DashboardPeriod | null;
  // settings com a escolha __pw__ aplicada (applyPeriodWindowChoice).
  effSettings: WidgetSettings | undefined;
}

export async function resolveWidgetViewScope(
  supabase: SupabaseClient,
  session: SessionInfo,
  args: WidgetViewScopeArgs
): Promise<WidgetViewScope> {
  const { widget, widgets, available, allFields, sources, prefSettings, sp } =
    args;
  let period = args.period;

  const str = (v: string | string[] | undefined): string =>
    Array.isArray(v) ? (v[0] ?? "") : (v ?? "");

  // Mapa chave→def p/ operandos com escopo de fonte (widgetQuerySources).
  // Sem linhas core (0086): refs custom:<key> nunca apontam p/ coluna núcleo.
  const fieldByKeyAll = new Map(
    allFields.filter((f) => !isCoreDef(f)).map((f) => [f.field_key, f])
  );

  // Fontes de COBERTURA do @period pré-sintetizado (invariante 9): fontes do
  // widget ∪ fontes das métricas EFETIVAS. Tabela Livre guarda as métricas
  // nas colunas BI (settings.quickTable); kanban consulta SÓ a fonte do
  // quadro (settings.kanban.source).
  const coverageSources = (): SourceKey[] => {
    if (widget.visual_type === "kanban") {
      const s = widget.settings?.kanban?.source;
      return s && isKnownSource(s, sources)
        ? [s as SourceKey]
        : ((widget.sources ?? []) as SourceKey[]);
    }
    const qt = widget.visual_type === "tabela_editavel"
      ? widget.settings?.quickTable
      : undefined;
    const metrics = qt
      ? quickTableBI(qt)
          .metricCols.map((c) => c.metric)
          .filter((m): m is NonNullable<typeof m> => Boolean(m))
      : widget.metrics;
    return widgetQuerySources(
      (widget.sources ?? []) as SourceKey[],
      metrics,
      fieldByKeyAll
    );
  };

  const fieldFilterWidgets = widgets.filter(
    (w) => w.visual_type === "filtro_campo"
  );

  // ---- filtros de visualização (espelho do bloco da page) ----
  const viewFilters: WidgetFilter[] = [];

  // Filtros rápidos do card (valores persistidos em dashboard_table_cells).
  const qfEntries = (widget.settings?.quickFilters ?? []).filter((e) => e.field);
  if (qfEntries.length > 0) {
    const { data: qfCells } = await supabase
      .from("dashboard_table_cells")
      .select("col_key, value")
      .eq("widget_id", widget.id)
      .eq("row_key", QF_ROW_KEY);
    const qfValues = new Map<string, QuickFilterValue>();
    for (const c of qfCells ?? []) {
      const v = parseQuickFilterValue(c.value);
      if (v) qfValues.set(c.col_key as string, v);
    }

    // Exceção do vendedor (mesma da page): seleção de responsáveis que exclui
    // os dele vira os dele. Agrupamento (0101): o conjunto cobre o GRUPO
    // (apelidos ∪ principal) — paridade com a auth_responsible_ids do banco.
    const canViewAll = session.permissions.includes("view_all_records");
    let ownResponsibleIds: string[] = [];
    if (!canViewAll && qfEntries.some((e) => e.field === "responsible_id")) {
      const { data: ownResp } = await supabase
        .from("responsibles")
        .select("id")
        .eq("user_id", session.user.id);
      const ownIds = (ownResp ?? []).map((r) => r.id as string);
      ownResponsibleIds =
        ownIds.length > 0
          ? expandResponsibleIds(ownIds, await loadResponsibleCanon(supabase))
          : [];
    }

    for (const entry of qfEntries) {
      const stored = qfValues.get(entry.id) ?? null;
      if (isPeriodEntry(entry, available)) {
        const val = stored?.kind === "period" ? stored : null;
        if (val && hasQuickValue(val)) {
          const p = resolvePeriodSelection(
            { preset: val.preset ?? "", de: val.de ?? "", ate: val.ate ?? "" },
            entry.field
          );
          const pMap =
            p && entry.field.startsWith("unified:")
              ? {
                  ...p,
                  fieldBySource: args.resolver.resolveFieldBySource(
                    entry.field
                  ),
                }
              : p;
          if (period && period.field === entry.field) {
            // Takeover (MESMO campo): o filtro rápido VIRA o período do
            // widget — o engine aplica os bounds por perna e a comparação/
            // closedWeek/metas seguem funcionando. PERIOD_ALL (p = null)
            // segue anulando o período. NÃO pré-sintetiza filtros aqui
            // (seria dupla aplicação de @period).
            period = pMap;
          } else if (pMap) {
            // Cruzamento (campo ≠ período efetivo): pré-sintetizado como
            // antes. Cobertura = fontes do widget ∪ fontes das métricas
            // (mesma regra da page): as pernas por métrica reusam este
            // @period.
            const applied = applyPeriodToFilters(
              viewFilters.splice(0),
              pMap,
              coverageSources(),
              sources
            );
            viewFilters.push(...applied);
          }
        }
        continue;
      }
      // v1.9 (10/10/2026): filtro rápido "Tem tarefa" → `task:` (o engine
      // resolve). Mesma regra da page.
      if (isTaskQuickEntry(entry)) {
        viewFilters.push(...quickTaskFilters(stored));
        continue;
      }
      let vals = stored?.kind === "options" ? stored.values : [];
      if (
        entry.field === "responsible_id" &&
        vals.length > 0 &&
        ownResponsibleIds.length > 0 &&
        !vals.some((v) => ownResponsibleIds.includes(v))
      ) {
        vals = ownResponsibleIds;
      }
      if (vals.length > 0) {
        viewFilters.push(...quickOptionsFilter(entry, vals, available));
      }
    }
  }

  // Barra embutida da tabela (?tf_<id>) — só existe em widgets de Tabela.
  // O `q` entra SEMPRE aqui (mesmo nos widgets de busca client-side): o export
  // e a paginação devem refletir o que o usuário vê filtrado.
  if (widget.visual_type === "tabela") {
    const raw = str(sp[`tf_${widget.id}`]);
    if (raw) {
      viewFilters.push(
        ...viewStateToFilters(parseViewFilter(raw), widget.settings?.searchFields)
      );
    }
  }

  // Widgets "Filtro por campo" (?ff_<id>) que atingem este widget.
  // Valor COMPARTILHADO (settings.valueScope 'all'): fallback vem da célula
  // __ff__/sel de dashboard_table_cells (espelho da page).
  const sharedFfWidgets = fieldFilterWidgets.filter(
    (w) => w.settings?.valueScope === "all"
  );
  const sharedFfById = new Map<string, string>();
  if (sharedFfWidgets.length > 0) {
    const { data: ffCells } = await supabase
      .from("dashboard_table_cells")
      .select("widget_id, value")
      .in(
        "widget_id",
        sharedFfWidgets.map((w) => w.id)
      )
      .eq("row_key", FF_ROW_KEY)
      .eq("col_key", FF_COL_KEY);
    for (const c of ffCells ?? []) {
      const v = parseSharedFieldFilter(c.value);
      if (v) sharedFfById.set(c.widget_id as string, v);
    }
  }
  const sourcesOverlap = (a: string[], b: string[]) => {
    if (a.length === 0 || b.length === 0) return true;
    return a.some((s) => b.includes(s));
  };
  for (const fw of fieldFilterWidgets) {
    // Espelho da page: URL vence; sem parâmetro, reidrata da célula
    // compartilhada (valueScope 'all') ou da preferência do usuário
    // (lastFieldFilters) — export/paginação enxergam o mesmo recorte.
    const raw =
      str(sp[`ff_${fw.id}`]) ||
      (fw.settings?.valueScope === "all"
        ? (sharedFfById.get(fw.id) ?? "")
        : (prefSettings.lastFieldFilters?.[fw.id] ?? ""));
    if (!raw) continue;
    const fs = viewStateToFilters(parseViewFilter(raw), fw.settings?.searchFields);
    if (fs.length === 0) continue;
    const excluded = new Set(fw.settings?.excludedTargets ?? []);
    if (excluded.has(widget.id)) continue;
    const fwSources = (fw.sources ?? []) as string[];
    const isUnifiedFilter = (f: WidgetFilter) =>
      f.field.split("|").some((p) => p.startsWith("unified:"));
    const unified = fs.some(isUnifiedFilter);
    if (
      !unified &&
      !sourcesOverlap(fwSources, (widget.sources ?? []) as string[])
    )
      continue;
    const fwSourceKeys = fwSources.filter((s) =>
      isKnownSource(s, sources)
    ) as SourceKey[];
    const targeted =
      fwSourceKeys.length > 0
        ? fs.map((f) => (isUnifiedFilter(f) ? f : { ...f, sources: fwSourceKeys }))
        : fs;
    viewFilters.push(...targeted);
  }

  // Filtro por NOME em relação (31/07/2026): resolve nome→id ANTES do
  // collect (espelho da page). Depois, filtro de OPERAÇÃO (20/07/2026):
  // mesmo tratamento da page — nunca a coluna derivada records.operation_id;
  // resolve vínculo + perfil (lib/config/operation-scope.ts).
  const namedViewFilters = await resolveFkFilterNames(supabase, viewFilters);
  const opIds = collectOperationFilterIds(namedViewFilters);
  const resolvedViewFilters =
    opIds.length > 0
      ? translateOperationFilters(
          namedViewFilters,
          await loadOperationScopes(supabase, opIds)
        )
      : namedViewFilters;

  // Janela de períodos (settings.periodWindow): a seleção compartilhada do
  // card (célula __pw__) entra nos settings EFETIVOS antes do engine — mesmo
  // resolvido que a page entrega (applyPeriodWindowChoice).
  let effSettings = widget.settings;
  if (widget.settings?.periodWindow) {
    const { data: pwCell } = await supabase
      .from("dashboard_table_cells")
      .select("value")
      .eq("widget_id", widget.id)
      .eq("row_key", PW_ROW_KEY)
      .eq("col_key", PW_COL_KEY)
      .maybeSingle();
    effSettings = applyPeriodWindowChoice(
      widget.settings,
      parsePeriodWindowChoice(pwCell?.value)
    );
  }

  return { filters: resolvedViewFilters, period, effSettings };
}

// ============================================================================
// Bundle de escopo do DASHBOARD (parte compartilhada do loadWidgetScope):
// catálogo/correspondências/prefs/períodos resolvidos UMA vez — a action
// deferida em lote (runDeferredWidgets) reusa o bundle p/ N widgets em vez de
// repetir as consultas por widget. loadWidgetScope = bundle + scopeForWidget.
// ============================================================================

export interface DashboardScopeBundle {
  sp: Record<string, string | string[] | undefined>;
  widgets: Widget[];
  allFields: FieldDefinition[];
  sources: SourceDef[];
  available: AvailableField[];
  correspondences: Correspondence[];
  prefSettings: PeriodPrefs;
  resolver: ReturnType<typeof createPeriodResolver>;
  periodByWidget: Record<string, DashboardPeriod | null>;
}

export type DashboardScopeBundleResult =
  | { ok: true; bundle: DashboardScopeBundle }
  | { ok: false; message: string };

export async function loadWidgetScope(
  supabase: SupabaseClient,
  session: SessionInfo,
  dashboardId: string,
  widgetId: string,
  // window.location.search do cliente — período/aba/filtros são parâmetros de
  // URL, e o escopo os resolve exatamente como a page (resolver único).
  search: string
): Promise<WidgetScopeResult> {
  const loaded = await loadDashboardScopeBundle(
    supabase,
    session,
    dashboardId,
    search
  );
  if (!loaded.ok) return loaded;
  return scopeForWidget(supabase, session, loaded.bundle, widgetId);
}

export async function loadDashboardScopeBundle(
  supabase: SupabaseClient,
  session: SessionInfo,
  dashboardId: string,
  search: string
): Promise<DashboardScopeBundleResult> {
  const sp: Record<string, string | string[] | undefined> = {};
  for (const [k, v] of new URLSearchParams(search ?? "")) {
    const cur = sp[k];
    sp[k] = cur === undefined ? v : Array.isArray(cur) ? [...cur, v] : [cur, v];
  }

  // Org ativa (multi-org): catálogo/correspondências da MESMA org da page —
  // cross-org nem chega aqui (a RLS de dashboards nega o select do board).
  const orgId = await getActiveOrgId();

  const [
    { data: dash },
    { data: widgetsData },
    { data: fieldsData },
    correspondences,
    { data: prefData },
    allSources,
  ] = await Promise.all([
    supabase
      .from("dashboards")
      .select("id, settings")
      .eq("id", dashboardId)
      .maybeSingle(),
    supabase
      .from("widgets")
      .select(
        "id, dashboard_id, title, visual_type, source, sources, split_by_source, dimensions, metrics, filters, settings, grid_position, sort_order"
      )
      .eq("dashboard_id", dashboardId),
    supabase
      .from("field_definitions")
      .select(FIELD_DEF_COLS)
      // Linhas core (0086) entram MESMO ocultas: o olho do /campos é aplicado
      // no merge (buildAvailableFields) — sem a linha, o hardcoded reapareceria.
      .or("show_in_builder.eq.true,source_system.eq.core")
      .order("sort_order", { ascending: true }),
    loadCorrespondences(supabase, orgId),
    supabase
      .from("user_preferences")
      .select("settings")
      .eq("user_id", session.user.id)
      .eq("dashboard_id", dashboardId)
      .maybeSingle(),
    loadSources(supabase, orgId),
  ]);
  if (!dash) return { ok: false, message: "Dashboard não encontrado." };

  const widgets = ((widgetsData ?? []) as Widget[]).map(normalizeLegacyWidget);
  const allFields = (fieldsData ?? []) as FieldDefinition[];
  const dashSettings = (dash.settings ?? {}) as DashboardSettings;
  // Escopo de BASES do board (⋮ → "Bases") — MESMO catálogo efetivo da page
  // (invariante 12): widgets em "todas as bases" enxergam o escopo também nas
  // actions deferidas (Tabela Livre/kanban/export/paginação).
  const sources = applySourceScope(
    allSources,
    dashSettings.sourceScope,
    collectBoardSourceKeys(
      widgets,
      dashSettings,
      new Map(
        allFields.filter((f) => !isCoreDef(f)).map((f) => [f.field_key, f])
      )
    )
  );
  const available = buildAvailableFields(allFields, correspondences, sources);

  // ---- período efetivo do widget (resolver único da page) ----
  const prefSettings = (prefData?.settings ?? {}) as PeriodPrefs;
  const resolver = createPeriodResolver({
    sp,
    available,
    correspondences,
    dashSettings,
    prefSettings,
    sources,
  });
  const dataWidgets = widgets.filter(
    (w) =>
      w.visual_type !== "filtro" &&
      w.visual_type !== "filtro_campo" &&
      w.visual_type !== "forma" &&
      w.visual_type !== "linha_divisoria" &&
      w.visual_type !== "imagem" &&
      // "Base do Dashboard" (0142) é uma GRADE DE EDIÇÃO da Base manual, não
      // um recorte de registros: sem métrica, o RPC recusaria o SELECT vazio.
      w.visual_type !== "base_manual"
  );
  const filterWidgets = widgets.filter((w) => w.visual_type === "filtro");
  const { periodByWidget } = resolver.computeWidgetPeriods(
    dataWidgets,
    filterWidgets
  );

  return {
    ok: true,
    bundle: {
      sp,
      widgets,
      allFields,
      sources,
      available,
      correspondences,
      prefSettings,
      resolver,
      periodByWidget,
    },
  };
}

/**
 * Escopo de UM widget a partir do bundle (parte por-widget do loadWidgetScope
 * — filtros de visualização + __pw__ + config final, mesma assembly da page).
 */
export async function scopeForWidget(
  supabase: SupabaseClient,
  session: SessionInfo,
  bundle: DashboardScopeBundle,
  widgetId: string
): Promise<WidgetScopeResult> {
  const {
    sp,
    widgets,
    allFields,
    sources,
    available,
    correspondences,
    prefSettings,
    resolver,
    periodByWidget,
  } = bundle;
  const widget = widgets.find((w) => w.id === widgetId);
  if (!widget) return { ok: false, message: "Widget não encontrado." };

  // ---- filtros de visualização + __pw__ (assembly única) ----
  const view = await resolveWidgetViewScope(supabase, session, {
    widget,
    widgets,
    available,
    allFields,
    sources,
    prefSettings,
    sp,
    resolver,
    period: periodByWidget[widgetId] ?? null,
  });

  // ---- config final (mesma da page) ----
  const config = {
    source: "records" as const,
    sources: widget.sources ?? [],
    splitBySource: widget.split_by_source ?? false,
    dimensions: widget.dimensions ?? [],
    metrics: widget.metrics ?? [],
    filters: [...(widget.filters ?? []), ...view.filters],
    visual_type: widget.visual_type,
    settings: view.effSettings,
  } as unknown as WidgetConfig;

  return {
    ok: true,
    scope: {
      widget,
      config,
      period: view.period,
      available,
      allFields,
      sources,
      correspondences,
    },
  };
}

/**
 * Escopo de um widget em RASCUNHO (prévia ao vivo do construtor, auditoria UX
 * 28/11/2026 — U4/B2): a MESMA assembly de `scopeForWidget` (período pelo
 * resolver único + filtros de visualização + __pw__), com o rascunho no lugar
 * da linha gravada. Widget novo usa um id que não existe no banco — nada
 * gravado por id (células de filtro) casa com ele, como num widget recém-criado.
 */
export async function scopeForDraftWidget(
  supabase: SupabaseClient,
  session: SessionInfo,
  bundle: DashboardScopeBundle,
  draft: Widget
): Promise<WidgetScopeResult> {
  const filterWidgets = bundle.widgets.filter((w) => w.visual_type === "filtro");
  const { periodByWidget } = bundle.resolver.computeWidgetPeriods(
    [draft],
    filterWidgets
  );
  return scopeForWidget(
    supabase,
    session,
    {
      ...bundle,
      widgets: [...bundle.widgets.filter((w) => w.id !== draft.id), draft],
      periodByWidget: { ...bundle.periodByWidget, ...periodByWidget },
    },
    draft.id
  );
}
