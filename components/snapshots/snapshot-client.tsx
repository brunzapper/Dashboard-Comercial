// Versão: 1.2 | Data: 02/10/2026
// v1.2 (02/10/2026): ESTILO do dashboard (lib/dashboards/style.ts) no link
//   público: mesmas variáveis no contêiner (data-ds) e o mesmo context dos
//   widgets — o retrato sai com a cara do board.
// v1.1 (18/07/2026): fontes por métrica — recordListExtraById repassado ao
//   grid (extras p/ basis de subtotais; ver runRecordListWithExtras).
// Shell do VIEWER PÚBLICO de um snapshot (/s/<token>): título + selo de
// atualização + o grid do dashboard em modo somente-leitura. Reusa o
// DashboardGrid real (com os providers que ele exige — History/Pending —
// inertes aqui: nada edita, nada captura) sob o SnapshotModeProvider, que
// desliga as persistências dos componentes interativos (filtros rápidos na
// URL, calculadora local, Tabela Livre precomputada e read-only).
// Sem cabeçalho do app, sem menu, sem edição, sem barra de período, sem troca
// de abas — o snapshot é UMA aba congelada.
"use client";

import {
  dashboardStyleVars,
  isClassicStyle,
  resolveDashboardStyle,
} from "@/lib/dashboards/style";
import { DashboardStyleProvider } from "@/components/dashboards/dashboard-style-context";
import { useCallback, useMemo, type CSSProperties } from "react";

import type { FieldDefinition, RecordRow } from "@/lib/records/types";
import type { AvailableField } from "@/lib/widgets/fields";
import type {
  CalcWidgetResult,
  DashboardSettings,
  FieldFilterOptions,
  GridPosition,
  Widget,
  WidgetData,
  WidgetLinkTarget,
} from "@/lib/widgets/types";
import type { DateFormat } from "@/lib/widgets/format";
import type { CurrencyRates } from "@/lib/widgets/currency";
import type { WidgetQuickFilters } from "@/lib/widgets/quick-filters";
import type { EntityListRow } from "@/lib/widgets/entity-list";
import type { QuickTableResult } from "@/app/(app)/dashboards/quick-table-actions";
import type { KanbanWidgetResult } from "@/app/(app)/dashboards/kanban-actions";
import {
  dashboardBackgroundCss,
  outerBackgroundCss,
  readableTextColor,
} from "@/lib/widgets/appearance";
import { buildDashboardSnapshot } from "@/lib/widgets/history";
import { focusWidgetWithRetry } from "@/lib/widgets/focus";
import { posOf } from "@/lib/widgets/grid-placement";
import { DashboardGrid } from "@/components/dashboards/dashboard-grid";
import { DashboardHistoryProvider } from "@/components/dashboards/history-context";
import { DashboardPendingProvider } from "@/components/dashboards/pending-context";
import { WidgetFocusProvider } from "@/components/dashboards/focus-context";
import { SnapshotModeProvider } from "./snapshot-mode";

// "Atualizado em 15/07/2026 14:30" no fuso de Brasília.
const REFRESH_FMT = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  dateStyle: "short",
  timeStyle: "short",
});

export function SnapshotClient({
  snapshotName,
  dashboardName,
  tabName,
  periodLabel,
  lastRefreshedAt,
  dashboardId,
  widgets,
  dataById,
  recordListById,
  recordListExtraById = {},
  entityListById,
  calcById,
  calcVarsById,
  noteById,
  calcExprById,
  tableCellsById,
  quickTableResults,
  kanbanResults,
  fields,
  fkLabels,
  respCanon = {},
  available,
  settings,
  orgStyleKey = null,
  activeTabId,
  dateFormat,
  currencyRates,
  conversionPeriodById,
  filterOptionsById,
  quickFiltersById,
  imageBase,
}: {
  // Base das imagens enviadas no link público: /s/<token>/img.
  imageBase?: string;
  snapshotName: string;
  dashboardName: string;
  tabName: string;
  // Rótulo do período congelado (0059), ex.: "Este ano · Data Reunião".
  // Ausente = snapshot sem filtro de período (todo o período).
  periodLabel?: string;
  lastRefreshedAt: string | null;
  dashboardId: string;
  widgets: Widget[];
  dataById: Record<string, WidgetData>;
  recordListById: Record<string, RecordRow[]>;
  // Registros EXTRAS por widget (fontes de Metric.sources fora das do widget):
  // só basis dos subtotais da tabela de registros (nunca linhas).
  recordListExtraById?: Record<string, RecordRow[]>;
  entityListById: Record<string, EntityListRow[]>;
  calcById: Record<string, CalcWidgetResult>;
  calcVarsById: Record<string, Record<string, CalcWidgetResult>>;
  noteById: Record<string, CalcWidgetResult[]>;
  calcExprById: Record<string, string>;
  tableCellsById: Record<
    string,
    { row_key: string; col_key: string; value: number | string | null }[]
  >;
  quickTableResults: Record<string, QuickTableResult>;
  // Quadros kanban precomputados (modo registros; read-only no snapshot).
  kanbanResults?: Record<string, KanbanWidgetResult>;
  fields: FieldDefinition[];
  fkLabels: Record<string, string>;
  // Agrupamento de responsáveis (0101): apelido → principal.
  respCanon?: Record<string, string>;
  available: AvailableField[];
  settings: DashboardSettings;
  /** v1.2: estilo padrão da org do dashboard (null = Clássico). */
  orgStyleKey?: string | null;
  activeTabId: string;
  dateFormat?: DateFormat;
  currencyRates: CurrencyRates;
  conversionPeriodById: Record<string, { year: number; quarter: number }>;
  filterOptionsById?: Record<string, FieldFilterOptions>;
  quickFiltersById?: Record<string, WidgetQuickFilters>;
}) {
  const backgroundCss = dashboardBackgroundCss(settings.background);
  // v1.2: estilo efetivo (board ?? org ?? Clássico).
  const boardStyle = useMemo(
    () => resolveDashboardStyle(settings.style, orgStyleKey),
    [settings.style, orgStyleKey]
  );
  const styled = !isClassicStyle(boardStyle);
  const styleVars = useMemo(() => dashboardStyleVars(boardStyle), [boardStyle]);
  // Superfície EXTERNA (12/09/2026): aqui não há AppShell, então o wrapper da
  // própria página recebe a cor — e a de texto derivada, senão o título e os
  // selos herdariam --foreground e sumiriam sobre um fundo escuro.
  const outerCss =
    outerBackgroundCss(settings.outerBackground, settings.background) ??
    (styled ? boardStyle.colors?.page : undefined);
  const outerText = readableTextColor(outerCss);

  // Layout estático (nada é arrastável): posições base direto dos widgets.
  const layoutById = useMemo(() => {
    const out: Record<string, GridPosition> = {};
    widgets.forEach((w, i) => {
      out[w.id] = posOf(w, i);
    });
    return out;
  }, [widgets]);
  const applyLayoutPatch = useCallback(() => {}, []);

  // Seed inerte do histórico (o grid consome o hook incondicionalmente; sem
  // edição, nada é capturado nem restaurado).
  const historySeed = useMemo(
    () => buildDashboardSnapshot(dashboardName, settings, widgets, []),
    [dashboardName, settings, widgets]
  );

  // Atalhos de forma/nota: só dentro do próprio snapshot (outros dashboards
  // e widgets fora da aba congelada viram no-op).
  const focus = useCallback(
    (t: WidgetLinkTarget) => {
      if (t.dashboardId && t.dashboardId !== dashboardId) return;
      if (!widgets.some((w) => w.id === t.widgetId)) return;
      focusWidgetWithRetry(t.widgetId);
    },
    [dashboardId, widgets]
  );

  // Conectores congelados: a camada só desenha quando recebe saveConnectors;
  // fora do modo edição ela é somente-leitura, então um no-op basta.
  const saveConnectorsNoop = useCallback(() => {}, []);

  const refreshedLabel = lastRefreshedAt
    ? REFRESH_FMT.format(new Date(lastRefreshedAt))
    : null;

  return (
    <SnapshotModeProvider
      value={{ snapshot: true, quickTableResults, kanbanResults, imageBase }}
    >
      <DashboardHistoryProvider dashboardId={dashboardId} seed={historySeed}>
        {/* Largura total (sem max-width): o snapshot não tem sidebar e deve
            ocupar a tela inteira, como o <main> do app autenticado (p-6). */}
        {/* A superfície externa pinta só o FUNDO aqui. A cor de texto vai no
            cabeçalho (data-board-chrome), NUNCA neste wrapper: ele contém o
            grid, e a regra de texto secundário de globals.css alcança
            descendentes — recoloriria rótulo de gráfico, eixo e tabela. */}
        <div
          className="flex w-full flex-col gap-4 p-4 md:p-6"
          data-ds={styled ? boardStyle.key : undefined}
          data-ds-outer={styled && !settings.outerBackground ? "" : undefined}
          style={
            outerCss || styled
              ? ({
                  ...(styled ? styleVars : {}),
                  ...(outerCss ? { background: outerCss } : {}),
                } as CSSProperties)
              : undefined
          }
        >
          <div
            data-board-chrome
            className="flex flex-wrap items-baseline justify-between gap-2"
            style={
              outerText
                ? ({
                    color: outerText,
                    "--app-surface-muted": `color-mix(in oklch, ${outerText} 72%, transparent)`,
                  } as CSSProperties)
                : undefined
            }
          >
            <div className="flex min-w-0 flex-col">
              <h1 className="truncate text-2xl font-semibold">{snapshotName}</h1>
              <p className="text-muted-foreground truncate text-sm">
                {dashboardName}
                {tabName ? ` — ${tabName}` : ""}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-1.5">
              {periodLabel ? (
                <span className="text-muted-foreground rounded-full border px-3 py-1 text-xs">
                  Período: {periodLabel}
                </span>
              ) : null}
              {refreshedLabel ? (
                <span className="text-muted-foreground rounded-full border px-3 py-1 text-xs">
                  Atualizado em {refreshedLabel}
                </span>
              ) : null}
            </div>
          </div>

          <DashboardPendingProvider>
            <div
              className={backgroundCss ? "rounded-lg p-3" : undefined}
              style={backgroundCss ? { background: backgroundCss } : undefined}
            >
              <DashboardStyleProvider value={boardStyle}>
              <WidgetFocusProvider focus={focus}>
                <DashboardGrid
                  widgets={widgets}
                  dataById={dataById}
                  recordListById={recordListById}
                  recordListExtraById={recordListExtraById}
                  entityListById={entityListById}
                  calcById={calcById}
                  calcVarsById={calcVarsById}
                  noteById={noteById}
                  calcExprById={calcExprById}
                  tableCellsById={tableCellsById}
                  fields={fields}
                  fkLabels={fkLabels}
                  respCanon={respCanon}
                  responsibleOptions={[]}
                  userRoles={[]}
                  canEditValues={false}
                  available={available}
                  availableForBuilder={available}
                  dashboardId={dashboardId}
                  dateFormat={dateFormat}
                  settings={settings}
                  tabs={settings.tabs}
                  activeTabId={activeTabId}
                  canEdit={false}
                  canManageFields={false}
                  currencyRates={currencyRates}
                  conversionPeriodById={conversionPeriodById}
                  editMode={false}
                  filterOptionsById={filterOptionsById}
                  quickFiltersById={quickFiltersById}
                  layoutById={layoutById}
                  applyLayoutPatch={applyLayoutPatch}
                  connectors={settings.connectors ?? []}
                  saveConnectors={saveConnectorsNoop}
                />
              </WidgetFocusProvider>
              </DashboardStyleProvider>
            </div>
          </DashboardPendingProvider>
        </div>
      </DashboardHistoryProvider>
    </SnapshotModeProvider>
  );
}
