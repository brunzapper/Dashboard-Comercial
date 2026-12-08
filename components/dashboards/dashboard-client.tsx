// Versão: 3.9 | Data: 10/10/2026
// v3.9 (10/10/2026): barra de local: o board PUBLICA o próprio nome
//   (usePublishLocationTitle) e o cabeçalho perde o pr-8 do sino flutuante.
// v3.8 (02/10/2026): (a) o fundo PRÓPRIO da aba vale também fora da
//   apresentação (innerSurfaceCss) — a capa escura ficava com o texto claro
//   sobre o papel do board; (b) "Exportar PDF" pelo menu ⋮: o MESMO caminho do
//   Apresentar (tela cheia, fit, pré-render) com a intenção "export" — imprime
//   ao ficar pronto e sai no fim da impressão, sem barra; (c) textos do
//   esqueleto de slide com {=…} chegam resolvidos da page (slideTextById).
// v3.7 (02/10/2026): ESQUELETO DE SLIDE (SlideFrame: kicker/data no topo,
//   headline, rodapé com fonte e nº — o grid recebe a altura que sobra; fora da
//   apresentação, kicker + headline acima do grid), AVISO DE TRANSBORDO no modo
//   edição de board em palco e as camadas de slide marcadas p/ a impressão em
//   PDF.
// Versão: 3.6 | Data: 02/10/2026
// v3.6 (02/10/2026): ESTILO DO DASHBOARD (lib/dashboards/style.ts). O estilo
//   efetivo (board ?? padrão da org ?? Clássico) entra como variáveis CSS no
//   CONTÊINER do board (data-ds) e como context (DashboardStyleProvider) para
//   as decisões estruturais dos widgets. Num estilo não-Clássico sem fundo
//   externo escolhido, a janela assume o papel da página do estilo. O sinal
//   "apresentando" ganhou context próprio (PresentingProvider) — separado de
//   hideWidgetMenus, que também liga na tela cheia.
// Versão: 3.5 | Data: 01/10/2026
// v3.5 (01/10/2026): modo Apresentar v2. (a) PRÉ-RENDER: ao pedir, TODOS os
//   slides montam de uma vez (um DashboardGrid por aba; os que não estão na
//   tela ficam invisíveis, mas medidos e vivos) atrás da tela "Preparando…", e
//   a apresentação só começa quando o lote do engine chegou e cada widget de
//   fetch próprio avisou que tem dado (`useWarmupReady`). Passar de página é
//   trocar a camada visível — nada é buscado nem desenhado naquele instante. A
//   ordem de montagem é `warmupOrder` (o atual, depois os seguintes): as
//   actions de um cliente rodam uma de cada vez. (b) AJUSTE À TELA: o grid
//   recebe a altura útil (`fitHeight`) e estica a linha para o slide ocupá-la.
//   (c) apresentando, sem barra de período e sem o ⋮ dos widgets (este também
//   some no modo tela cheia). (d) "Apresentar" saiu do cabeçalho para o menu ⋮
//   do dashboard, abaixo de "Modo tela cheia" — e quem não edita ganhou esse
//   menu, reduzido às duas entradas de exibição.
// v3.4 (01/10/2026): modo APRESENTAR — cada aba vira um slide em tela cheia,
//   painel vivo, teclado e barra flutuante (presentation-mode.tsx; regra pura
//   em lib/dashboards/presentation.ts). A troca de slide é a MESMA troca de
//   aba (`selectTabSafe`). Entrar desliga a edição; o laser segue disponível.
//   `settings.presentation.hiddenTabs` deixa abas de trabalho fora.
// v3.3 (12/09/2026): botão de VOLTAR no topo do board — e a superfície EXTERNA deixou de vazar para dentro dos
//   widgets. O marcador data-board-chrome estava na RAIZ do painel — ou seja,
//   envolvia o grid —, e a regra de texto secundário de globals.css alcança
//   descendentes: todo rótulo de gráfico, eixo e célula de tabela era
//   recolorido. Agora são dois wrappers que excluem o grid (cabeçalho+abas e
//   barra de período+aviso), e o <main> pinta só o FUNDO.
// v3.2 (12/09/2026): o tema do dashboard passou a ter DUAS superfícies. A
//   INTERNA é a de sempre (a caixa do grid, settings.background). A EXTERNA
//   (settings.outerBackground) pinta o entorno — cabeçalho, abas, barra de
//   período e a janela da página —, que antes ficava sempre no tema do
//   sistema: escolher um fundo escuro deixava o board flutuando num
//   retângulo claro. O modo "same" herda a interna, e é o que permite definir
//   as duas em conjunto ou separadamente. A cor de texto é DERIVADA
//   (readableTextColor): sem isso o título e a barra de período herdariam
//   --foreground e sumiriam sobre uma cor escura. O <main> é pintado pelo
//   AppChromeContext (o padding é dele), e a publicação é LIMPA no desmonte —
//   sair do dashboard devolve a janela ao tema do sistema.
// v3.1 (11/09/2026): o painel hospeda o dock das sugestões da IA
// (AiSuggestionsProvider + AiSuggestionsDock). Ver o módulo do contexto: a
// conversa precisa sobreviver ao widget Tree que a abriu.
// Versão: 3.0 | Data: 08/09/2026
// v3.0 (08/09/2026): atualização automática SILENCIOSA. O refetch do lote de
//   engine disparado pelo EVENT BUS (realtime → sync do Bitrix, que roda a
//   cada minuto; ou mutação em outra tela) não acende mais engineLoading — e
//   portanto não pinta o overlay "Atualizando…" sobre TODOS os gráficos de
//   quem está só apresentando/analisando (parecia defeito do sistema). A
//   ORIGEM decide: useRefetchOrigin(engineScopeKey) — 1ª carga e mudança de
//   escopo (período/filtro/__qf__/__pw__/config) seguem com feedback visível.
//   Payload de fundo idêntico ao que está em tela nem re-renderiza
//   (enginePayloadRef), e o disparo de fundo coalesce em BUS_REFETCH_DELAY_MS.
// v2.9 (03/08/2026): Ponteiro Laser — estado efêmero laserMode (ativado pelo
//   menu do clique-direito sobre um widget, no grid); ligar a edição desliga
//   o laser (efeito) e ativar o laser sai da edição (handleLaserChange);
//   toggleEditMode alimenta o item "Editar layout" do mesmo menu; laserColor
//   (Configurações → Tema) desce da page ao grid.
// v2.8 (03/08/2026): boardWidgets={widgets} (TODAS as abas) no DashboardGrid
//   e no builder da toolbar — listas "Aplicar a" dos filtros globais ao board.
// v2.7 (26/07/2026): engine deferido — busca em LOTE dos widgets de engine
//   (runDeferredWidgets; deferredEngineIds + fingerprint deferredScopeById +
//   event bus como gatilhos; stale-while-refetch) e mescla nos mapas
//   dataById/calcById/calcVarsById/noteById antes do grid.
// v2.6 (26/07/2026): repassa recordListWindowTotalById (janela incremental
//   do modo lista full-fetch; record-list v2.0) page → grid.
// Shell do dashboard: cabeçalho + alternar modo de edição + adicionar widget +
// barra de período global + o grid. Recebe tudo já serializável (widgets +
// dados pré-computados).
// v2.5 (18/07/2026): fontes por métrica — recordListExtraById repassado ao
//   grid (extras p/ basis de subtotais; ver runRecordListWithExtras).
// v2.4 (17/07/2026): modo Posicionar — beginPlacement pré-cria o widget
//   ({revalidate:false} + refresh em segundo plano) enquanto o usuário mira; o
//   clique no canvas define a posição (patch sticky + saveLayout); Esc/troca
//   de aba caem no fallback. stickyLayout protege a posição escolhida do
//   reseed de um refresh em voo. Inserir ▸ tipo com autoEdit (abre o editor do
//   widget novo); appendPending extraído do quickCreateWidget.
// v2.3 (15/07/2026): Tabela Livre — estado drawQuick (desenhar para criar,
//   armado pelo builder via onRequestDraw; onDrawDone cria o widget com o
//   retângulo desenhado) e fio de tableCellsById até o grid.
// v2.2 (15/07/2026): widgets calculadora/nota/forma — focusWidget (atalhos:
//   troca aba/dashboard e centraliza o alvo, WidgetFocusProvider), estado
//   otimista de conectores (settings.connectors) + modo "Conectar", e repasse
//   de calcVarsById/noteById/calcExprById ao grid.
// v2.1 (15/07/2026): estado otimista de layout
// (layoutById) — fonte de verdade das posições entre um saveLayout (que não
// revalida) e o próximo refresh real; aba ativa persistida na URL (?tab=).
// v2.0 (09/07/2026): barra de período editável/removível e filtro como widget
// (siblings ao builder).
"use client";

import { PreviewRecorder } from "./preview-recorder";

import { RecordFocusProvider } from "./record-focus-context";
import { AiSuggestionsProvider } from "./ai-suggestions-context";
import { AiSuggestionsDock } from "./ai-suggestions-dock";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
} from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  ChevronDown,
  Clock,
  Pencil,
  Plus,
  Redo2,
  Spline,
  Undo2,
  Wand2,
  TriangleAlert,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { BackLink } from "@/components/ui/back-link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import type { FieldDefinition, RecordRow } from "@/lib/records/types";
import {
  runDeferredWidgets,
  type DeferredWidgetsPayload,
} from "@/app/(app)/dashboards/deferred-widget-actions";
import {
  BUS_REFETCH_DELAY_MS,
  useRefetchOrigin,
} from "@/lib/feedback/use-refetch-origin";
import { useDataChanged } from "@/lib/tasks/events";
import type { AvailableField } from "@/lib/widgets/fields";
import {
  effectivePeriodBar,
  type EffectivePeriodBar,
  type PeriodScope,
  type PeriodSelection,
} from "@/lib/widgets/period";
import type {
  CalcWidgetResult,
  Connector,
  DashboardSettings,
  FieldFilterOptions,
  GridPosition,
  ShapeLine,
  Widget,
  WidgetData,
  WidgetLinkTarget,
} from "@/lib/widgets/types";
import { posOf } from "@/lib/widgets/grid-placement";
import { BASE_COLS } from "@/lib/widgets/grid-space";
import { isLineShapeWidget } from "@/lib/widgets/lines";
import { focusWidgetWithRetry } from "@/lib/widgets/focus";
import type { DateFormat } from "@/lib/widgets/format";
import type { CurrencyRates } from "@/lib/widgets/currency";
import type { WidgetQuickFilters } from "@/lib/widgets/quick-filters";
import type { WidgetPeriodWindowState } from "./period-window-control";
import type { EntityListRow } from "@/lib/widgets/entity-list";
import {
  dashboardBackgroundCss,
  outerBackgroundCss,
  readableTextColor,
} from "@/lib/widgets/appearance";
import type { DashboardSnapshot } from "@/lib/widgets/history";
import {
  dashboardStyleVars,
  isClassicStyle,
  resolveDashboardStyle,
} from "@/lib/dashboards/style";

import { DashboardStyleProvider } from "./dashboard-style-context";
import { SlideFrame } from "./slide-frame";
import { PresentingProvider } from "./presenting-context";
import {
  createWidget,
  renameDashboard,
  saveLayout,
  updateDashboardSettings,
  type WidgetInput,
} from "@/app/(app)/dashboards/actions";
import { defaultQuickTable } from "@/lib/widgets/quick-table/model";
import { DashboardGrid } from "./dashboard-grid";
import type { ResponsibleOption } from "./charts/record-list-table";
import { DashboardMenu } from "./dashboard-menu";
import { AiEditPanel, type AiEditPanelHandle } from "./ai-edit-panel";
import type { SnapshotPeriodCapture } from "./snapshots-panel";
import { DashboardTabs } from "./dashboard-tabs";
import { cn } from "@/lib/utils";
import { PresentationBar, printSlides, usePresentationMode } from "./presentation-mode";
import {
  STAGE_H,
  STAGE_PAD_X,
  STAGE_PAD_Y,
  STAGE_W,
  effectivePresentation,
  slideFrameContent,
  slideFrameHeight,
  slideOverflows,
  slideTabIds,
  stageScale,
  stepSlide,
  warmupOrder,
  warmupState,
} from "@/lib/dashboards/presentation";
import {
  PresentationWarmupOverlay,
  PresentationWarmupProvider,
} from "./presentation-warmup";
import { useAppChromeOptional } from "@/components/layout/app-shell";
import {
  DashboardHistoryProvider,
  useDashboardHistory,
} from "./history-context";
import { DashboardPendingProvider } from "./pending-context";
import { WidgetFocusProvider } from "./focus-context";
import { PeriodFilter } from "./period-filter";
import { WidgetBuilder } from "./widget-builder";
import { usePublishLocationTitle } from "@/components/layout/location-title-context";

// Id determinístico da aba sintética que abriga os widgets SEM etiqueta
// (settings.tab ausente) durante a reconstrução. Constante (não uuid) para não
// colidir com abas reais e manter o resync (seedKey) estável entre renders.
const RECOVERED_FIRST_TAB_ID = "__recovered_tab_1__";

// Reconstrói a lista de abas a partir dos widgets quando `settings.tabs` foi
// perdido (ex.: sobrescrito por uma gravação parcial de settings). Cada widget
// guarda a aba em `settings.tab`; widgets SEM `tab` herdam a 1ª aba (ver
// `widgetTab`: undefined → firstTabId). No fluxo comum "adicionei a 2ª aba num
// dashboard já cheio", os widgets da 1ª aba ficam sem etiqueta e só os da 2ª são
// etiquetados — por isso os sem-etiqueta viram uma 1ª aba sintética própria,
// senão duas abas colapsariam em uma. Nomes/cores originais não são recuperáveis
// (viviam só em settings.tabs) → nomes padrão "Aba N". Sem nenhum id explícito
// (tela única), devolve [] — nada é reconstruído.
function rebuildTabsFromWidgets(
  widgets: Widget[]
): NonNullable<DashboardSettings["tabs"]> {
  const explicit: string[] = [];
  let hasUntagged = false;
  for (const w of widgets) {
    const t = w.settings?.tab;
    if (t) {
      if (!explicit.includes(t)) explicit.push(t);
    } else {
      hasUntagged = true;
    }
  }
  if (explicit.length === 0) return []; // nunca teve abas (tela única)
  const ids = hasUntagged ? [RECOVERED_FIRST_TAB_ID, ...explicit] : explicit;
  return ids.map((id, i) => ({ id, name: `Aba ${i + 1}` }));
}

export function DashboardClient({
  previewCapture,
  dashboardId,
  dashboardName,
  historySeed,
  widgets,
  dataById,
  recordListById,
  recordListExtraById = {},
  recordListTotalById,
  recordListWindowTotalById = {},
  entityListById,
  calcById,
  calcVarsById = {},
  noteById = {},
  calcExprById = {},
  tableCellsById = {},
  fields,
  fkLabels,
  respCanon = {},
  responsibleOptions,
  userRoles,
  canEditValues,
  available,
  availableForBuilder,
  canEdit,
  canManageFields = false,
  canAiEdit = false,
  aiEdit = null,
  currencyOptions,
  currencyRates = {},
  conversionPeriodById = {},
  settings,
  dateFormat,
  periodBar,
  periodScope,
  periodBarByTab,
  periodDefaultsByTab,
  periodDefaultFieldByTab,
  filterOptionsById,
  fieldFilterSeedById,
  quickFiltersById,
  periodWindowById,
  deferredScopeById,
  deferredEngineIds,
  initialTabId,
  focusWidgetId,
  laserColor,
  orgStyleKey = null,
  slideTextById,
}: {
  previewCapture?: { scope: string };
  dashboardId: string;
  dashboardName: string;
  historySeed: DashboardSnapshot;
  widgets: Widget[];
  dataById: Record<string, WidgetData>;
  recordListById: Record<string, RecordRow[]>;
  // Registros EXTRAS por widget (fontes de Metric.sources fora das do widget):
  // só basis dos subtotais da tabela de registros (nunca linhas).
  recordListExtraById?: Record<string, RecordRow[]>;
  // Total dos widgets-lista paginados no servidor (chave ausente = full fetch).
  recordListTotalById: Record<string, number>;
  // Janela incremental do full fetch (record-list v2.0): total do recorte
  // quando a 1ª carga foi truncada (ausente = conjunto completo).
  recordListWindowTotalById?: Record<string, number>;
  entityListById: Record<string, EntityListRow[]>;
  calcById: Record<string, CalcWidgetResult>;
  // Calculadora: valores das variáveis por widget ({ widgetId: { varId: r } }).
  calcVarsById?: Record<string, Record<string, CalcWidgetResult>>;
  // Nota: resultados das expressões {=…} por widget, na ordem do texto.
  noteById?: Record<string, CalcWidgetResult[]>;
  // Calculadora: expressão compartilhada corrente (row __calc__).
  calcExprById?: Record<string, string>;
  // Tabela Livre: células digitadas por widget (rows não reservadas).
  tableCellsById?: Record<
    string,
    { row_key: string; col_key: string; value: number | string | null }[]
  >;
  fields: FieldDefinition[];
  fkLabels: Record<string, string>;
  // Agrupamento de responsáveis (0101): apelido → principal (grupos das
  // tabelas de registros fundem no principal).
  respCanon?: Record<string, string>;
  responsibleOptions?: ResponsibleOption[];
  userRoles: string[];
  canEditValues: boolean;
  available: AvailableField[];
  // Lista de campos para os SELETORES de edição (construtor de widgets, barra de
  // período): já filtrada pelo ACL por papel (visible_to_roles) na page. Pode
  // ser mais curta que `available`, que é a lista COMPLETA usada na renderização.
  availableForBuilder: AvailableField[];
  canEdit: boolean;
  canManageFields?: boolean;
  // Painel "Editar com IA" (dono/admin + create_dashboards; page decide) e a
  // config pública do provedor da org do board (null = não configurado).
  canAiEdit?: boolean;
  aiEdit?: { provider: string; model: string; hasKey: boolean } | null;
  currencyOptions?: { value: string; label: string }[];
  currencyRates?: CurrencyRates;
  conversionPeriodById?: Record<string, { year: number; quarter: number }>;
  settings: DashboardSettings;
  dateFormat?: DateFormat;
  periodBar?: DashboardSettings["periodBar"];
  periodScope?: PeriodScope;
  // Config EFETIVA da barra por bucket (herança de periodBar.byTab já
  // resolvida no servidor). Fallback local p/ buckets fora do mapa.
  periodBarByTab?: Record<string, EffectivePeriodBar>;
  periodDefaultsByTab?: Record<string, PeriodSelection>;
  periodDefaultFieldByTab?: Record<string, string>;
  filterOptionsById?: Record<string, FieldFilterOptions>;
  // Seed dos controles "Filtro por campo" quando a URL não traz o ff_: valor
  // salvo do usuário (lastFieldFilters). URL sempre vence.
  fieldFilterSeedById?: Record<string, string>;
  quickFiltersById?: Record<string, WidgetQuickFilters>;
  // Janela de períodos (settings.periodWindow) resolvida no servidor: estado
  // efetivo do dropdown do card (seleção compartilhada __pw__ ?? default).
  periodWindowById?: Record<string, WidgetPeriodWindowState>;
  // Fingerprint do escopo efetivo dos widgets DEFERIDOS (Tabela Livre/kanban/
  // engine), computado na page: muda → o widget re-busca (cobre filtros
  // persistidos no banco, que não passam pela URL). Ausente no snapshot.
  deferredScopeById?: Record<string, string>;
  // Widgets de ENGINE deferidos (26/07/2026): a page NÃO os computou — este
  // client os busca em LOTE via runDeferredWidgets e mescla nos mapas.
  deferredEngineIds?: string[];
  // Aba vinda da URL (?tab=), para restaurar a aba ativa ao recarregar. Chega
  // crua da page (sem validação) — validada aqui contra as abas efetivas.
  initialTabId?: string;
  // Widget a focar ao montar (?focus= — atalho vindo de outro dashboard). A
  // page já entrega initialTabId apontando para a aba do alvo.
  focusWidgetId?: string;
  // Cor do Ponteiro Laser (Configurações → Tema; resolveLaserColor na page).
  laserColor?: string;
  // v3.6: estilo padrão dos dashboards da org (null = Clássico).
  orgStyleKey?: string | null;
  /** v3.8: headline/kicker com {=…} já resolvidos, por aba (page). */
  slideTextById?: Record<string, { headline?: string; kicker?: string }>;
}) {
  const [editMode, setEditMode] = useState(false);
  // Modo "Conectar" (criar linhas entre widgets); só faz sentido em editMode.
  const [connectMode, setConnectMode] = useState(false);
  // Ponteiro Laser (modo apresentação): estado EFÊMERO — nunca persiste.
  // Ativado pelo menu do clique-direito sobre um widget (dashboard-grid).
  const [laserMode, setLaserMode] = useState(false);
  // Ligar a edição desliga o laser — cobre TODAS as entradas em editMode
  // (botão do topo, dropdown Manual/IA e o item do próprio menu).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (editMode) setLaserMode(false);
  }, [editMode]);
  // Espelho da regra acima: ativar o laser sai do modo edição.
  const handleLaserChange = useCallback((on: boolean) => {
    setLaserMode(on);
    if (on) {
      setEditMode(false);
      setConnectMode(false);
    }
  }, []);
  // "Editar layout"/"Concluir edição" do menu de contexto — mesmo efeito do
  // botão do topo (liga E desliga; conectar sempre reseta).
  const toggleEditMode = useCallback(() => {
    setEditMode((v) => !v);
    setConnectMode(false);
  }, []);

  // ---- widgets de ENGINE deferidos (26/07/2026) ----
  // A page não computa gráficos/KPIs/cards/…: este client busca TODOS em uma
  // única action (runDeferredWidgets) após o mount, com stale-while-refetch
  // (dados antigos ficam em tela sob o overlay "Atualizando…"). Re-busca
  // quando o fingerprint dos escopos muda (período/filtros/__pw__ efetivos —
  // inclusive persistidos no banco: a revalidação re-renderiza o RSC e a prop
  // nova re-dispara) ou quando um registro muda (event bus, paridade com
  // Tabela Livre/kanban).
  // v3.0 (08/09/2026): o overlay "Atualizando…" ficou restrito ao refetch
  // causado pelo USUÁRIO (useRefetchOrigin). O tick do event bus é SILENCIOSO
  // — ele chega do realtime a cada rodada do sync do Bitrix (pg-cron a cada
  // MINUTO), e acender o overlay sobre TODOS os gráficos de quem só está
  // apresentando/analisando parecia defeito do sistema.
  const engineIds = useMemo(
    () => deferredEngineIds ?? [],
    [deferredEngineIds]
  );
  const engineScopeKey = useMemo(
    () =>
      JSON.stringify(
        engineIds.map((id) => [id, deferredScopeById?.[id] ?? ""])
      ),
    [engineIds, deferredScopeById]
  );
  const [engineData, setEngineData] = useState<DeferredWidgetsPayload | null>(
    null
  );
  const [engineLoading, setEngineLoading] = useState(engineIds.length > 0);
  const [engineTick, setEngineTick] = useState(0);
  useDataChanged((d) => {
    // "goal" (08/12/2026): meta gravada pela grade mês a mês — a comparação
    // com meta dos gráficos lê `goals` ao vivo.
    if (d.kind === "record" || d.kind === "goal") setEngineTick((t) => t + 1);
  });
  // Origem do refetch: escopo mudou (usuário) × só o tick do bus (fundo).
  const engineOriginOf = useRefetchOrigin(engineScopeKey);
  // Último payload APLICADO, serializado: um refetch de fundo que devolve o
  // mesmo conteúdo não re-renderiza os gráficos (caso comum — o sync mexeu em
  // registros fora do recorte do dashboard).
  const enginePayloadRef = useRef<string | null>(null);
  // Uma rodada VISÍVEL cancelada por um tick do bus segue visível: sem isto o
  // overlay do usuário ficaria aceso para sempre (a rodada de fundo que a
  // substituiu não o apagaria).
  const engineVisibleRef = useRef(engineIds.length > 0);
  useEffect(() => {
    if (engineIds.length === 0) return;
    if (engineOriginOf()) engineVisibleRef.current = true;
    const userCaused = engineVisibleRef.current;
    let cancelled = false;
    // Atraso curto p/ o usuário (coalesce navegação rápida de período/filtros)
    // e longo no fundo (coalesce a rajada de eventos de uma rodada de sync).
    const timer = setTimeout(() => {
      if (userCaused) setEngineLoading(true);
      // A URL é lida NA CHAMADA (não é dep): quem re-dispara é o
      // engineScopeKey (fingerprint do escopo efetivo computado pela page).
      void runDeferredWidgets(
        dashboardId,
        engineIds,
        window.location.search
      ).then((res) => {
        if (cancelled) return;
        if (res.ok) {
          const json = JSON.stringify(res);
          if (json !== enginePayloadRef.current) {
            enginePayloadRef.current = json;
            setEngineData(res);
          }
        }
        engineVisibleRef.current = false;
        setEngineLoading(false);
      });
    }, userCaused ? 60 : BUS_REFETCH_DELAY_MS);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
    // engineIds está resumido no engineScopeKey (id + fingerprint por id).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dashboardId, engineScopeKey, engineTick, engineOriginOf]);
  const effDataById = useMemo(
    () => (engineData ? { ...dataById, ...engineData.dataById } : dataById),
    [dataById, engineData]
  );
  const effCalcById = useMemo(
    () => (engineData ? { ...calcById, ...engineData.calcById } : calcById),
    [calcById, engineData]
  );
  const effCalcVarsById = useMemo(
    () =>
      engineData ? { ...calcVarsById, ...engineData.calcVarsById } : calcVarsById,
    [calcVarsById, engineData]
  );
  const effNoteById = useMemo(
    () => (engineData ? { ...noteById, ...engineData.noteById } : noteById),
    [noteById, engineData]
  );
  // Ids sob overlay "Atualizando…": todos os deferidos enquanto o lote roda.
  const enginePendingIds = useMemo(
    () => (engineLoading ? new Set(engineIds) : undefined),
    [engineLoading, engineIds]
  );
  // Handle do painel "Editar com IA": aberto pelo item do dropdown "Editar"
  // (o painel fica montado com o trigger próprio escondido).
  const aiPanelRef = useRef<AiEditPanelHandle | null>(null);
  // Modo "desenhar para criar" (Tabela Livre): armado pelo builder; o título
  // digitado lá viaja junto. O retângulo desenhado dimensiona widget E tabela.
  const [drawQuick, setDrawQuick] = useState<{ title: string | null } | null>(
    null
  );
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  // v3.6: estilo efetivo do board e as variáveis dele (Clássico ⇒ {}).
  const boardStyle = useMemo(
    () => resolveDashboardStyle(settings.style, orgStyleKey),
    [settings.style, orgStyleKey]
  );
  const styleVars = useMemo(() => dashboardStyleVars(boardStyle), [boardStyle]);
  const styled = !isClassicStyle(boardStyle);
  const backgroundCss = dashboardBackgroundCss(settings.background);
  // v3.6: sem fundo externo escolhido, o estilo pinta a janela com a página
  // dele — um fundo só, em vez da janela branca em volta do papel.
  const outerCss =
    outerBackgroundCss(settings.outerBackground, settings.background) ??
    (styled ? boardStyle.colors?.page : undefined);
  // Só há cor de texto derivável de um SÓLIDO — gradiente e ausência mantêm a
  // cor do tema (chutar contraste sobre gradiente erraria numa das pontas).
  const outerText = readableTextColor(outerCss);

  // Publica a superfície EXTERNA na janela (<main> consome --app-surface, ver
  // globals.css) e LIMPA ao desmontar: sair do dashboard devolve a janela ao
  // tema do sistema. Escrita no DOM, não estado — é o que efeito serve.
  useEffect(() => {
    const el = document.documentElement;
    if (!outerCss) {
      el.style.removeProperty("--app-surface");
      el.style.removeProperty("--app-surface-text");
      el.style.removeProperty("--app-surface-muted");
      return;
    }
    el.style.setProperty("--app-surface", outerCss);
    if (outerText) {
      el.style.setProperty("--app-surface-text", outerText);
      // Texto secundário do cromo: uma versão esmaecida da cor legível. Sem
      // isso o `text-muted-foreground` do tema ficaria cinza-escuro sobre um
      // fundo escuro escolhido à mão.
      el.style.setProperty(
        "--app-surface-muted",
        `color-mix(in oklch, ${outerText} 72%, transparent)`
      );
    } else {
      el.style.removeProperty("--app-surface-text");
      el.style.removeProperty("--app-surface-muted");
    }
    return () => {
      el.style.removeProperty("--app-surface");
      el.style.removeProperty("--app-surface-text");
      el.style.removeProperty("--app-surface-muted");
    };
  }, [outerCss, outerText]);

  // Contexto do período p/ o painel de Snapshots capturar a seleção efetiva no
  // momento da criação (0059) — mesmos insumos entregues à barra de período.
  const snapshotPeriod = useMemo<SnapshotPeriodCapture>(
    () => ({
      periodBar,
      barByTab: periodBarByTab ?? {},
      scope: periodScope ?? "global",
      defaultsByTab: periodDefaultsByTab ?? {},
      defaultFieldByTab: periodDefaultFieldByTab ?? {},
      fieldLabels: Object.fromEntries(
        availableForBuilder.map((a) => [a.field, a.label])
      ),
    }),
    [
      periodBar,
      periodBarByTab,
      periodScope,
      periodDefaultsByTab,
      periodDefaultFieldByTab,
      availableForBuilder,
    ]
  );

  // Abas: id efetivo de um widget = settings.tab ?? primeira aba. Sem abas
  // configuradas, o dashboard é uma tela única (todos os widgets visíveis).
  // Estado local otimista: cor/nome/adicionar/excluir refletem na hora (a
  // revalidação do servidor só chega ao recarregar). Ressincroniza quando o
  // servidor muda de fato (comparação por valor, sem useEffect).
  // Abas efetivas: as do servidor quando existem; senão, reconstruídas dos
  // widgets (recuperação após perda de settings.tabs). A reconstrução é
  // determinística por load; ao editar uma aba, `saveTabs` grava as reais.
  const serverTabs = settings.tabs?.length
    ? settings.tabs
    : rebuildTabsFromWidgets(widgets);
  const serverKey = JSON.stringify(serverTabs);
  const [seedKey, setSeedKey] = useState(serverKey);
  const [tabs, setTabs] = useState(serverTabs);
  if (seedKey !== serverKey) {
    setSeedKey(serverKey);
    setTabs(serverTabs);
  }
  // Aba inicial: a da URL (?tab=) quando ainda existe; senão a primeira. Assim
  // recarregar a página mantém o usuário na aba em que estava.
  const [activeTabId, setActiveTabId] = useState<string>(
    initialTabId && tabs.some((t) => t.id === initialTabId)
      ? initialTabId
      : (tabs[0]?.id ?? "")
  );
  const firstTabId = tabs[0]?.id ?? "";
  // F2: filtros (período/campo) por aba — selo nas abas de origem.
  const filterCountByTab: Record<string, number> = {};
  for (const w of widgets) {
    if (w.visual_type !== "filtro" && w.visual_type !== "filtro_campo") continue;
    const tid = w.settings?.tab ?? firstTabId;
    filterCountByTab[tid] = (filterCountByTab[tid] ?? 0) + 1;
  }
  // Bucket da barra de período na aba ATIVA ("" no escopo global) e a config
  // EFETIVA dele: com escopo por aba, cada aba pode ter padrão/campo próprios
  // e pode esconder a barra. O mapa vem do servidor; o fallback local usa o
  // MESMO helper de herança, então os dois lados nunca divergem.
  const periodBucket = periodScope === "tab" ? activeTabId : "";
  const activeBar =
    periodBarByTab?.[periodBucket] ??
    effectivePeriodBar(periodBar, periodScope, periodBucket);
  const barEnabled = activeBar.enabled !== false;
  // Troca de aba: além do estado, espelha na URL via history.replaceState (sem
  // navegação RSC — a page é pesada; o Next sincroniza useSearchParams). A
  // primeira aba fica sem ?tab para manter URLs limpas.
  const selectTab = useCallback(
    (id: string) => {
      setActiveTabId(id);
      const sp = new URLSearchParams(window.location.search);
      if (id && id !== (tabs[0]?.id ?? "")) sp.set("tab", id);
      else sp.delete("tab");
      const qs = sp.toString();
      window.history.replaceState(
        null,
        "",
        qs ? `?${qs}` : window.location.pathname
      );
    },
    [tabs]
  );

  // Widgets da criação "rápida" (menu de contexto / modo Posicionar): o INSERT
  // retorna o id sem esperar a revalidação RSC e o widget entra aqui na hora; o
  // router.refresh() corre em segundo plano. Sai quando o servidor passa a
  // incluí-lo (reconciliação em render, mesmo padrão seedKey) ou quando é
  // excluído antes do refresh chegar (onWidgetDeleted). Declarado antes do
  // layout otimista: a poda do sticky abaixo precisa saber quem ainda existe.
  const [pendingWidgets, setPendingWidgets] = useState<Widget[]>([]);
  const serverWidgetIds = new Set(widgets.map((w) => w.id));

  // Layout otimista: posições BASE de TODOS os widgets (não só os da aba
  // visível), seedadas do servidor com o mesmo padrão seedKey-resync das abas
  // acima. saveLayout não revalida (edição fluida), então após arrastar ou
  // redimensionar a prop `widgets` fica obsoleta — este mapa é a fonte de
  // verdade do grid até um refresh real chegar (colar, período, undo/redo),
  // quando o grid_position refetchado já é o salvo e o reseed é um no-op (ou
  // aplica a restauração, no undo/redo). Vive aqui no shell para sobreviver à
  // troca de abas e ao early-return de aba vazia do grid.
  //
  // stickyLayout: overrides que SOBREVIVEM ao reseed. Um refresh disparado
  // antes do clique do modo Posicionar aterrissa DEPOIS dele trazendo a posição
  // fallback — sem o sticky, o reseed devolveria o widget recém-posicionado
  // para lá. A poda solta o override quando o servidor já reflete a posição ou
  // quando o widget sumiu (exclusão/undo); um patch comum (arrasto manual)
  // também solta. Não generalizar para todo arrasto: um sticky permanente
  // impediria o undo/redo de restaurar posições antigas.
  const serverLayout: Record<string, GridPosition> = {};
  widgets.forEach((w, i) => {
    serverLayout[w.id] = posOf(w, i);
  });
  const serverLayoutKey = JSON.stringify(serverLayout);
  const [stickyLayout, setStickyLayout] = useState<
    Record<string, GridPosition>
  >({});
  const [layoutSeedKey, setLayoutSeedKey] = useState(serverLayoutKey);
  const [layoutById, setLayoutById] = useState(serverLayout);
  if (layoutSeedKey !== serverLayoutKey) {
    setLayoutSeedKey(serverLayoutKey);
    const alive: Record<string, GridPosition> = {};
    for (const [id, p] of Object.entries(stickyLayout)) {
      const known =
        serverWidgetIds.has(id) || pendingWidgets.some((w) => w.id === id);
      if (!known) continue;
      const s = serverLayout[id];
      if (s && s.x === p.x && s.y === p.y && s.w === p.w && s.h === p.h) {
        continue; // servidor alcançou → solta o override
      }
      alive[id] = p;
    }
    if (Object.keys(alive).length !== Object.keys(stickyLayout).length) {
      setStickyLayout(alive);
    }
    setLayoutById({ ...serverLayout, ...alive });
  }
  const applyLayoutPatch = useCallback(
    (patch: Record<string, GridPosition>, opts?: { sticky?: boolean }) => {
      setLayoutById((prev) => ({ ...prev, ...patch }));
      setStickyLayout((prev) => {
        if (opts?.sticky) return { ...prev, ...patch };
        // Patch comum (arrasto/redimensionamento) solta o override dos ids
        // afetados — a partir dali o fluxo normal reassume.
        let changed = false;
        const next = { ...prev };
        for (const id of Object.keys(patch)) {
          if (id in next) {
            delete next[id];
            changed = true;
          }
        }
        return changed ? next : prev;
      });
    },
    []
  );
  // Traçado otimista das Formas "linha" (settings.shape.line), mesmo padrão
  // seedKey do layout acima: saveShapeLine não revalida (edição fluida), então
  // a prop fica obsoleta entre a gravação e o próximo refresh real. Sem
  // sticky — o traçado só muda por gesto direto (não há "Posicionar" de
  // linha). Linha recém-criada (sem shape.line) fica fora do mapa: o grid
  // deriva do grid_position via lineOf.
  const serverLines: Record<string, ShapeLine> = {};
  widgets.forEach((w) => {
    const l = w.settings?.shape?.line;
    if (isLineShapeWidget(w) && l) serverLines[w.id] = l;
  });
  const serverLinesKey = JSON.stringify(serverLines);
  const [lineSeedKey, setLineSeedKey] = useState(serverLinesKey);
  const [lineById, setLineById] = useState(serverLines);
  if (lineSeedKey !== serverLinesKey) {
    setLineSeedKey(serverLinesKey);
    setLineById(serverLines);
  }
  const applyLinePatch = useCallback((patch: Record<string, ShapeLine>) => {
    setLineById((prev) => ({ ...prev, ...patch }));
  }, []);

  const tabIds = new Set(tabs.map((t) => t.id));
  // Aba efetiva: a do widget quando ainda existe; senão (sem aba ou aba excluída)
  // cai na primeira aba, para nenhum widget "sumir".
  const widgetTab = useCallback(
    (w: Widget) => {
      const t = w.settings?.tab;
      return t && tabIds.has(t) ? t : firstTabId;
    },
    // tabIds deriva de tabs; a dependência real é tabs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tabs, firstTabId]
  );
  const alivePending = pendingWidgets.filter((p) => !serverWidgetIds.has(p.id));
  if (alivePending.length !== pendingWidgets.length) {
    setPendingWidgets(alivePending);
  }
  const allWidgets = alivePending.length
    ? [...widgets, ...alivePending]
    : widgets;
  // Widget oculto: o do modo Posicionar enquanto o usuário mira — cobre tanto a
  // cópia pendente quanto a do servidor (mesmo id), se o refresh da
  // pré-criação aterrissar no meio da mira.
  const [hiddenWidgetId, setHiddenWidgetId] = useState<string | null>(null);
  const tabWidgets =
    tabs.length === 0
      ? allWidgets
      : allWidgets.filter((w) => widgetTab(w) === activeTabId);
  const visibleWidgets = hiddenWidgetId
    ? tabWidgets.filter((w) => w.id !== hiddenWidgetId)
    : tabWidgets;

  // Conectores: estado otimista com o mesmo padrão seedKey das abas. Toda
  // gravação passa por saveConnectors (spread do settings — a action
  // sobrescreve o jsonb inteiro).
  const serverConnectors = settings.connectors ?? [];
  const serverConnKey = JSON.stringify(serverConnectors);
  const [connSeedKey, setConnSeedKey] = useState(serverConnKey);
  const [connectors, setConnectors] = useState<Connector[]>(serverConnectors);
  if (connSeedKey !== serverConnKey) {
    setConnSeedKey(serverConnKey);
    setConnectors(serverConnectors);
  }
  const saveConnectors = useCallback(
    (next: Connector[]) => {
      setConnectors(next);
      startTransition(async () => {
        await updateDashboardSettings(dashboardId, {
          ...settings,
          connectors: next,
        });
      });
    },
    [dashboardId, settings, startTransition]
  );

  // Focar um widget (atalhos de forma/nota): outro dashboard → navega com
  // ?focus= (a page abre na aba do alvo e o effect abaixo centraliza); mesmo
  // dashboard → troca de aba se preciso e rola até centralizar com destaque.
  const focusWidget = useCallback(
    (t: WidgetLinkTarget) => {
      if (t.dashboardId && t.dashboardId !== dashboardId) {
        router.push(`/dashboards/${t.dashboardId}?focus=${t.widgetId}`);
        return;
      }
      const w = widgets.find((x) => x.id === t.widgetId);
      if (!w) return;
      if (tabs.length > 0) {
        const target = widgetTab(w);
        if (target !== activeTabId) selectTab(target);
      }
      focusWidgetWithRetry(t.widgetId);
    },
    [dashboardId, widgets, tabs.length, widgetTab, activeTabId, selectTab, router]
  );

  // Consome o ?focus= da URL uma única vez ao montar (atalho vindo de outro
  // dashboard): centraliza o alvo e limpa o parâmetro (mesma técnica do
  // selectTab, sem navegação RSC).
  useEffect(() => {
    if (!focusWidgetId) return;
    focusWidgetWithRetry(focusWidgetId);
    const sp = new URLSearchParams(window.location.search);
    sp.delete("focus");
    const qs = sp.toString();
    window.history.replaceState(
      null,
      "",
      qs ? `?${qs}` : window.location.pathname
    );
    // Só no mount — o parâmetro já foi consumido.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Renomear o dashboard (inline no título). Estado otimista: aplica o nome na
  // hora e persiste no servidor. Nome vazio mantém o atual.
  const [renaming, setRenaming] = useState(false);
  const [seedName, setSeedName] = useState(dashboardName);
  const [name, setName] = useState(dashboardName);
  // Ressincroniza só quando a prop do servidor muda de fato (evita reverter o
  // valor otimista a cada render, como o padrão seedKey das abas acima).
  if (seedName !== dashboardName) {
    setSeedName(dashboardName);
    setName(dashboardName);
  }
  // Nome do board na última migalha da barra de local (otimista: acompanha o
  // renomear inline).
  usePublishLocationTitle(name);
  function commitName(value: string) {
    setRenaming(false);
    const next = value.trim();
    if (!next || next === name) return;
    setName(next);
    startTransition(async () => {
      await renameDashboard(dashboardId, next);
    });
  }

  // Reexibe a barra. No escopo por aba a visibilidade é da ABA ATIVA (grava em
  // periodBar.byTab[aba]) — mostrar numa aba não reexibe nas outras.
  function showBar() {
    const next =
      periodScope === "tab" && periodBucket
        ? {
            ...periodBar,
            byTab: {
              ...(periodBar?.byTab ?? {}),
              [periodBucket]: {
                ...(periodBar?.byTab?.[periodBucket] ?? {}),
                enabled: true,
              },
            },
          }
        : { ...periodBar, enabled: true };
    startTransition(async () => {
      await updateDashboardSettings(dashboardId, {
        ...settings,
        periodBar: next,
      });
    });
  }

  // Fim do desenho da Tabela Livre: cria o widget com o retângulo como
  // grid_position e linhas/colunas derivadas do tamanho desenhado.
  const onDrawDone = useCallback(
    (rect: GridPosition, table: { rows: number; cols: number }) => {
      const cfg = drawQuick;
      setDrawQuick(null);
      startTransition(async () => {
        await createWidget(dashboardId, {
          title: cfg?.title ?? "Tabela Livre",
          visual_type: "tabela_editavel",
          sources: [],
          splitBySource: false,
          dimensions: [],
          metrics: [],
          filters: [],
          settings: {
            quickTable: defaultQuickTable(table.rows, table.cols),
            ...(activeTabId ? { tab: activeTabId } : {}),
          },
          grid_position: rect,
        });
        router.refresh();
      });
    },
    [drawQuick, dashboardId, activeTabId, router, startTransition]
  );

  // Widget otimista: entra em pendingWidgets na hora (renderiza com dados
  // vazios até o refresh reconciliar). Compartilhado entre a criação rápida do
  // menu de contexto e o modo Posicionar. Fica FORA de transition — o padrão do
  // colar (tudo dentro) segura o commit até o refresh terminar.
  const appendPending = useCallback(
    (id: string, input: WidgetInput) => {
      setPendingWidgets((prev) => [
        ...prev,
        {
          id,
          dashboard_id: dashboardId,
          title: input.title,
          visual_type: input.visual_type,
          source: "records",
          sources: input.sources ?? [],
          split_by_source: input.splitBySource ?? false,
          dimensions: input.dimensions,
          metrics: input.metrics,
          filters: input.filters,
          settings: input.settings ?? {},
          grid_position: input.grid_position ?? {},
          sort_order: 0,
        },
      ]);
    },
    [dashboardId]
  );

  // Abertura automática do editor de um widget recém-criado pelo Inserir
  // (tipos que exigem configuração). Consumido one-shot pelo WidgetCard.
  const [autoEditId, setAutoEditId] = useState<string | null>(null);
  const clearAutoEdit = useCallback((id: string) => {
    setAutoEditId((v) => (v === id ? null : v));
  }, []);

  // Criação RÁPIDA pelo menu de contexto do grid (Inserir ▸ tipo): INSERT sem
  // revalidação (retorna após uma ida ao banco), widget otimista na hora e
  // refresh completo em segundo plano. `autoEdit` abre o editor do widget novo.
  const quickCreateWidget = useCallback(
    async (input: WidgetInput, opts?: { autoEdit?: boolean }) => {
      const res = await createWidget(dashboardId, input, { revalidate: false });
      if (!res.ok || !res.id) return;
      appendPending(res.id, input);
      if (opts?.autoEdit) setAutoEditId(res.id);
      startTransition(() => router.refresh());
    },
    [dashboardId, appendPending, router, startTransition]
  );

  // ---------------- Modo Posicionar (criação pelo builder) ----------------
  // O botão "Posicionar" do builder entrega o input pronto (posição fallback =
  // primeiro espaço livre da aba destino). Daqui em diante:
  //   1. o INSERT parte IMEDIATAMENTE ({revalidate:false}) e o router.refresh()
  //      em seguida — os dados computam ENQUANTO o usuário mira (pré-aceleração);
  //   2. o canvas mostra o ghost (PlaceWidgetOverlay) e o widget fica OCULTO;
  //   3. o clique define a posição (centro na célula clicada): patch otimista
  //      sticky + saveLayout; Esc/troca de aba posicionam no fallback — o
  //      widget nunca se perde.
  // O job vive num ref (o INSERT resolve fora do render); `placing` é só o que
  // a UI precisa (tamanho do ghost).
  type PlacementJob = {
    input: WidgetInput;
    fallback: GridPosition;
    id: string | null; // null = INSERT ainda em voo
    clickedAt: GridPosition | null; // clique antes do INSERT voltar
    done: boolean;
  };
  const placingJobRef = useRef<PlacementJob | null>(null);
  const [placing, setPlacing] = useState<{ w: number; h: number } | null>(null);
  const [placeError, setPlaceError] = useState<string | null>(null);

  // Posição final de um widget posicionado: patch sticky (sobrevive ao reseed
  // do refresh da pré-criação) + saveLayout quando saiu do fallback, com
  // refresh na sequência (captura o histórico e solta o sticky).
  const finalizePlaced = useCallback(
    (
      id: string,
      pos: GridPosition,
      fallback: GridPosition,
      opts?: { refreshAlways?: boolean }
    ) => {
      applyLayoutPatch({ [id]: pos }, { sticky: true });
      const moved =
        pos.x !== fallback.x ||
        pos.y !== fallback.y ||
        pos.w !== fallback.w ||
        pos.h !== fallback.h;
      if (moved) {
        void saveLayout(dashboardId, [{ id, ...pos }]).then(() => {
          startTransition(() => router.refresh());
        });
      } else if (opts?.refreshAlways) {
        startTransition(() => router.refresh());
      }
    },
    [dashboardId, applyLayoutPatch, router, startTransition]
  );

  // Resolve o placement ativo no fallback (Esc, troca de aba, novo Posicionar).
  const resolveAutoPlacement = useCallback(() => {
    const job = placingJobRef.current;
    placingJobRef.current = null;
    setPlacing(null);
    setHiddenWidgetId(null);
    if (!job || job.done) return;
    if (job.id === null) {
      job.clickedAt = job.fallback; // o then() do INSERT finaliza lá
    } else {
      job.done = true; // já está no fallback (patch da pré-criação) — só desocultar
    }
  }, []);

  const beginPlacement = useCallback(
    (input: WidgetInput) => {
      resolveAutoPlacement(); // placement anterior ainda ativo → fallback
      const fallback = input.grid_position;
      if (!fallback) return; // o builder sempre envia; guarda de tipo
      const targetTab = input.settings?.tab ?? firstTabId;
      if (tabs.length > 0 && targetTab !== activeTabId) selectTab(targetTab);
      const job: PlacementJob = {
        input,
        fallback,
        id: null,
        clickedAt: null,
        done: false,
      };
      placingJobRef.current = job;
      setPlacing({ w: fallback.w, h: fallback.h });
      setPlaceError(null);
      void createWidget(dashboardId, input, { revalidate: false }).then(
        (res) => {
          if (!res.ok || !res.id) {
            job.done = true;
            if (placingJobRef.current === job) {
              placingJobRef.current = null;
              setPlacing(null);
            }
            setPlaceError(res.message ?? "Falha ao criar o widget.");
            return;
          }
          const id = res.id;
          job.id = id;
          appendPending(id, input);
          if (job.clickedAt) {
            // Clicou (ou resolveu no fallback) enquanto o INSERT corria: já
            // nasce na posição final, visível.
            job.done = true;
            finalizePlaced(id, job.clickedAt, job.fallback, {
              refreshAlways: true,
            });
          } else {
            // Ainda mirando: entra OCULTO no fallback e o refresh começa a
            // computar os dados; o clique desoculta na posição final.
            applyLayoutPatch({ [id]: job.fallback });
            if (placingJobRef.current === job) setHiddenWidgetId(id);
            startTransition(() => router.refresh());
          }
        }
      );
    },
    [
      dashboardId,
      tabs.length,
      activeTabId,
      firstTabId,
      selectTab,
      resolveAutoPlacement,
      appendPending,
      applyLayoutPatch,
      finalizePlaced,
      router,
      startTransition,
    ]
  );

  // Clique de posicionamento (overlay): pos já vem com o centro ancorado.
  const onPlaceAt = useCallback(
    (pos: GridPosition) => {
      const job = placingJobRef.current;
      placingJobRef.current = null;
      setPlacing(null);
      setHiddenWidgetId(null);
      if (!job || job.done) return;
      if (job.id === null) {
        job.clickedAt = pos; // INSERT em voo — o then() finaliza aqui
        return;
      }
      job.done = true;
      finalizePlaced(job.id, pos, job.fallback);
    },
    [finalizePlaced]
  );

  // Troca de aba segura: um placement ativo resolve no fallback antes (o ghost
  // não atravessa abas — a posição pertence à aba destino do builder).
  const selectTabSafe = useCallback(
    (id: string) => {
      resolveAutoPlacement();
      selectTab(id);
    },
    [resolveAutoPlacement, selectTab]
  );
  // v3.4 (01/10/2026): modo Apresentar — efêmero.
  // v3.5: em duas fases — "warming" (slides montando atrás da espera) e "on".
  const [presentPhase, setPresentPhase] = useState<"off" | "warming" | "on">("off");
  const presenting = presentPhase !== "off";
  // v3.8: o modo foi aberto para EXPORTAR o PDF (menu ⋮) — mesmo caminho,
  // sem barra, imprime ao ficar pronto e sai no fim da impressão.
  const [exportIntent, setExportIntent] = useState(false);
  const presentRef = useRef<HTMLDivElement | null>(null);
  const slideIds = useMemo(
    () => slideTabIds(tabs, settings.presentation?.hiddenTabs),
    [tabs, settings.presentation?.hiddenTabs]
  );
  // v3.5: prontidão do pré-render — widget → já tem dado? Só conta enquanto a
  // fase é "warming" (depois, refetch de fundo não reabre a espera).
  const [warmEntries, setWarmEntries] = useState<ReadonlyMap<string, boolean>>(
    () => new Map()
  );
  const [warmArmed, setWarmArmed] = useState(false);
  const warmingRef = useRef(false);
  useEffect(() => {
    warmingRef.current = presentPhase === "warming";
  }, [presentPhase]);
  const reportWarm = useCallback((id: string, ready: boolean | null) => {
    if (!warmingRef.current) return;
    setWarmEntries((prev) => {
      if (ready === null) {
        if (!prev.has(id)) return prev;
        const next = new Map(prev);
        next.delete(id);
        return next;
      }
      if (prev.get(id) === ready) return prev;
      const next = new Map(prev);
      next.set(id, ready);
      return next;
    });
  }, []);
  const warm = warmupState(warmEntries, warmArmed, engineLoading);
  // Pronto ⇒ começa (ajuste de estado no render, sem efeito).
  if (presentPhase === "warming" && warm.done) setPresentPhase("on");
  useEffect(() => {
    if (presentPhase !== "warming") return;
    // Os slides montam e registram os widgets no mesmo commit; o "armar" dá
    // um respiro para o grid medir e os fetches partirem. O teto é a rede de
    // segurança: um widget que nunca responde não prende a apresentação.
    const arm = window.setTimeout(() => setWarmArmed(true), 400);
    const cap = window.setTimeout(() => setPresentPhase("on"), 45_000);
    return () => {
      window.clearTimeout(arm);
      window.clearTimeout(cap);
    };
  }, [presentPhase]);
  const startPresenting = useCallback(() => {
    setEditMode(false);
    setConnectMode(false);
    // Aba atual fora dos slides (aba de trabalho) ⇒ começa no primeiro slide.
    if (tabs.length > 0 && !slideIds.includes(activeTabId)) {
      selectTabSafe(stepSlide(slideIds, "", "first"));
    }
    warmingRef.current = true;
    setWarmEntries(new Map());
    setWarmArmed(false);
    setPresentPhase("warming");
  }, [tabs.length, slideIds, activeTabId, selectTabSafe]);
  const stopPresenting = useCallback(() => {
    warmingRef.current = false;
    setPresentPhase("off");
    setExportIntent(false);
    setLaserMode(false);
  }, []);
  const exportPdf = () => {
    setExportIntent(true);
    startPresenting();
  };
  // v3.8: pronto com a intenção de exportar ⇒ imprime (depois de dois quadros,
  // para o layout do último slide assentar) e sai quando a impressão termina.
  useEffect(() => {
    if (presentPhase !== "on" || !exportIntent) return;
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => printSlides(stopPresenting));
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [presentPhase, exportIntent, stopPresenting]);
  usePresentationMode({
    active: presenting,
    keepOnFullscreenExit: exportIntent,
    ready: presentPhase === "on",
    slideIds,
    currentId: activeTabId,
    onSelect: selectTabSafe,
    onExit: stopPresenting,
    containerRef: presentRef,
  });
  // v3.5: altura útil da janela para o ajuste à tela (só apresentando).
  const [viewportH, setViewportH] = useState(0);
  // v3.6: a largura também — o palco 16:9 escala pelo menor dos dois eixos.
  const [viewportW, setViewportW] = useState(0);
  useEffect(() => {
    if (!presenting) return;
    const measure = () => {
      setViewportH(window.innerHeight);
      setViewportW(window.innerWidth);
    };
    const raf = window.requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, [presenting]);
  // v3.5: modo tela cheia do app também esconde o ⋮ dos widgets.
  const appChrome = useAppChromeOptional();
  const hideWidgetMenus = presenting || (appChrome?.chromeHidden ?? false);
  // v3.6: o shell esconde o sino do topo-direito enquanto se apresenta.
  const setShellPresenting = appChrome?.setPresenting;
  useEffect(() => {
    if (!setShellPresenting) return;
    setShellPresenting(presenting);
    return () => setShellPresenting(false);
  }, [presenting, setShellPresenting]);

  // Pendente excluído antes do refresh viraria fantasma (o id nunca chega do
  // servidor para a reconciliação) — o WidgetCard avisa a exclusão por aqui.
  const onWidgetDeleted = useCallback((id: string) => {
    setPendingWidgets((prev) => prev.filter((w) => w.id !== id));
  }, []);

  function saveTabs(next: DashboardSettings["tabs"]) {
    setTabs(next ?? []); // aplica na hora (cor/nome/adicionar/excluir)
    startTransition(async () => {
      await updateDashboardSettings(dashboardId, { ...settings, tabs: next });
    });
  }

  // v3.5: as props do grid são as mesmas no painel e em cada slide da
  // apresentação — só mudam os widgets, a aba e o laser.
  const gridProps = {
    boardWidgets: widgets,
    dataById: effDataById,
    deferredPendingIds: enginePendingIds,
    recordListById,
    recordListExtraById,
    recordListTotalById,
    recordListWindowTotalById,
    entityListById,
    calcById: effCalcById,
    calcVarsById: effCalcVarsById,
    noteById: effNoteById,
    calcExprById,
    tableCellsById,
    fields,
    fkLabels,
    respCanon,
    responsibleOptions,
    userRoles,
    canEditValues,
    available,
    availableForBuilder,
    dashboardId,
    dateFormat,
    settings,
    tabs,
    canEdit,
    canExport: true,
    canManageFields,
    currencyOptions,
    currencyRates,
    conversionPeriodById,
    editMode,
    filterOptionsById,
    fieldFilterSeedById,
    quickFiltersById,
    periodWindowById,
    deferredScopeById,
    layoutById,
    applyLayoutPatch,
    lineById,
    applyLinePatch,
    connectors,
    saveConnectors,
    connectMode: editMode && connectMode,
    drawMode: drawQuick != null,
    onDrawDone,
    onDrawCancel: () => setDrawQuick(null),
    placing,
    onPlace: onPlaceAt,
    onPlaceCancel: resolveAutoPlacement,
    onLaserModeChange: handleLaserChange,
    laserColor,
    onToggleEditMode: canEdit ? toggleEditMode : undefined,
    autoEditWidgetId: autoEditId,
    onAutoEditConsumed: clearAutoEdit,
    onQuickCreate: quickCreateWidget,
    onWidgetDeleted,
    hideWidgetMenus,
  } satisfies Partial<React.ComponentProps<typeof DashboardGrid>>;
  // v3.5: altura útil do slide — janela menos as margens do modo (pt-4 +
  // pb-16) e o respiro do fundo interno (p-3), quando há.
  // v3.6: modo Apresentar resolvido contra o estilo (palco × só altura;
  // entrada suave × nenhuma) e o fundo PRÓPRIO da aba (ex.: capa escura).
  const pres = effectivePresentation(settings.presentation, styled);
  const stage = presenting && pres.fit === "palco";
  const stageK = stage ? stageScale(viewportW, viewportH) : 1;
  const tabBgCss = (id: string) =>
    dashboardBackgroundCss(tabs.find((t) => t.id === id)?.background);
  const currentTabBg = presenting ? tabBgCss(activeTabId) : undefined;
  // v3.8: fora da apresentação, o fundo da aba vence o do board no contêiner
  // interno (o que se edita é o que se apresenta). Apresentando, o fundo da
  // aba já vai no contêiner da tela (ou no quadro do palco).
  const activeTabBg = dashboardBackgroundCss(
    tabs.find((t) => t.id === activeTabId)?.background
  );
  const innerBg = !presenting && activeTabBg ? activeTabBg : backgroundCss;
  const presentFitHeight = stage
    ? STAGE_H - 2 * STAGE_PAD_Y
    : presenting && viewportH > 0
      ? Math.max(200, viewportH - 16 - 64 - (backgroundCss ? 24 : 0))
      : null;
  // Fundo interno em caixa (rounded p-3): no palco o fundo vai no próprio
  // quadro do slide — a caixa ficaria fora do transform.
  const innerBox = !!innerBg && !stage;
  // v3.7: esqueleto de slide por aba (só nas abas que são slides).
  const frameOf = (tabId: string) => {
    if (!slideIds.includes(tabId)) return null;
    const tab = tabs.find((t) => t.id === tabId);
    // v3.8: {=…} da headline/kicker resolvidos pela page.
    const resolved = slideTextById?.[tabId];
    return slideFrameContent(settings.slide, tab && resolved ? { ...tab, ...resolved } : tab);
  };
  const activeFrame = frameOf(activeTabId);
  // v3.7: aviso de TRANSBORDO (só editando um board que apresenta em palco):
  // a aba não cabe nem com o piso do ajuste — no slide, o fim seria cortado.
  const overflowWarning = (() => {
    if (!editMode || pres.fit !== "palco" || !slideIds.includes(activeTabId)) {
      return false;
    }
    const shown = visibleWidgets.filter((w) => !w.settings?.hideInPresentation);
    const contentRows = shown.reduce((max, w, i) => {
      const p = posOf(w, i);
      return Math.max(max, p.y + p.h);
    }, 0);
    return slideOverflows({
      contentRows,
      baseCols: settings.canvas?.baseCols ?? BASE_COLS,
      innerW: STAGE_W - 2 * STAGE_PAD_X,
      innerH: STAGE_H - 2 * STAGE_PAD_Y - slideFrameHeight(activeFrame),
    });
  })();

  return (
    <DashboardHistoryProvider dashboardId={dashboardId} seed={historySeed}>
    {/* Registro em foco do painel: a tabela publica no clique, os widgets Tree
        sem registro fixo consomem. Efêmero por decisão — ver o módulo. */}
    <RecordFocusProvider>
    {/* v3.1: as conversas com a IA a partir de um comentário. Aqui em cima, e não
        dentro do widget Tree: o widget segue o registro em foco (remonta a cada
        clique da tabela) e some ao trocar de aba — com o estado lá dentro, a
        análise em curso morria junto. */}
    <AiSuggestionsProvider>
    {previewCapture ? <PreviewRecorder id={dashboardId} {...previewCapture}
      ready={!renaming && activeTabId === firstTabId && !engineLoading && (engineIds.length === 0 || engineData !== null)} /> : null}
    <div
      ref={presentRef}
      className={cn(
        "flex flex-col gap-4",
        // v3.4: apresentando, o painel cobre a janela (com ou sem a API de
        // tela cheia — iframe/permissão podem negá-la).
        // v3.5: margens enxutas — o slide ocupa a altura útil (fitHeight).
        presenting &&
          (stage
            ? "bg-background fixed inset-0 z-50 overflow-hidden"
            : "bg-background fixed inset-0 z-50 overflow-auto px-6 pt-4 pb-16")
      )}
      data-presenting={presenting || undefined}
      data-ds={styled ? boardStyle.key : undefined}
      data-ds-outer={
        styled && !settings.outerBackground ? "" : undefined
      }
      style={
        styled || currentTabBg
          ? ({
              ...(styled ? styleVars : {}),
              ...(currentTabBg ? { background: currentTabBg } : {}),
            } as React.CSSProperties)
          : undefined
      }
      data-preview-ready={!engineLoading && (engineIds.length === 0 || engineData !== null)}
    >
      {/* data-board-chrome = cabeçalho + abas. O marcador NÃO pode envolver o
          grid: a regra de texto secundário (globals.css) alcança descendentes e
          recoloriria rótulo de gráfico, eixo e célula de tabela — era o que
          quebrava as cores do dashboard ao escolher uma cor externa. */}
      <div className={cn("flex flex-col gap-4", presenting && "hidden")} data-board-chrome>
      {/* Saída do board: leva à tela anterior (a barra lateral pode estar
          oculta, e o dashboard é onde mais se entra por link direto). */}
      <BackLink fallback="/" fallbackLabel="Painéis" className="-ml-2 self-start" />
      {/* sem pr-8 desde 10/10/2026: o sino mora na barra de local. */}
      <div className="flex items-center justify-between">
        {renaming ? (
          <Input
            autoFocus
            defaultValue={name}
            className="h-9 max-w-xs text-2xl font-semibold"
            onBlur={(e) => commitName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") e.currentTarget.blur();
              if (e.key === "Escape") setRenaming(false);
            }}
            aria-label="Nome do dashboard"
          />
        ) : (
          <div className="flex items-center gap-1">
            <h1
              className="text-2xl font-semibold"
              onDoubleClick={() => canEdit && setRenaming(true)}
            >
              {name}
            </h1>
            {canEdit ? (
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground size-7"
                onClick={() => setRenaming(true)}
                title="Renomear dashboard"
                aria-label="Renomear dashboard"
              >
                <Pencil className="size-4" />
              </Button>
            ) : null}
          </div>
        )}
        {canEdit ? (
          <div className="flex items-center gap-2">
            {/* D1 (auditoria 28/11/2026): Visualizar × Editar. Fora do modo
                edição o cabeçalho mostra só "Editar" + ⋮; Desfazer/Refazer só
                aparecem quando há algo a desfazer, e "Adicionar widget" só na
                edição (ou com o painel vazio, onde é a primeira ação). */}
            <HistoryButtons onlyWhenUseful={!editMode} />
            {editMode ? (
              <Button
                variant="default"
                size="sm"
                onClick={() => {
                  setEditMode(false);
                  setConnectMode(false); // conectar é um submodo da edição
                }}
              >
                <Check className="size-4" /> Concluir
              </Button>
            ) : canAiEdit ? (
              // Entrada única de edição: dropdown Manual (layout) / IA.
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Pencil className="size-4" /> Editar
                    <ChevronDown className="size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuItem
                    onSelect={() => {
                      setEditMode(true);
                      setConnectMode(false);
                    }}
                  >
                    <Pencil className="size-4" /> Manual (Layout)
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={() => aiPanelRef.current?.open()}
                  >
                    <Wand2 className="size-4" /> IA
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              // Sem IA disponível, dropdown de 1 item é fricção — botão direto.
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setEditMode(true);
                  setConnectMode(false);
                }}
              >
                <Pencil className="size-4" /> Editar layout
              </Button>
            )}
            {editMode ? (
              <Button
                variant={connectMode ? "default" : "outline"}
                size="sm"
                onClick={() => setConnectMode((v) => !v)}
                title="Conectar widgets com linhas (clique na origem e no destino)"
              >
                <Spline className="size-4" /> Conectar
              </Button>
            ) : null}
            <WidgetBuilder
              dashboardId={dashboardId}
              available={availableForBuilder}
              siblings={widgets}
              boardWidgets={widgets}
              canManageFields={canManageFields}
              fields={fields}
              currencyOptions={currencyOptions}
              tabs={tabs}
              activeTabId={activeTabId}
              layoutById={layoutById}
              canvasCols={
                settings.canvas?.cols ?? settings.canvas?.baseCols ?? BASE_COLS
              }
              onRequestDraw={(title) => setDrawQuick({ title })}
              onRequestPlacement={beginPlacement}
              trigger={
                <Button
                  size="sm"
                  className={
                    editMode || widgets.length === 0 ? undefined : "hidden"
                  }
                >
                  <Plus className="size-4" /> Adicionar widget
                </Button>
              }
            />
            {canAiEdit ? (
              <AiEditPanel
                dashboardId={dashboardId}
                ai={aiEdit ?? null}
                hideTrigger
                ref={aiPanelRef}
              />
            ) : null}
            <DashboardMenu
              dashboardId={dashboardId}
              settings={settings}
              snapshotPeriod={snapshotPeriod}
              onPresent={startPresenting}
              onExportPdf={exportPdf}
              orgStyleKey={orgStyleKey}
            />
          </div>
        ) : (
          // v3.5: quem não edita também tem o ⋮ — só tela cheia e Apresentar.
          <DashboardMenu
            dashboardId={dashboardId}
            settings={settings}
            snapshotPeriod={snapshotPeriod}
            onPresent={startPresenting}
            onExportPdf={exportPdf}
            canEdit={false}
          />
        )}
      </div>

      {tabs.length > 0 || (canEdit && editMode) ? (
        <DashboardTabs
          tabs={tabs}
          activeId={activeTabId}
          onSelect={selectTabSafe}
          editMode={canEdit && editMode}
          onChange={saveTabs}
          filterCountByTab={filterCountByTab}
        />
      ) : null}
      </div>

      <DashboardPendingProvider>
        {/* Segundo trecho de cromo: a barra de período e o aviso de posição
            ficam sobre a superfície externa; o grid, logo abaixo, fica FORA. */}
        {/* v3.5: apresentando, a barra de período some — os slides já vêm
            com o período certo (o preset fixa os meses de cada quadro). */}
        <div
          className={cn("flex flex-col gap-4", presenting && "hidden")}
          data-board-chrome
          data-preview-content
        >
        {barEnabled ? (
          <PeriodFilter
            available={availableForBuilder}
            canEdit={canEdit}
            dashboardId={dashboardId}
            settings={settings}
            periodBar={periodBar}
            activeBar={activeBar}
            periodScope={periodScope}
            activeTabId={activeTabId}
            tabName={tabs.find((t) => t.id === activeTabId)?.name}
            firstTabId={firstTabId}
            hasTabs={tabs.length > 0}
            periodDefaultsByTab={periodDefaultsByTab}
            periodDefaultFieldByTab={periodDefaultFieldByTab}
          />
        ) : canEdit ? (
          <Button
            variant="outline"
            size="sm"
            className="self-start"
            disabled={pending}
            onClick={showBar}
          >
            <Clock className="size-4" />{" "}
            {periodScope === "tab" && periodBucket
              ? "Mostrar barra de período nesta aba"
              : "Mostrar barra de período"}
          </Button>
        ) : null}

        {overflowWarning ? (
          <div className="flex items-center gap-2 rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-sm text-amber-800 dark:text-amber-200">
            <TriangleAlert className="size-4 shrink-0" />
            Esta aba não cabe num slide: na apresentação o fim ficaria cortado.
            Divida o conteúdo em outra aba ou reduza a altura dos blocos.
          </div>
        ) : null}

        {placeError ? (
          <div className="border-destructive/50 bg-destructive/10 text-destructive flex items-center justify-between gap-2 rounded-md border px-3 py-2 text-sm">
            <span>{placeError}</span>
            <button
              type="button"
              className="shrink-0 underline"
              onClick={() => setPlaceError(null)}
            >
              Fechar
            </button>
          </div>
        ) : null}
        </div>

        <div
          className={innerBox ? "rounded-lg p-3" : undefined}
          style={innerBox ? { background: innerBg } : undefined}
        >
          <DashboardStyleProvider value={boardStyle}>
          <PresentingProvider value={presenting}>
          <WidgetFocusProvider focus={focusWidget}>
          {presenting ? (
            // v3.5: todos os slides montados — o atual visível, os demais
            // invisíveis mas medidos (mesma largura) e vivos.
            <PresentationWarmupProvider report={reportWarm}>
              {/* v3.6: no PALCO o slide é um quadro 16:9 fixo, com margens
                  constantes, escalado inteiro à tela (letterbox). */}
              <div
                className={stage ? "absolute top-1/2 left-1/2" : "relative"}
                style={
                  stage
                    ? {
                        width: STAGE_W,
                        height: STAGE_H,
                        transform: `translate(-50%, -50%) scale(${stageK})`,
                        background: currentTabBg ?? backgroundCss ?? undefined,
                      }
                    : undefined
                }
              >
                {warmupOrder(slideIds, activeTabId).map((tabId) => {
                  const current = tabId === activeTabId;
                  const frame = frameOf(tabId);
                  return (
                    <div
                      key={tabId || "_"}
                      // v3.7: camada de slide — a impressão em PDF mostra todas.
                      data-slide-layer=""
                      aria-hidden={current ? undefined : true}
                      inert={!current}
                      // v3.6: a entrada suave dispara quando o slide PASSA a
                      // ser o atual (o seletor volta a casar e a animação
                      // reinicia; ver [data-slide-enter] em globals.css).
                      data-slide-enter={
                        current && presentPhase === "on" && !exportIntent && pres.transition === "suave"
                          ? ""
                          : undefined
                      }
                      className={cn(
                        !current && "pointer-events-none invisible absolute inset-x-0 top-0"
                      )}
                      style={
                        stage
                          ? {
                              ...(current ? {} : { position: "absolute", inset: 0 }),
                              padding: `${STAGE_PAD_Y}px ${STAGE_PAD_X}px`,
                              height: STAGE_H,
                              background: tabBgCss(tabId) ?? undefined,
                            }
                          : undefined
                      }
                    >
                      {/* v3.7: esqueleto de slide (topo/headline/rodapé) — o
                          grid fica com a altura que sobra. */}
                      <SlideFrame
                        content={frame}
                        index={slideIds.indexOf(tabId)}
                        total={slideIds.length}
                      >
                        <DashboardGrid
                          {...gridProps}
                          widgets={
                            // v3.6: widget de trabalho (hideInPresentation)
                            // fica fora do slide — só da RENDERIZAÇÃO.
                            (tabs.length === 0
                              ? allWidgets
                              : allWidgets.filter((w) => widgetTab(w) === tabId)
                            ).filter((w) => !w.settings?.hideInPresentation)
                          }
                          activeTabId={tabId}
                          laserMode={current && laserMode}
                          fitHeight={
                            presentFitHeight != null
                              ? Math.max(120, presentFitHeight - slideFrameHeight(frame))
                              : null
                          }
                        />
                      </SlideFrame>
                    </div>
                  );
                })}
              </div>
            </PresentationWarmupProvider>
          ) : (
            // v3.7: fora da apresentação, o kicker e a headline da aba
            // aparecem acima do grid — o que se edita é o que se apresenta.
            <SlideFrame
              content={activeFrame}
              index={slideIds.indexOf(activeTabId)}
              total={slideIds.length}
              compact
            >
              <DashboardGrid
                {...gridProps}
                widgets={visibleWidgets}
                activeTabId={activeTabId}
                laserMode={laserMode}
              />
            </SlideFrame>
          )}
          </WidgetFocusProvider>
          </PresentingProvider>
          </DashboardStyleProvider>
        </div>
      </DashboardPendingProvider>
      {/* v3.5: espera do pré-render — dentro do contêiner da tela cheia (o
          que fica fora dele não aparece em fullscreen). */}
      {presentPhase === "warming" ? (
        <PresentationWarmupOverlay
          state={warm}
          slides={slideIds.length}
          onStartNow={() => setPresentPhase("on")}
          onCancel={stopPresenting}
        />
      ) : null}
      {presentPhase === "on" && !exportIntent ? (
        <PresentationBar
          slideIds={slideIds}
          currentId={activeTabId}
          title={tabs.find((t) => t.id === activeTabId)?.name ?? name}
          onSelect={selectTabSafe}
          onExit={stopPresenting}
          laserMode={laserMode}
          onLaserChange={handleLaserChange}
        />
      ) : null}
    </div>
    <AiSuggestionsDock />
    </AiSuggestionsProvider>
    </RecordFocusProvider>
    </DashboardHistoryProvider>
  );
}

// Botões Desfazer/Refazer (à esquerda de "Editar layout"). Componente separado
// para consumir o contexto de dentro do provider. Desabilita nos extremos do
// histórico e enquanto um restore está em andamento.
function HistoryButtons({ onlyWhenUseful = false }: { onlyWhenUseful?: boolean }) {
  const { undo, redo, canUndo, canRedo, isRestoring } = useDashboardHistory();
  if (onlyWhenUseful && !canUndo && !canRedo) return null;
  return (
    <>
      <Button
        variant="outline"
        size="icon"
        className="size-8"
        onClick={undo}
        disabled={!canUndo || isRestoring}
        title="Desfazer"
        aria-label="Desfazer"
      >
        <Undo2 className="size-4" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        className="size-8"
        onClick={redo}
        disabled={!canRedo || isRestoring}
        title="Refazer"
        aria-label="Refazer"
      >
        <Redo2 className="size-4" />
      </Button>
    </>
  );
}
