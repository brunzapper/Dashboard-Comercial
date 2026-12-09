// Versão: 1.35 | Data: 08/12/2026
// v1.35 (08/12/2026): "Comparação e meta" — uma seção só, com interruptor no
//   cabeçalho; "Meses e dia útil" vive dentro dela; a Linha de meta antiga
//   abre convertida em comparação com meta (desenhada no gráfico).
// v1.34 (19/11/2026): seletor de campo (dimensão/métrica/filtro) organizado
//   por Base e tipo (organizeFieldOptions + FieldPicker — esquema por Base).
// v1.33 (10/10/2026): filtros do widget oferecem "Tem tarefa" (estado + janela
//   de dias) — opção de task-filter-options; a lógica fica fora deste arquivo.
// v1.32 (02/10/2026) — também: (f) widget "Base do Dashboard" ganha seção
//   própria (quais dados aparecem, mês e distribuição da linha nova) — antes
//   `baseManual.series` só era gravado pelo preset e `defaultMonth` nunca era
//   lido; (g) a Tabela de metas sai da lista de tipos (HIDDEN_VISUAL_TYPES).
// v1.32 (02/10/2026): Tree compreensível pela UI. (a) MAPA escolhido numa
//   lista dos mapas da org (+ "Novo mapa"), em vez de digitar a chave; (b)
//   "Mostrar só o galho" por um seletor dos nós do mapa (antes: digitar
//   `preset:<chave>`); (c) meses fixos pelo seletor de meses (antes:
//   "2026-10, 2026-11" digitado); (d) texto que explica DE ONDE vêm os
//   números dos cartões (metas, realizado, projetado); (e) o save PRESERVA as
//   chaves que vivem fora deste formulário (`canvas`/`presentation`, da
//   Aparência) — antes salvar o builder as apagava.
// Versão: 1.31 | Data: 01/10/2026
// v1.31 (01/10/2026): Tree — "Meses fixos" dos nós de indicador
//   (`tree.months`, mapa livre).
// v1.30 (01/10/2026): (a) TABELA DE METAS ('metas', 0149) — seção própria
//   (GoalTableSection) e `settings.goalTable` gravado pela régua única
//   (sanitizeGoalTableSettings); o bloco de bases/dimensões/métricas não se
//   aplica a ela. (b) Tree: "Mostrar só o galho" (`tree.rootRef`).
// v1.29 (01/10/2026): Tree — vocabulário "branch" nos textos da Root, e o
//   filtro "O que exibir" deixa de oferecer Anotação (ela nunca é escondida:
//   escondê-la fazia a branch recém-criada sumir).
// v1.28 (30/09/2026): Tree — "Como desenhar" (Lista | Root) e, na Root, para
//   onde os galhos abrem por padrão. A chave do mapa LIVRE passa a ser
//   normalizada e, vazia, gerada no save: sem ela o mapa não tinha onde morar.
//   Com fonte Livre a "forma" some — o mapa é sempre o parentesco desenhado.
// v1.27 (17/09/2026): chip "Base manual" no dropdown de métrica. Na v1.26 as
//   séries iam sem `chips` e, pela regra do Combobox, apareciam sob TODOS os
//   chips — inclusive os de Base, às quais não pertencem, e sem jeito de
//   isolá-las. Chip próprio resolve os dois lados; ele é opt-in em
//   `sourceChips` para não criar chip vazio em dimensão/filtro/coluna.
// Versão: 1.26 | Data: 17/09/2026
// v1.26 (17/09/2026): a BASE MANUAL (0142) entra no dropdown "Campo da
//   métrica", grupo "Base manual" — antes o número digitado só era alcançável
//   depois de escolher "ƒ Métrica calculada" e caçá-lo no editor de fórmula,
//   e era essa a queixa ("tentei adicionar como Métrica e não achei"). O
//   ENGINE já resolvia `field: "manual:<chave>"` (parseManualRef em
//   engine.ts, com testes) — faltava só a oferta. Métrica manual não tem
//   agregação (o valor É a soma dos lançamentos), nem menu de campo, nem
//   Bases: os três controles somem na linha.
// Versão: 1.25 | Data: 07/09/2026
// v1.25 (07/09/2026): (a) as opções de "Período de cada coluna" saem de
//   KANBAN_DATE_BUCKET_LABELS (lib/kanban/types.ts) — rótulo com dono único,
//   compartilhado com o SPEC de importação por IA; (b) CORREÇÃO: o `clean`
//   que RECONSTRÓI settings.kanban no ramo "registros" passa a re-emitir
//   `writeBack` e `tasks`. Eles são editados fora do builder (popover de
//   colunas → saveWidgetSettings) e `clean` substitui o objeto inteiro:
//   salvar o widget pelo builder DESLIGAVA o write-back em silêncio — o
//   mesmo furo que o allocationFieldKey já tinha resolvido ao lado.
// v1.25 (09/09/2026): Opções avançadas ganham o "Clique na linha" (só na lista
//   de registros): abre o detalhe, as tarefas ou um atributo do registro sem
//   sair do dashboard. Ausente = tabela sem clique, como sempre foi.
// v1.24 (12/08/2026): Opções avançadas ganham o toggle "Botão '+' para criar
//   registro" (settings.showAddRecord) — só lista de registros com UMA Base
//   raiz de criação manual (manualEntryRootSource); o save limpa a chave
//   quando o widget desqualifica (troca de base/modo).
// v1.23 (03/08/2026): listas "Aplicar a" dos filtros (filtro/filtro_campo)
//   passam a ofertar widgets de TODAS as abas (prop nova boardWidgets;
//   siblings segue só-da-aba p/ Páginas/posicionamento), agrupados por aba com
//   check-all tri-state (TargetTabChecklist). Persistência inalterada
//   (excludedTargets por id); a migração legada targets→excludedTargets agora
//   computa sobre o pool global (fiel ao runtime, que sempre foi global).
// v1.22 (28/07/2026): métricas expandidas do kanban — métrica do cabeçalho
//   com agregação escolhível (columnMetric; indicadores calculados no engine:
//   "Leads vinculados"/tarefas/idade + campos numéricos), até 3 indicadores
//   por card (card.badges; ausente = pill legado de tarefas) e campos extras
//   3-4 expostos (runtime já aceitava 4). Save path grava columnMetric/badges
//   explicitamente (o rebuild derrubaria chaves não copiadas); `metric` legado
//   só persiste enquanto columnMetric não existir.
// v1.21 (25/07/2026): novo tipo 'linha_divisoria' — compartilha o bloco de
//   config da forma (texto/atalho; kind fixo "linha", sem combobox) e o save
//   branch (spread do shape preserva o traçado); o combobox de Forma não
//   oferece mais "linha" para formas novas (exceto valor atual legado).
// v1.20 (23/07/2026): toggle "Aplicar filtro para todos os usuários" no
//   Filtro por campo (settings.valueScope 'all' — valor compartilhado via
//   célula __ff__; ausente = por usuário, comportamento atual).
// v1.19 (22/07/2026): picker "Opções visíveis" (blacklist hiddenOptions) nas
//   linhas do Filtro por campo (campos com dropdown: responsável/operação/
//   etapa/selecao) e dos filtros rápidos de responsável/operação — listas
//   buscadas lazy (listFilterOptionCandidates; selecao sai das defs locais);
//   poda no save (entry sem ocultas não grava a chave) e cleanQuickFilters
//   propaga hiddenOptions SÓ p/ responsável/operação.
// v1.18 (20/07/2026): receita "Taxa de conversão" no widget calculado e na
//   métrica ad-hoc; prévia agregada (previewAggregateFormula, opt-in) nos
//   editores de fórmula; "Salvar como campo reutilizável…" promove a métrica
//   ad-hoc a campo calculado_agg (FieldForm pré-preenchido; a métrica passa a
//   apontar p/ o campo salvo).
// v1.17 (20/07/2026): widget "calculado" e variáveis da calculadora usam o
//   FormulaEditor unificado (visual com cursor + paleta de funções + validação
//   viva); as variáveis ganharam o editor completo (antes texto-only).
// v1.16 (20/07/2026): UX de fórmulas — rótulos claros ("Escrever a fórmula
//   neste widget", "ƒ Métrica calculada (fórmula própria)…"), ajuda do campo
//   salvo com o trade-off reutilizável×local e hint "?" dos escopos de fonte
//   junto ao rótulo Fórmula do widget calculado (movido p/ dentro do editor).
// v1.15 (18/07/2026): "Formato do grupo" estendido à tabela AGREGADA (níveis
//   dim_<n> de data sem transform "por nome" — groupFormatEligible) e lista
//   "Fonte do dado" por dimensão unificada no modo registros (hierarquia de
//   fontes com fallback → RecordListColumn.unifiedSources, poda no save).
// v1.14 (18/07/2026): "Formato do grupo" por nível do "Agrupar por" (listas de
//   registros/entidades, colunas de data) — grava appearance.table.
//   groupDateFormats; o grupo funde/rotula pelo formato escolhido sem alterar
//   o formato da dimensão nas linhas expandidas.
// v1.13 (18/07/2026): seletor "Fontes da métrica" (Metric.sources) por linha
//   de métrica — opções do catálogo INTEIRO (ampliar é o ponto; diferente do
//   seletor dos filtros, restrito às fontes do widget) e normalização no save
//   (cleanMetricSources).
// v1.12 (18/07/2026): na EDIÇÃO o painel fecha ao salvar e o processamento é
//   sinalizado no card (prop onPendingChange espelha o pending do save; em
//   erro o painel reabre com o formulário intacto).
// v1.11 (17/07/2026): painel (SheetContent) com bg-muted e linhas de filtro
//   rápido com bg-card — cards brancos destacados sobre o fundo cinza.
// v1.10 (17/07/2026): todas as seções recolhíveis abrem fechadas (sem
//   defaultValue no Accordion) — expandir sob demanda; badges seguem resumindo.
// v1.9 (17/07/2026): modo Posicionar — na criação, o botão vira "Posicionar" e
//   entrega o input ao shell via onRequestPlacement (pré-criação em segundo
//   plano + clique no canvas define a posição). Rabos idênticos dos branches
//   do save() extraídos em commit(); newWidgetPosition parametrizado (w, h por
//   tipo, via DEFAULT_WIDGET_SIZE).
// v1.8 (15/07/2026): widget "Tabela Livre" (tabela_editavel) — branch no
//   save() (estrutura em settings.quickTable; grade padrão 3×3 na criação),
//   hint no formulário e botão "Desenhar no painel" (onRequestDraw fecha o
//   Sheet e arma o desenho no canvas com o título digitado).
// v1.7 (15/07/2026): widgets calculadora/nota/forma — seção de variáveis da
//   calculadora (nome + fórmula agregada), seção da forma (tipo/texto/atalho
//   via WidgetLinkPicker), hint da nota (texto é editado direto no card) e
//   branches próprios no save() (config em settings; sem dimensões/métricas).
// v1.6 (15/07/2026): correção da digitação no "Nome exibido" das métricas —
//   calcRefs memoizado (identidade estável p/ os editores de fórmula) e
//   updates de métrica/dimensão/filtro em forma funcional (sem snapshot
//   obsoleto); "Contagem de registros" também ganha o campo "Nome exibido".
// v1.5 (15/07/2026): filtros segmentados por fonte — cada linha de filtro ganha
//   o seletor "Fontes" (pass-through: só as fontes marcadas são restringidas).
// v1.4 (15/07/2026): formato "Percentual (%)" nas métricas calculadas ad-hoc
//   (resultPercent propagado/limpo na troca de campo).
// v1.3 (14/07/2026): merge com a main — métricas calculadas de agregados
//   (campos "Calculado (totais)" e sentinela 'calc:formula') portadas para o
//   layout em seções (a UI da linha vive em widget-builder-rows.tsx/MetricRow).
// v1.2 (13/07/2026): UX — bloco de dados reorganizado em seções recolhíveis
//   (Accordion) com badge de resumo; linhas de dimensão/métrica/filtro viram
//   cards (widget-builder-rows.tsx). Sem mudança de comportamento/salvamento.
// v1.1 (09/07/2026): Fase 8 — bloco "Fontes" (multi-seleção) + toggle "Quebrar
//   por fonte"; os campos unificados (correspondências) já vêm em `available`.
// Construtor de widget (Sheet): fontes→dimensões→métricas→filtros→visual.
// Monta um WidgetConfig e salva via create/updateWidget.
"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { MonthRangePicker } from "@/components/ui/month-range-picker";
import {
  MANUAL_SPREADS,
  MANUAL_SPREAD_LABELS,
  type ManualSpread,
} from "@/lib/manual-base/types";
import {
  listTreeMaps,
  loadTreeMapOutline,
  type TreeMapOption,
  type TreeOutlineNode,
} from "@/app/(app)/dashboards/tree-actions";
import {
  MoreVertical,
  Pencil,
  Plus,
  SquareDashedMousePointer,
  Trash2,
  Upload,
} from "lucide-react";

import { Accordion } from "@/components/ui/accordion";
import { ATTRIBUTE_REGISTRY } from "@/lib/attributes/registry";
import {
  normalizeMapKey,
  TREE_DIRECTION_LABELS,
  TREE_FILTERABLE_KINDS,
  TREE_LAYOUT_LABELS,
  TREE_NODE_KIND_LABELS,
  TREE_VIEW_LABELS,
  type TreeDirection,
  type TreeFilterableKind,
  type TreeLayout,
  type TreeView,
} from "@/lib/tree/model";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Combobox, type ComboboxOption } from "@/components/ui/combobox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldForm } from "@/components/campos/field-form";
import type { DataType, FieldDefinition } from "@/lib/records/types";
import type { RefOption } from "@/lib/records/date-operands";
import { FormulaEditor } from "@/components/formula/formula-editor";
import type { FormulaPreviewAdapter } from "@/components/formula/formula-preview";
import { RecipeStrip } from "@/components/formula/recipe-strip";
import { previewAggregateFormula } from "@/app/(app)/dashboards/formula-preview-actions";
import {
  DEFAULT_CUSTOM_COLUMNS,
  KANBAN_DATE_BUCKET_LABELS,
  KANBAN_MAX_BADGES,
  type KanbanAgg,
  type KanbanDateBucket,
  type KanbanMetricSpec,
  type KanbanSettings,
} from "@/lib/kanban/types";
import {
  defaultAggFor,
  encodeMetricSpec,
  kanbanMetricOptions,
  parseMetricSpec,
} from "@/lib/kanban/metrics";
import type { AgendaSettings } from "@/lib/agenda/types";
import { listTaskBoards } from "@/app/(app)/dashboards/kanban-actions";
import { validateFormula, type Formula } from "@/lib/records/formulas";
import {
  fieldAppliesToSource,
  isSubSource,
  manualEntryRootSource,
  planSourceLegs,
  subSourcesOf,
  toSourceKey,
  type SourceKey,
} from "@/lib/sources";
import {
  groupSourcesByFolder,
  IMPLICIT_FOLDER_LABEL,
} from "@/lib/source-folders";
import { useSources } from "@/components/sources-context";
import { useGoalMetrics } from "@/components/goal-metrics-context";
import { useManualAxes, useManualSeries } from "@/components/manual-series-context";
import {
  MANUAL_GROUP,
  manualRef,
  manualSeriesLabel,
  parseManualRef,
} from "@/lib/manual-base/types";
import {
  manualAxisDefaultLabel,
  manualAxisFieldOptions,
  manualAxisValueSource,
} from "@/components/dashboards/manual-axis-options";
import {
  TASK_FILTER_FIELD_OPTIONS,
  TASK_QUICK_FIELD_OPTIONS,
} from "@/components/dashboards/task-filter-options";
import { parseManualAxisRef } from "@/lib/manual-base/families";
import { MANUAL_COORD_OPS } from "@/lib/manual-base/coord-filters";
import { useSourceFolders } from "@/components/source-folders-context";
import {
  Sheet,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ResizableSheetContent } from "@/components/ui/resizable-sheet-content";
import { PreferredFieldChipsContext } from "@/components/fields/field-picker";
import { HelpHint } from "@/components/ui/help-hint";
import {
  DATE_TRANSFORMS,
  fieldLabel,
  type AvailableField,
} from "@/lib/widgets/fields";
import {
  DEFAULT_PERIOD_FIELD,
  PERIOD_PRESETS,
  type PeriodPresetKey,
} from "@/lib/widgets/period";
import {
  AGG_LABELS,
  DATE_AGG_LABELS,
  IMAGE_CLICK_LABELS,
  IMAGE_FIT_LABELS,
  SHAPE_KIND_LABELS,
  TRANSFORM_LABELS,
  VISUAL_TYPE_LABELS,
  VISUAL_TYPE_GROUPS,
  HIDDEN_VISUAL_TYPES,
  type Aggregation,
  type CalculatorVariable,
  type DateAgg,
  type Dimension,
  type FieldFilterEntry,
  type FieldFilterSettings,
  type FilterOp,
  type FilterSettings,
  type GridPosition,
  type WidgetData,
  type ImageClickAction,
  type ImageFit,
  type Metric,
  type CardConfig,
  type ComparisonSettings,
  type BusinessDayAlignSettings,
  type GoalLineSettings,
  type PeriodWindowSettings,
  type QuickFilterEntry,
  type GroupDateFormat,
  type RecordListColumn,
  type RowSource,
  type ShapeKind,
  type Transform,
  type VisualType,
  type Widget,
  type WidgetFilter,
  type WidgetLinkTarget,
} from "@/lib/widgets/types";
import { sanitizeHttpsUrl } from "@/lib/widgets/image-url";
import { widgetImageSrc } from "@/lib/widgets/image-asset";
import { RecordSearchCombobox } from "@/components/tarefas/record-search-combobox";
import { WidgetChart } from "./charts/widget-chart";
import { previewWidgetDraft } from "@/app/(app)/dashboards/deferred-widget-actions";
import { supportsDraftPreview } from "@/lib/widgets/draft-preview";
import { Loader2 } from "lucide-react";
import {
  ImagePrepareError,
  prepareImageForUpload,
} from "@/lib/widgets/image-compress";
import { newVarId } from "@/lib/widgets/calculator";
import { WidgetLinkPicker } from "@/components/dashboards/widget-link-picker";
import {
  cleanFilters as cleanFilterRows,
  decorateRefOptions,
  FILTER_OPS,
  fieldOptionLabel,
  fieldOptionTitle,
  opHasNoValue,
  MANUAL_CHIP_KEY,
  sourceChips,
  toFieldOptions,
} from "@/lib/widgets/filter-ops";
import { organizeFieldOptions } from "@/lib/widgets/field-picker";
import { splitCoreDefs } from "@/lib/records/core-defs";
import { useSourceLabels } from "@/components/source-labels-context";
import { filterTargetSources } from "@/lib/widgets/filter-sources";
import {
  cleanMetricSources,
  metricTargetSources,
} from "@/lib/widgets/metric-sources";
import {
  CALC_METRIC_FIELD,
  validateCondAggRefs,
} from "@/lib/widgets/calc-metrics";
import {
  availableAggCatalogInput,
  buildAggOperandCatalog,
} from "@/lib/widgets/agg-catalog";
import { perRecordCalcOperands } from "@/lib/records/calc-operands";
import {
  BuilderSection,
  DimensionRow,
  FilterRow,
  MetricRow,
  VisibleOptionsPicker,
} from "@/components/dashboards/widget-builder-rows";
import type { FilterValueSource } from "@/components/filters/filter-value-picker";
import { BOOLEAN_FILTER_OPTIONS } from "@/lib/records/boolean-values";
import { ComparisonSection } from "@/components/dashboards/widget-builder-comparison";
import { BusinessDayFields } from "@/components/dashboards/widget-builder-goals";
import { CardModeSection } from "@/components/dashboards/card-mode-section";
import { cleanMonthKeys } from "@/lib/indicators/model";
import type { TreeSettings } from "@/lib/widgets/types";
import { TargetTabChecklist } from "@/components/dashboards/target-tab-checklist";
import { groupByLevels } from "@/lib/widgets/appearance";
import { DATE_FORMAT_LABELS, DATE_FORMATS } from "@/lib/widgets/format";
import { isLabelTransform } from "@/lib/widgets/date-buckets";
import {
  createWidget,
  listFilterOptionCandidates,
  updateWidget,
  type WidgetInput,
} from "@/app/(app)/dashboards/actions";
import { findFreePosition, posOf } from "@/lib/widgets/grid-placement";
import { BASE_COLS } from "@/lib/widgets/grid-space";
import { DEFAULT_WIDGET_SIZE } from "@/lib/widgets/widget-defaults";
import { defaultQuickTable } from "@/lib/widgets/quick-table/model";

const FILTER_OP_OPTIONS: ComboboxOption[] = FILTER_OPS.map((o) => ({
  value: o.op,
  label: o.label,
}));

// Id estável de um filtro rápido (chave do valor persistido em
// dashboard_table_cells). Fora do componente: só roda em handlers.
function newQuickId(): string {
  return `qf_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

// Texto do cabeçalho do painel conforme o tipo — "bases, dimensões, métricas…"
// só vale para widgets de DADOS (auditoria de UX 28/11/2026).
function builderDescription(t: VisualType): string {
  switch (t) {
    case "nota":
      return "Texto livre do painel. Aceita formatação, cálculos {= … } e links.";
    case "forma":
    case "linha_divisoria":
      return "Elemento visual de apoio. Cores e traço ficam em Aparência.";
    case "imagem":
      return "Mostra uma imagem. Informe a URL e como ela se ajusta ao card.";
    case "calculadora":
      return "Calculadora de bolso, com variáveis opcionais dos seus campos.";
    case "filtro":
      return "Controle de período que filtra os widgets escolhidos abaixo.";
    case "filtro_campo":
      return "Controles de campo que filtram os widgets escolhidos abaixo.";
    case "agenda":
      return "Calendário de tarefas e anotações, com uma base opcional.";
    case "kanban":
      return "Quadro de cards por coluna, a partir de uma base de registros.";
    case "tree":
      return "Mapa de nós de um registro (tarefas, comentários, alterações).";
    case "tabela_editavel":
      return "Planilha editável dentro do painel, com fórmulas.";
    default:
      return "Escolha as bases, dimensões, métricas, filtros e o visual.";
  }
}

function WidgetBuilderInner({
  onCreated,
  dashboardId,
  available,
  widget,
  siblings = [],
  boardWidgets,
  trigger,
  canManageFields = false,
  fields = [],
  currencyOptions,
  tabs = [],
  activeTabId,
  layoutById,
  canvasCols,
  onRequestDraw,
  onRequestPlacement,
  open: controlledOpen,
  onOpenChange,
  onPendingChange,
}: {
  // v2.0 (28/11/2026): avisa o wrapper após CRIAR — ele remonta o builder com o
  // formulário limpo (antes o "Novo widget" reabria com título/tipo/bases do
  // widget anterior).
  onCreated?: () => void;
  dashboardId: string;
  available: AvailableField[];
  widget?: Widget;
  siblings?: Widget[];
  // TODOS os widgets do board (todas as abas) — alimenta só as listas
  // "Aplicar a" dos filtros (o runtime dos filtros é global ao dashboard).
  // `siblings` segue sendo os widgets da ABA (Páginas/posicionamento dependem
  // disso); ausente, as listas caem em `siblings` (comportamento antigo).
  boardWidgets?: Widget[];
  trigger?: React.ReactNode;
  canManageFields?: boolean;
  // Definições completas dos campos personalizados (p/ o ⋮ "Configurar campo").
  fields?: FieldDefinition[];
  // Moedas habilitadas (repassadas ao FieldForm embutido).
  currencyOptions?: ComboboxOption[];
  tabs?: { id: string; name: string; color?: string }[];
  activeTabId?: string;
  // Layout otimista do shell (posições correntes) e largura do canvas — usados
  // só na CRIAÇÃO, para posicionar o widget novo no primeiro espaço livre da
  // aba destino. Opcionais: os pontos que montam o builder para edição não
  // precisam passar.
  layoutById?: Record<string, GridPosition>;
  canvasCols?: number;
  // Tabela Livre: em vez de salvar direto, fecha o painel e arma o modo
  // "desenhar no canvas" (o retângulo dimensiona widget e linhas/colunas). O
  // título digitado viaja no callback. Só oferecido na CRIAÇÃO.
  onRequestDraw?: (title: string | null) => void;
  // Modo Posicionar (só CRIAÇÃO): em vez de salvar direto, fecha o painel e
  // entrega o input pronto (com posição fallback) ao shell, que pré-cria o
  // widget em segundo plano e arma o clique de posicionamento no canvas. O
  // botão "Salvar widget" vira "Posicionar" quando este callback existe.
  onRequestPlacement?: (input: WidgetInput) => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  // Espelha o pending do save para quem monta o builder (o WidgetCard usa para
  // exibir o overlay de processamento no card enquanto o painel está fechado).
  onPendingChange?: (pending: boolean) => void;
}) {
  const router = useRouter();
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const open = controlledOpen ?? uncontrolledOpen;
  const setOpen = onOpenChange ?? setUncontrolledOpen;
  const [fieldSheetOpen, setFieldSheetOpen] = useState(false);
  // Campo em edição pelo ⋮ "Configurar campo" (null = criação de novo campo).
  const [editingField, setEditingField] = useState<FieldDefinition | null>(null);
  const [pending, startTransition] = useTransition();
  const [livePreview, setLivePreview] = useState(false);
  const [preview, setPreview] = useState<{
    key: string;
    data?: WidgetData;
    message?: string;
  } | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    onPendingChange?.(pending);
  }, [pending, onPendingChange]);

  // Definição personalizada por trás de um `custom:<key>` (p/ o ⋮).
  const fieldDefOf = (fieldStr: string): FieldDefinition | undefined =>
    fieldStr.startsWith("custom:")
      ? fields.find((f) => f.field_key === fieldStr.slice("custom:".length))
      : undefined;

  // Menu ⋮ ao lado de uma dimensão/métrica: abre a config do campo. Só p/ admins
  // (canManageFields); item desabilitado em campos do núcleo/unificados (sem def).
  const renderFieldMenu = (fieldStr: string) => {
    if (!canManageFields) return null;
    const def = fieldDefOf(fieldStr);
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Configurar campo"
          >
            <MoreVertical className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            disabled={!def}
            onSelect={(e) => {
              e.preventDefault();
              if (!def) return;
              setEditingField(def);
              setFieldSheetOpen(true);
            }}
          >
            <Pencil className="size-4" /> Configurar campo
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  };

  const [title, setTitle] = useState(widget?.title ?? "");
  const [visualType, setVisualType] = useState<VisualType>(
    widget?.visual_type ?? "barra"
  );

  // Widget KANBAN: config própria (lib/kanban/types.ts) em settings.kanban.
  const [kanbanCfg, setKanbanCfg] = useState<KanbanSettings>(
    widget?.settings?.kanban ?? {
      mode: "registros",
      groupField: "stage",
      card: { titleField: "title" },
    }
  );
  const patchKanban = (p: Partial<KanbanSettings>) =>
    setKanbanCfg((k) => ({ ...k, ...p }));

  // Widget AGENDA: config própria (lib/agenda/types.ts) em settings.agenda.
  const [agendaCfg, setAgendaCfg] = useState<AgendaSettings>(
    widget?.settings?.agenda ?? { showTasks: true, defaultView: "month" }
  );
  const patchAgenda = (p: Partial<AgendaSettings>) =>
    setAgendaCfg((a) => ({ ...a, ...p }));
  // Kanbans dedicados de tarefas (destino do widget kanban modo tarefas) —
  // carregados sob demanda ao entrar no tipo/modo.
  const [taskBoards, setTaskBoards] = useState<
    { id: string; name: string }[] | null
  >(null);
  useEffect(() => {
    if (visualType !== "kanban" || kanbanCfg.mode !== "tarefas") return;
    if (taskBoards !== null) return;
    void listTaskBoards().then(setTaskBoards);
  }, [visualType, kanbanCfg.mode, taskBoards]);
  // No modo lista, as colunas exibidas são as Dimensões. Para widgets de lista
  // já existentes (que guardavam settings.columns), semeia as Dimensões a partir
  // delas para não "perder" as colunas ao abrir o editor.
  const initialDimensions: Dimension[] =
    widget?.settings?.rowMode === "records" &&
    (widget?.settings?.columns?.length ?? 0) > 0
      ? widget!.settings!.columns!.map((c) => ({
          field: c.field,
          label: c.label,
          transform: c.transform ?? "none",
          weekMode: c.weekMode,
        }))
      : (widget?.dimensions ?? []);
  const [dimensions, setDimensions] = useState<Dimension[]>(initialDimensions);
  const [metrics, setMetrics] = useState<Metric[]>(
    widget?.metrics ?? [{ field: "*", agg: "count" }]
  );
  const [filters, setFilters] = useState<WidgetFilter[]>(widget?.filters ?? []);
  const [sources, setSources] = useState<SourceKey[]>(widget?.sources ?? []);
  const [splitBySource, setSplitBySource] = useState<boolean>(
    widget?.split_by_source ?? false
  );
  // SUB-FONTES (0078): subs a tratar como perna INDEPENDENTE ("conviver") em vez
  // de absorvidas pela pai. Só relevante quando a sub E a pai estão selecionadas.
  const [coexistSubSources, setCoexistSubSources] = useState<SourceKey[]>(
    widget?.settings?.coexistSubSources ?? []
  );
  // Exibição das sub-bases em pernas múltiplas (24/07/2026): empilhado (default),
  // total somado (sem a coluna "Base") ou lado a lado. Só tem efeito quando a
  // seleção gera pernas extras (2+ subs da mesma base, ou sub "conviver").
  const [subSeriesMode, setSubSeriesMode] = useState<
    "stacked" | "total" | "grouped"
  >(widget?.settings?.subSeriesMode ?? "stacked");

  // Aparência de tabela editada já no builder (Parte 2/3): orientação (normal x
  // transposta) e "Agrupar por" (dimensão que vira seções recolhíveis c/ subtotais).
  const [tableOrientation, setTableOrientation] = useState<"rows" | "columns">(
    widget?.settings?.appearance?.table?.orientation ?? "rows"
  );
  // Níveis de "Agrupar por" (hierarquia; 1º = grupo principal, demais aninhados).
  const [tableGroupBy, setTableGroupBy] = useState<string[]>(
    groupByLevels(widget?.settings?.appearance?.table?.groupBy)
  );
  // Transposta: dimensão que vira as colunas do topo ("" = automático, a 1ª).
  const [tableColDim, setTableColDim] = useState<string>(
    widget?.settings?.appearance?.table?.colDim ?? ""
  );
  // "Formato do grupo" por nível do "Agrupar por" (só modo lista, colunas de
  // data). Ausência da chave = "Herdar da dimensão" (comportamento original).
  const [tableGroupFormats, setTableGroupFormats] = useState<
    Record<string, string>
  >(widget?.settings?.appearance?.table?.groupDateFormats ?? {});

  // Modo "registros individuais" (Fase 1): tabela lista 1 linha por entidade.
  // As colunas vêm das Dimensões (painel unificado); campos personalizados não
  // calculados ficam editáveis por padrão (respeitando editable_by_roles) e
  // gravam de volta na entidade listada (registro/responsável/operação).
  const [recordsMode, setRecordsMode] = useState<boolean>(
    widget?.settings?.rowMode === "records"
  );
  const [rowSource, setRowSource] = useState<RowSource>(
    widget?.settings?.rowSource ?? "records"
  );
  const isRecordList = visualType === "tabela" && recordsMode;
  // Lista de ENTIDADES (responsáveis/operações): sem orientação transposta. Listas
  // de Registros passam a suportar transposta como a tabela agregada.
  const isEntityList = isRecordList && rowSource !== "records";
  // Barra de busca/filtro embutida nas tabelas (ocultável). Default = visível.
  const [showFilterBar, setShowFilterBar] = useState<boolean>(
    widget?.settings?.showFilterBar !== false
  );
  // Botão "+" de criação manual na tabela modo lista (opt-in; só quando a
  // seleção é UMA Base raiz com manual_entry — ver supportsAddRecord abaixo).
  // Clique na linha (opções avançadas): o que abrir e, no modo atributo, qual.
  // --- Tree (visual_type 'tree'): a config que faltava. Sem ela o widget
  // nascia sem como ser configurado e renderizava o vazio para sempre.
  const isTreeWidget = visualType === "tree";
  const [treeSource, setTreeSource] = useState<"registro" | "livre">(
    widget?.settings?.tree?.source ?? "registro"
  );
  const [treeLayout, setTreeLayout] = useState<TreeLayout>(
    widget?.settings?.tree?.layout ?? "por_ocorrencia"
  );
  const [treeRecordId, setTreeRecordId] = useState<string>(
    widget?.settings?.tree?.recordId ?? ""
  );
  const [treeMapKey, setTreeMapKey] = useState<string>(
    widget?.settings?.tree?.mapKey ?? ""
  );
  // v1.29: só os tipos ainda filtráveis — "note" saiu da lista (a anotação
  // nunca é escondida) e um valor antigo gravado não deve voltar no save.
  const [treeKinds, setTreeKinds] = useState<TreeFilterableKind[]>(() =>
    (widget?.settings?.tree?.showKinds ?? []).filter((k) =>
      (TREE_FILTERABLE_KINDS as readonly string[]).includes(k)
    )
  );
  // v1.28: a visualização (Lista | Root) e a direção padrão dos galhos.
  const [treeView, setTreeView] = useState<TreeView>(
    widget?.settings?.tree?.view ?? "lista"
  );
  const [treeDirection, setTreeDirection] = useState<TreeDirection>(
    widget?.settings?.tree?.rootDirection ?? "h"
  );

  // v1.30 (01/10/2026): Tree — galho exibido (vazio = árvore inteira).
  const [treeRootRef, setTreeRootRef] = useState<string>(
    widget?.settings?.tree?.rootRef ?? ""
  );
  // v1.31: meses fixos dos nós de indicador. v1.32: lista (seletor de meses).
  const [treeMonths, setTreeMonths] = useState<string[]>(
    widget?.settings?.tree?.months ?? []
  );
  // v1.32: Base do Dashboard (base_manual).
  const isManualBaseWidget = visualType === "base_manual";
  const [bmSeries, setBmSeries] = useState<string[]>(
    widget?.settings?.baseManual?.series ?? []
  );
  const [bmMonth, setBmMonth] = useState<string[]>(
    widget?.settings?.baseManual?.defaultMonth ? [widget.settings.baseManual.defaultMonth] : []
  );
  const [bmSpread, setBmSpread] = useState<ManualSpread | "">(
    widget?.settings?.baseManual?.defaultSpread ?? ""
  );
  // v1.32: mapas existentes e os nós do mapa escolhido (seletor de galho).
  const [treeMaps, setTreeMaps] = useState<TreeMapOption[] | null>(null);
  const [treeNewMap, setTreeNewMap] = useState(false);
  const [treeOutline, setTreeOutline] = useState<{
    key: string;
    nodes: TreeOutlineNode[];
  } | null>(null);
  useEffect(() => {
    if (!isTreeWidget || treeSource !== "livre") return;
    let alive = true;
    listTreeMaps()
      .then((m) => {
        if (alive) setTreeMaps(m);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [isTreeWidget, treeSource]);
  const treeOutlineKey = normalizeMapKey(treeMapKey);
  useEffect(() => {
    if (!isTreeWidget || treeSource !== "livre" || !treeOutlineKey) return;
    let alive = true;
    loadTreeMapOutline(treeOutlineKey)
      .then((nodes) => {
        if (alive) setTreeOutline({ key: treeOutlineKey, nodes });
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [isTreeWidget, treeSource, treeOutlineKey]);
  const treeOutlineNodes =
    treeOutline && treeOutline.key === treeOutlineKey ? treeOutline.nodes : null;
  // v1.30 (01/10/2026): Tabela de metas (0149).

  const [rowActionKind, setRowActionKind] = useState<string>(
    widget?.settings?.rowAction?.kind ?? "none"
  );
  const [rowActionAttr, setRowActionAttr] = useState<string>(
    widget?.settings?.rowAction?.attributeKey ?? "tree"
  );
  const [showAddRecord, setShowAddRecord] = useState<boolean>(
    widget?.settings?.showAddRecord === true
  );

  // Filtros rápidos (dropdowns no card): Responsável, Operação e datas nos
  // formatos das dimensões. Config aqui (settings.quickFilters); os VALORES
  // selecionados persistem em dashboard_table_cells ('__qf__'), compartilhados
  // entre usuários. Ids preservados na edição (chave do valor persistido).
  const [quickFilters, setQuickFilters] = useState<QuickFilterEntry[]>(
    widget?.settings?.quickFilters ?? []
  );
  const cleanQuickFilters = (): QuickFilterEntry[] =>
    quickFilters
      .filter((e) => e.field)
      .map((e) => {
        const af = available.find((a) => a.field === e.field);
        const out: QuickFilterEntry = { id: e.id || newQuickId(), field: e.field };
        if (af?.isDate && e.transform && e.transform !== "none") {
          out.transform = e.transform;
          if (e.transform === "week_month") out.weekMode = e.weekMode;
        }
        if (e.label?.trim()) out.label = e.label.trim();
        // Blacklist de opções ocultas: SÓ p/ responsável/operação (escopo do
        // picker) — este rebuild é whitelist de chaves, então sem esta linha a
        // config se perderia em todo save.
        if (
          (e.field === "responsible_id" || e.field === "operation_id") &&
          e.hiddenOptions &&
          e.hiddenOptions.length > 0
        )
          out.hiddenOptions = e.hiddenOptions.filter(Boolean);
        return out;
      });
  // Tipos que exibem filtros rápidos: tabelas, gráficos, KPI e calculado.
  const supportsQuickFilters =
    visualType === "tabela" ||
    visualType === "barra" ||
    visualType === "barra_horizontal" ||
    visualType === "linha" ||
    visualType === "pizza" ||
    visualType === "funil" ||
    visualType === "kpi" ||
    visualType === "calculado";

  // Dimensões dinâmicas (por eixo): o widget cresce p/ caber o conteúdo, sem
  // encolher abaixo do tamanho configurado. Só p/ tabela + gráficos.
  const [autoWidth, setAutoWidth] = useState<boolean>(
    widget?.settings?.autoSize?.width ?? false
  );
  const [autoHeight, setAutoHeight] = useState<boolean>(
    widget?.settings?.autoSize?.height ?? false
  );
  // Tipos que suportam dimensão dinâmica: tabela e gráficos (não kpi/calc/filtro).
  const supportsAutoSize =
    visualType === "tabela" ||
    visualType === "barra" ||
    visualType === "barra_horizontal" ||
    visualType === "linha" ||
    visualType === "pizza" ||
    visualType === "funil";

  // Comparação com período anterior (settings.comparison): só nos widgets
  // AGREGADOS (tabela agregada, gráficos e Card) — o modo lista de registros
  // não tem valor agregado p/ comparar.
  // (08/12/2026): a "Linha de meta" antiga (settings.goalLine) foi
  // absorvida pela comparação com meta — widget com a linha ligada e SEM
  // comparação abre já convertido (salvar grava comparison base "goal" e
  // limpa goalLine). Com comparação de período junto, a linha antiga fica
  // preservada e o bloco de dia útil oferece removê-la.
  const legacyGoalLine = widget?.settings?.goalLine;
  const migrateGoalLine = Boolean(
    legacyGoalLine?.enabled && !widget?.settings?.comparison?.enabled
  );
  const [comparison, setComparison] = useState<ComparisonSettings>(() =>
    migrateGoalLine && legacyGoalLine
      ? {
          enabled: true,
          base: "goal",
          goalMetric: legacyGoalLine.metric?.trim() || "mrr",
          goalMode: legacyGoalLine.mode === "pace" ? "pace" : "full",
          goalScope:
            legacyGoalLine.scope === "operation" ||
            legacyGoalLine.scope === "responsible"
              ? legacyGoalLine.scope
              : "auto",
          goalOperationId: legacyGoalLine.operationId ?? null,
          goalResponsibleId: legacyGoalLine.responsibleId ?? null,
          goalLine: true,
          ...(legacyGoalLine.label ? { goalLineLabel: legacyGoalLine.label } : {}),
          ...(legacyGoalLine.color ? { goalLineColor: legacyGoalLine.color } : {}),
        }
      : (widget?.settings?.comparison ?? {})
  );
  // Dia útil e meta (20/07/2026): alinhamento "mesmo dia útil" (gráficos e
  // tabela agregada com dimensão mensal) e linha de meta (gráficos de
  // barra/linha). Resolvidos no engine; ver lib/widgets/types.ts.
  const [bdAlign, setBdAlign] = useState<BusinessDayAlignSettings>(
    widget?.settings?.businessDayAlign ?? {}
  );
  // Janela de períodos equivalentes (settings.periodWindow): dropdown de meses
  // no card. undefined = janela desligada.
  const [periodWindow, setPeriodWindow] = useState<
    PeriodWindowSettings | undefined
  >(widget?.settings?.periodWindow ?? undefined);
  const [goalLine, setGoalLine] = useState<GoalLineSettings>(
    migrateGoalLine ? {} : (widget?.settings?.goalLine ?? {})
  );
  const supportsGoalLine =
    visualType === "barra" ||
    visualType === "barra_horizontal" ||
    visualType === "linha";
  const supportsBdAlign =
    supportsGoalLine || (visualType === "tabela" && !isRecordList);
  // (o Card de "Data atual" fica de fora — gate `!kpiToday` nos usos, pois o
  // estado kpiToday é declarado mais abaixo.)
  const supportsComparison =
    (visualType === "tabela" && !isRecordList) ||
    visualType === "barra" ||
    visualType === "barra_horizontal" ||
    visualType === "linha" ||
    visualType === "pizza" ||
    visualType === "funil" ||
    visualType === "kpi";

  // Flags por coluna no modo lista: editável + gravar no Bitrix. Semeadas das
  // colunas existentes (RecordListColumn.editable/writeBack).
  const [columnFlags, setColumnFlags] = useState<
    Record<string, { editable?: boolean; writeBack?: boolean }>
  >(() => {
    const m: Record<string, { editable?: boolean; writeBack?: boolean }> = {};
    for (const c of widget?.settings?.columns ?? [])
      m[c.field] = { editable: c.editable, writeBack: c.writeBack };
    return m;
  });
  const setColumnFlag = (
    field: string,
    patch: { editable?: boolean; writeBack?: boolean }
  ) =>
    setColumnFlags((prev) => ({ ...prev, [field]: { ...prev[field], ...patch } }));
  // Agregação por período (só p/ colunas de data no modo registros).
  const [columnAgg, setColumnAgg] = useState<Record<string, DateAgg>>(() => {
    const m: Record<string, DateAgg> = {};
    for (const c of widget?.settings?.columns ?? []) if (c.agg) m[c.field] = c.agg;
    return m;
  });
  // Hierarquia de fontes das colunas unificadas (só modo registros): ordem de
  // prioridade com fallback (RecordListColumn.unifiedSources).
  const [columnUnifiedSources, setColumnUnifiedSources] = useState<
    Record<string, SourceKey[]>
  >(() => {
    const m: Record<string, SourceKey[]> = {};
    for (const c of widget?.settings?.columns ?? [])
      if (c.unifiedSources?.length) m[c.field] = c.unifiedSources;
    return m;
  });
  // Editabilidade "legada": widgets antigos deixavam custom não calculado editável.
  const legacyEditable = (field: string) =>
    field.startsWith("custom:") &&
    (available.find((a) => a.field === field)?.editableCapable ?? false);
  const effEditable = (field: string): boolean =>
    columnFlags[field]?.editable ?? legacyEditable(field);

  // Fórmula da "Métrica calculada" (visual_type 'calculado').
  const [formula, setFormula] = useState<Formula>(
    widget?.settings?.formula ?? { tokens: [] }
  );
  // Widget 'calculado' apontando p/ um campo "Calculado (totais)" salvo em
  // /campos ('custom:<key>'); vazio = fórmula própria (formula acima).
  const [calcField, setCalcField] = useState<string>(
    widget?.settings?.calcField ?? ""
  );
  // Fórmula aplicada por uma RECEITA (o editor lê `initial` só na montagem —
  // o nonce o remonta já preenchido).
  const [calcRecipeFormula, setCalcRecipeFormula] = useState<Formula | null>(
    null
  );
  const [calcRecipeNonce, setCalcRecipeNonce] = useState(0);
  // "Salvar como campo reutilizável": preset do FieldForm inline (tipo +
  // fórmula) e, ao criar, qual métrica ad-hoc passa a apontar p/ o campo salvo.
  const [fieldPreset, setFieldPreset] = useState<{
    dataType: DataType;
    formula: Formula | null;
    replaceMetricIndex?: number;
  } | null>(null);
  // Prévia AGREGADA (opt-in; custa RPCs como um widget): fórmula avaliada por
  // runCalculatedWidget com as fontes/filtros correntes do builder, sem o
  // período da barra (o builder não o conhece — o selo avisa).
  const aggPreview = (
    previewSources: SourceKey[],
    resultPercent: boolean,
    resultCurrency: string | null
  ): FormulaPreviewAdapter => ({
    title: "Prévia do resultado",
    manualStart: true,
    run: (f) =>
      previewAggregateFormula({
        formulaJson: JSON.stringify(f),
        sources: previewSources,
        filters,
        resultPercent,
        resultCurrency,
      }),
  });

  // Calculadora: variáveis nomeadas (fórmulas agregadas computadas no servidor
  // com filtros+período do widget; inseridas na expressão do card como [Nome]).
  const [calcVariables, setCalcVariables] = useState<CalculatorVariable[]>(
    widget?.settings?.calculator?.variables ?? []
  );
  const updateVariable = (i: number, patch: Partial<CalculatorVariable>) =>
    setCalcVariables((prev) => {
      const next = [...prev];
      next[i] = { ...prev[i], ...patch };
      return next;
    });

  // Forma (figura geométrica): tipo, texto interno e atalho para widget.
  const [shapeKind, setShapeKind] = useState<ShapeKind>(
    widget?.settings?.shape?.kind ?? "retangulo_arredondado"
  );
  const [shapeText, setShapeText] = useState<string>(
    widget?.settings?.shape?.text ?? ""
  );
  const [shapeLink, setShapeLink] = useState<WidgetLinkTarget | undefined>(
    widget?.settings?.shape?.link
  );

  // Imagem: arquivo ENVIADO (assetId), ajuste (object-fit), alt e ação de
  // clique (nada/lightbox/link personalizado). Widget antigo por link (`url`)
  // segue sem imagem até enviar um arquivo.
  const [imageAssetId, setImageAssetId] = useState<string>(
    widget?.settings?.image?.assetId ?? ""
  );
  const hadLegacyImageUrl = Boolean(widget?.settings?.image?.url);
  const [imageUploading, setImageUploading] = useState(false);
  const [imageUploadError, setImageUploadError] = useState<string | null>(null);
  const [imageUploadNote, setImageUploadNote] = useState<string | null>(null);
  const imageFileRef = useRef<HTMLInputElement>(null);
  async function uploadImage(file: File) {
    setImageUploadError(null);
    setImageUploadNote(null);
    setImageUploading(true);
    try {
      // Reduz/recodifica no navegador: imagem grande é aceita em vez de recusada.
      const prepared = await prepareImageForUpload(file);
      const body = new FormData();
      body.set("file", prepared.file);
      body.set("dashboardId", dashboardId);
      const res = await fetch("/api/widget-images", { method: "POST", body });
      const out = (await res.json().catch(() => ({}))) as {
        id?: string;
        error?: string;
      };
      if (!res.ok || !out.id) {
        setImageUploadError(out.error ?? "Não foi possível enviar a imagem.");
        return;
      }
      setImageAssetId(out.id);
      setImageUploadNote(prepared.note);
    } catch (e) {
      setImageUploadError(
        e instanceof ImagePrepareError
          ? e.message
          : "Falha de rede ao enviar a imagem."
      );
    } finally {
      setImageUploading(false);
    }
  }
  const [imageFit, setImageFit] = useState<ImageFit>(
    widget?.settings?.image?.fit ?? "contain"
  );
  const [imageAlt, setImageAlt] = useState<string>(
    widget?.settings?.image?.alt ?? ""
  );
  const [imageClick, setImageClick] = useState<ImageClickAction>(
    widget?.settings?.image?.click?.action ?? "none"
  );
  const [imageHref, setImageHref] = useState<string>(
    widget?.settings?.image?.click?.href ?? ""
  );

  // KPI "Data atual": card que mostra o dia de hoje (Brasília). Não usa
  // métrica/RPC — o valor é resolvido no engine (runKpi) via settings.mode.
  // Modos novos do Card (settings.card): registro (argmax/argmin), ranking,
  // lista e fórmula. `mode` ausente = número agregado (comportamento original).
  const [cardCfg, setCardCfg] = useState<CardConfig>(
    widget?.settings?.card ?? {}
  );
  const [kpiToday, setKpiToday] = useState<boolean>(
    widget?.settings?.mode === "data_atual"
  );
  const [kpiTodayLabel, setKpiTodayLabel] = useState<string>(
    widget?.settings?.label ?? "Data atual"
  );

  // Aba (id) a que o widget pertence. Novo widget nasce na aba ativa; ao editar,
  // mantém a sua. Só relevante quando o dashboard tem abas configuradas.
  const [tabId, setTabId] = useState<string>(
    widget?.settings?.tab ?? activeTabId ?? ""
  );
  function toggleSource(key: SourceKey) {
    setSources((prev) =>
      prev.includes(key) ? prev.filter((s) => s !== key) : [...prev, key]
    );
  }

  // Config do widget de filtro de período (visual_type 'filtro'). Exclui campos
  // sintéticos (displayOnly, ex.: "Data atual"): não existem no banco, então não
  // podem ser campo de filtro de período (que vai para o RPC). Exclui também
  // `match:` (subconsulta do registro casado — o RPC não a aceita como coluna
  // do `@period`); `unified:` fica, resolvido por fonte no servidor.
  const dateFields = available.filter(
    (f) => f.isDate && !f.displayOnly && !f.field.startsWith("match:")
  );
  const [filterField, setFilterField] = useState(
    widget?.settings?.field ?? DEFAULT_PERIOD_FIELD
  );
  const [filterPreset, setFilterPreset] = useState(
    widget?.settings?.defaultPreset ?? ""
  );
  // Pool dos alvos de filtro: o board INTEIRO (todas as abas) quando quem
  // monta passa boardWidgets; fallback em siblings (só a aba) p/ call sites
  // antigos. O runtime dos filtros sempre foi global ao dashboard.
  const targetPool = boardWidgets ?? siblings;
  // Widgets que este filtro pode controlar (exclui a si mesmo, os controles e
  // forma/linha divisória/imagem, que não têm dados/período).
  const targetable = targetPool.filter(
    (s) =>
      s.id !== widget?.id &&
      s.visual_type !== "filtro" &&
      s.visual_type !== "filtro_campo" &&
      s.visual_type !== "forma" &&
      s.visual_type !== "linha_divisoria" &&
      s.visual_type !== "imagem"
  );
  // Alvos do filtro de período: guarda os DESMARCADOS (excludedTargets) — o
  // default é dinâmico ("todos, inclusive widgets criados depois"). Widget
  // legado com `targets` (whitelist congelada) abre com esses alvos marcados
  // e o re-save migra para excludedTargets. Com o pool global, a migração
  // exclui também widgets de OUTRAS abas fora da whitelist — fiel ao runtime
  // (a whitelist sempre valeu para o board inteiro; antes o re-save os
  // re-incluía em silêncio por só enxergar a aba ativa).
  const [filterExcluded, setFilterExcluded] = useState<string[]>(() => {
    const s = widget?.settings;
    if (s?.excludedTargets) return s.excludedTargets;
    if (s?.targets && s.targets.length > 0) {
      const legacy = s.targets;
      return targetable.filter((t) => !legacy.includes(t.id)).map((t) => t.id);
    }
    return [];
  });

  function toggleFilterExcluded(id: string) {
    setFilterExcluded((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  }

  // Check-all da aba nas listas "Aplicar a": adiciona/remove um LOTE de ids na
  // blacklist (snapshot dos widgets atuais da aba — o default dinâmico segue
  // global, widget futuro entra marcado).
  function bulkExclude(setter: React.Dispatch<React.SetStateAction<string[]>>) {
    return (ids: string[], exclude: boolean) =>
      setter((prev) => {
        const next = new Set(prev);
        for (const id of ids) {
          if (exclude) next.add(id);
          else next.delete(id);
        }
        return [...next];
      });
  }

  // Config do widget de "Filtro por campo" (visual_type 'filtro_campo').
  const [filterFields, setFilterFields] = useState<FieldFilterEntry[]>(
    widget?.settings?.fields ?? []
  );
  const [searchFieldRows, setSearchFieldRows] = useState<string[]>(
    widget?.settings?.searchFields ?? ["title"]
  );
  const [excludedTargets, setExcludedTargets] = useState<string[]>(
    widget?.settings?.excludedTargets ?? []
  );
  // Escopo do VALOR aplicado (settings.valueScope): marcado = compartilhado
  // entre todos os usuários (célula __ff__); desmarcado (default) = por usuário.
  const [ffSharedValue, setFfSharedValue] = useState(
    widget?.settings?.valueScope === "all"
  );
  // Widgets de dados que este filtro pode atingir (mesmas fontes; vazio = todas).
  const dataSiblings = targetPool.filter(
    (s) =>
      s.id !== widget?.id &&
      s.visual_type !== "filtro" &&
      s.visual_type !== "filtro_campo" &&
      s.visual_type !== "forma" &&
      s.visual_type !== "linha_divisoria" &&
      s.visual_type !== "imagem"
  );
  const affectedSiblings = dataSiblings.filter((s) => {
    const b = s.sources ?? [];
    if (sources.length === 0 || b.length === 0) return true;
    return sources.some((x) => b.includes(x));
  });
  function toggleExcluded(id: string) {
    setExcludedTargets((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  }

  // Fonte da lista de opções candidatas do picker "Opções visíveis" (blacklist
  // hiddenOptions). Espelha a precedência da page ao montar filterOptionsById:
  // responsável/operação/etapa explícitos (busca no servidor, lazy); senão a
  // def EFETIVA 'selecao' com options — core via override 0086 (ex.: pipeline;
  // ref = nome cru da coluna, nunca custom:) ou custom. Campo sem lista
  // (datas, unified:, match:, texto livre) → null (sem picker).
  const fieldDefSplit = useMemo(() => splitCoreDefs(fields), [fields]);
  const customDefsByKey = useMemo(
    () => new Map(fieldDefSplit.custom.map((f) => [f.field_key, f])),
    [fieldDefSplit]
  );
  type OptionCandidatesSource =
    | { kind: "responsible" | "operation" | "stage" }
    | { kind: "static"; options: { value: string; label: string }[] };
  function optionSourceFor(ref: string): OptionCandidatesSource | null {
    if (ref === "responsible_id") return { kind: "responsible" };
    if (ref === "operation_id") return { kind: "operation" };
    if (ref === "stage") return { kind: "stage" };
    const def = ref.startsWith("custom:")
      ? customDefsByKey.get(ref.slice("custom:".length))
      : fieldDefSplit.core.get(ref);
    // Sim/Não (09/12/2026): lista que grava true/false — nunca texto livre.
    if (
      def?.data_type === "booleano" ||
      available.find((a) => a.field === ref)?.isBoolean
    ) {
      return { kind: "static", options: BOOLEAN_FILTER_OPTIONS };
    }
    if (def?.data_type !== "selecao") return null;
    const opts = def.options ?? [];
    if (opts.length === 0) return null;
    return {
      kind: "static",
      options: opts.map((o) => ({ value: o, label: o })),
    };
  }
  // Cache das listas buscadas no servidor (por render do builder): o picker só
  // dispara a action no primeiro open; etapas variam com as fontes marcadas.
  const optionCandidatesCache = useRef(
    new Map<string, Promise<{ value: string; label: string }[]>>()
  );
  const loadOptionCandidates =
    (src: OptionCandidatesSource) =>
    (): Promise<{ value: string; label: string }[]> => {
      if (src.kind === "static") return Promise.resolve(src.options);
      const key =
        src.kind === "stage"
          ? `stage:${[...sources].sort().join(",")}`
          : src.kind;
      const cached = optionCandidatesCache.current.get(key);
      if (cached) return cached;
      const p = listFilterOptionCandidates(
        src.kind,
        src.kind === "stage" ? sources : undefined
      );
      optionCandidatesCache.current.set(key, p);
      return p;
    };

  // Picker de VALOR dos filtros (31/07/2026): relação/etapa/seleção ganham
  // dropdown de rótulos no lugar do texto cru. Relações GRAVAM O NOME (o
  // engine resolve nome→id→grupo em runtime — resolveFkFilterNames); etapa e
  // seleção gravam o próprio rótulo (semântica atual).
  const filterValueSource = (field: string): FilterValueSource | null => {
    const src = optionSourceFor(field);
    if (!src) return null;
    const fk = field === "responsible_id" || field === "operation_id";
    return {
      kind: src.kind,
      load: loadOptionCandidates(src),
      storeAs: fk ? "label" : "value",
    };
  };

  const numericFields = available.filter((f) => f.isNumeric);

  // Catálogo de fontes (data_sources) + rótulos de exibição (Configurações →
  // Fontes) + chips de navegação dos dropdowns de campo (Todas · fontes · Geral).
  const catalog = useSources();
  const catalogLabel = (k: string) =>
    catalog.find((s) => s.key === k)?.label ?? k;
  // Botão "+" (criação manual): elegível SÓ na lista de registros apontada para
  // exatamente UMA Base raiz com manual_entry (gate único manualEntryRootSource;
  // o card re-checa em runtime e o save limpa a chave quando desqualifica).
  const addRecordSource = manualEntryRootSource(sources, catalog);
  const supportsAddRecord =
    isRecordList && !isEntityList && addRecordSource != null;
  // PASTAS (0107): agrupamento de exibição da seção "Bases de dados". O
  // catálogo aqui JÁ vem escopado pelo board (applySourceScope) — pasta
  // esvaziada some (o helper omite grupos vazios). Sub sem a pai no catálogo
  // não deve ocorrer (applySourceScope mantém a pai da sub), mas se ocorrer
  // rende no fim, fora dos grupos (orphanSubSources).
  const sourceFolders = useSourceFolders();
  const builderSourceGroups = useMemo(
    () => groupSourcesByFolder(sourceFolders, catalog),
    [sourceFolders, catalog]
  );
  const showBuilderFolders = builderSourceGroups.some((g) => g.folder != null);
  const orphanSubSources = useMemo(
    () =>
      catalog.filter(
        (s) => s.parentKey && !catalog.some((r) => r.key === s.parentKey)
      ),
    [catalog]
  );
  // Linha de uma base na seção "Bases de dados". SUB-FONTES: quando a sub E a
  // pai estão selecionadas, oferece o toggle "conviver" (perna independente)
  // × absorver (padrão).
  const renderBuilderSourceRow = (s: (typeof catalog)[number]) => {
    const parentSelected =
      s.parentKey != null && sources.includes(s.parentKey);
    const coexisting = coexistSubSources.includes(s.key);
    return (
      <div key={s.key} className="flex flex-col gap-1">
        <label className="flex items-center gap-2 text-sm">
          <Checkbox
            checked={sources.includes(s.key)}
            onCheckedChange={() => toggleSource(s.key)}
          />
          {s.parentKey ? (
            <span className="text-muted-foreground">↳ </span>
          ) : null}
          {s.label}
        </label>
        {sources.includes(s.key) && parentSelected ? (
          <label className="ml-6 flex items-center gap-2 text-xs text-muted-foreground">
            <Checkbox
              checked={coexisting}
              onCheckedChange={(v) =>
                setCoexistSubSources((prev) =>
                  v === true
                    ? [...new Set([...prev, s.key])]
                    : prev.filter((k) => k !== s.key)
                )
              }
            />
            Conviver com a pai (série própria; você garante que não se
            sobrepõem). Padrão: somar na pai, sem duplicar.
          </label>
        ) : null}
      </div>
    );
  };
  const sourceLabels = useSourceLabels();
  const goalMetrics = useGoalMetrics();
  const manualSeries = useManualSeries();
  // 0143: os EIXOS vêm do MESMO provider — um segundo contexto divergiria
  // do primeiro sítio que esquecesse de consumi-lo.
  const manualAxes = useManualAxes();
  const fieldSourceChips = sourceChips(sourceLabels);
  // v1.27: o dropdown de MÉTRICA é o único que oferta a Base manual, então é o
  // único que ganha o chip dela — e só com dado lançado (chip vazio engana).
  const metricChips =
    manualSeries.length > 0
      ? sourceChips(sourceLabels, { manual: true })
      : fieldSourceChips;
  const axisChips =
    manualAxes.families.length > 0
      ? sourceChips(sourceLabels, { manual: true })
      : fieldSourceChips;

  // Pernas extras de sub-base na seleção atual (2+ subs da mesma base, ou sub
  // "conviver" junto da pai) — habilitam o seletor "Exibição das sub-bases"
  // nos visuais que plotam as pernas (o engine força "total" em pizza/funil
  // com dimensão e nos cards).
  const hasSubLegs =
    sources.some((s) => isSubSource(s, catalog)) &&
    planSourceLegs(sources, coexistSubSources, catalog).extraLegs.length > 0;
  const showSubSeriesMode =
    hasSubLegs &&
    ["barra", "barra_horizontal", "linha", "tabela"].includes(visualType);

  // Catálogo por-registro do FieldForm inline ("Novo campo"/"Configurar campo"):
  // o MESMO catálogo do /campos (perRecordCalcOperands — números + datas +
  // casados + condicionais no texto), decorado localmente. Antes era
  // numérico-only e degradava fórmulas com datas/casados p/ refs cruas
  // irrecriáveis (ex.: [custom:data_assinatura] - [match:leads:source_created_at]).
  const perRecordOps = useMemo(
    () => perRecordCalcOperands(fields, catalog, editingField?.field_key),
    [fields, catalog, editingField]
  );
  const fieldFormNumericRefs = useMemo(
    () => decorateRefOptions(perRecordOps.numericRefs, available, sourceLabels),
    [perRecordOps, available, sourceLabels]
  );
  const fieldFormAllRefs = useMemo(
    () => decorateRefOptions(perRecordOps.allRefs, available, sourceLabels),
    [perRecordOps, available, sourceLabels]
  );

  // Métrica monetária (value/mrr ou campo moeda/calc-moeda): habilita as opções
  // de moeda/conversão da métrica.
  const isMoneyField = (field: string): boolean =>
    available.find((a) => a.field === field)?.isMoney ?? false;
  // Forma funcional: efeitos dos editores de fórmula também gravam métricas —
  // um snapshot do closure aqui poderia sobrescrever teclas recém-digitadas.
  const updateMetric = (i: number, patch: Partial<Metric>) =>
    setMetrics((prev) => {
      const next = [...prev];
      next[i] = { ...prev[i], ...patch };
      return next;
    });

  // Refs disponíveis para as métricas/widget calculados: catálogo agregado via
  // builder ÚNICO (lib/widgets/agg-catalog.ts) — mesma montagem do servidor e
  // dos demais editores por construção; inclui aninhados ('calculado_agg'
  // salvos) e condições sobre unificados. Decoração só de exibição
  // (fonte/chips/tooltip) — labels seguem limpos (load-bearing).
  // Memoizado: os editores de fórmula derivam a validação da identidade de
  // `refs`; um array novo por render disparava reemissão de onChange em cadeia.
  const calcRefs: RefOption[] = useMemo(
    () =>
      decorateRefOptions(
        buildAggOperandCatalog(
          availableAggCatalogInput(
            available,
            fields,
            catalog,
            goalMetrics,
            manualSeries,
            manualAxes,
            { withNested: true }
          )
        ),
        available,
        sourceLabels
      ),
    [
      available,
      fields,
      sourceLabels,
      catalog,
      goalMetrics,
      manualSeries,
      manualAxes,
    ]
  );
  // Campos "Calculado (totais)" salvos em /campos: entram SÓ como métrica.
  const aggCalcFields = available.filter((f) => f.aggCalc);
  const isAggCalcField = (field: string): boolean =>
    field === CALC_METRIC_FIELD ||
    (available.find((a) => a.field === field)?.aggCalc ?? false);

  // Os campos calculados de agregados nunca são dimensão/filtro/busca/coluna de
  // registro (não têm valor por registro) — ficam fora dos dois catálogos.
  const availableOptions = toFieldOptions(
    available.filter((f) => !f.aggCalc),
    sourceLabels
  );
  // Campos válidos para o RPC (dimensão agregada, filtro, busca): exclui os
  // sintéticos (displayOnly, ex.: "Data atual") que não existem como coluna no
  // banco. No modo lista as dimensões SÃO colunas do cliente, então lá o campo
  // sintético é permitido (usa availableOptions).
  const rpcFieldOptions = toFieldOptions(
    available.filter((f) => !f.displayOnly && !f.aggCalc),
    sourceLabels
  );
  // Catálogo da EXPRESSÃO CONDICIONAL de dimensão (Dimension.caseFormula):
  // campos agrupáveis no RPC que não sejam data/FK (a expressão compararia
  // UUID/ISO cru — e em responsible_id furaria o agrupamento canônico 0101).
  const caseDimCatalog: RefOption[] = available
    .filter((f) => !f.displayOnly && !f.aggCalc && !f.isDate && !f.fk)
    .map((f) => ({ ref: f.field, label: f.label }));
  const caseCapableFor = (d: Dimension): boolean =>
    !isRecordList &&
    d.field !== "" &&
    (d.transform ?? "none") === "none" &&
    !d.dateAgg &&
    caseDimCatalog.some((o) => o.ref === d.field);
  // Opções de fontes-alvo por linha de filtro: fontes cobertas pelo widget ∪
  // alvos já gravados no filtro. Alvo "órfão" (fonte que saiu do widget) vem
  // marcado como stale — visível e removível, nunca escondido em silêncio; em
  // runtime ele é neutralizado pela interseção (applyFilterSourceTargets).
  const coveredSources =
    sources.length > 0 ? sources : catalog.map((s) => s.key);
  // Fontes candidatas da hierarquia de uma coluna unificada: fontes-membro do
  // campo ∩ fontes cobertas pelo widget. O seletor "Fonte do dado" só aparece
  // com 2+ candidatas — com uma só, fica implícito o membro da própria fonte.
  const unifiedSourceOptionsFor = (field: string): ComboboxOption[] => {
    const members = available.find((a) => a.field === field)?.unifiedMembers;
    if (!members) return [];
    const eff = new Set<string>(coveredSources);
    return Object.keys(members)
      .map((rt) => toSourceKey(rt))
      .filter((s): s is SourceKey => !!s && eff.has(s))
      .map((s) => ({ value: s, label: catalogLabel(s) }));
  };
  const filterSourceOptions = (f: WidgetFilter) => {
    const keys = new Set<SourceKey>([...coveredSources, ...filterTargetSources(f)]);
    return [...keys].map((k) => ({
      key: k,
      label: catalogLabel(k),
      stale: !coveredSources.includes(k),
    }));
  };
  // Opções de fontes POR MÉTRICA (Metric.sources): o catálogo INTEIRO ∪ alvos
  // já gravados — diferente do filtro (restrito às cobertas), pois aqui a
  // métrica pode AMPLIAR o universo (ex.: linhas só de Deals + conversão
  // contando Leads e Deals). Stale = fonte excluída do catálogo (visível e
  // removível; alvo órfão é inofensivo em runtime — nenhum record_type casa).
  const metricSourceOptions = (m: Metric) => {
    const catalogKeys = catalog.map((s) => s.key);
    const keys = new Set<SourceKey>([...catalogKeys, ...metricTargetSources(m)]);
    return [...keys].map((k) => ({
      key: k,
      label: catalogLabel(k),
      stale: !catalogKeys.includes(k),
    }));
  };
  const metricOptions: ComboboxOption[] = [
    // Sentinelas sem fonte (sempre visíveis em qualquer chip): contagem e
    // fórmula ad-hoc. Os campos "Calculado (totais)" entram com prefixo de
    // fonte + ƒ + tooltip da fórmula, como os demais.
    { value: "*", label: "Contagem de registros" },
    ...toFieldOptions(numericFields, sourceLabels),
    ...toFieldOptions(aggCalcFields, sourceLabels),
    // BASE MANUAL (v1.27): os números DIGITADOS também são métrica direta. Eles
    // têm CHIP PRÓPRIO — na v1.26 iam sem `chips` e a regra do Combobox
    // ("opção sem chips aparece em todos") os fazia poluir a lista de cada
    // Base, onde não pertencem, sem dar como isolá-los. Com o chip: aparecem
    // em "Todas" (que não filtra), sozinhos no chip "Base manual", e somem dos
    // chips de Base. O rótulo segue a convenção da visão "Todas"
    // ("Fonte · Campo"), com `cleanLabel` para quando o chip está ativo.
    ...manualSeries.map((ms) => ({
      value: manualRef(ms.key),
      label: `${MANUAL_GROUP} · ${ms.label}`,
      cleanLabel: ms.label,
      group: MANUAL_GROUP,
      chips: [MANUAL_CHIP_KEY],
    })),
    { value: CALC_METRIC_FIELD, label: "ƒ Métrica calculada (fórmula própria)…" },
  ];
  // Modos do Card (settings.card): campos ranqueáveis (números e datas) e
  // métricas simples do ranking (sem ƒ ad-hoc — fórmula tem modo próprio).
  // Esquema por Base (fase 5): seções por Base do widget e tipo, núcleo com o
  // rótulo da Base ("Fase do negócio"), métricas salvas e campos comuns no
  // topo, campo de Base fora do widget explicado no fim. Só reordena/rotula.
  const organizeFields = (opts: ComboboxOption[]) =>
    organizeFieldOptions(opts, { available, catalog, widgetSources: sources });
  const cardRankOptions = toFieldOptions(
    available.filter((f) => (f.isNumeric || f.isDate) && !f.aggCalc),
    sourceLabels
  );
  const cardMetricOptions: ComboboxOption[] = [
    { value: "*", label: "Contagem de registros" },
    ...toFieldOptions(numericFields, sourceLabels),
  ];
  // v1.32: tipos legados (Tabela de metas → Tabela Livre) fora da lista.
  const visualOptions: ComboboxOption[] = (
    Object.keys(VISUAL_TYPE_LABELS) as VisualType[]
  )
    .filter((v) => !HIDDEN_VISUAL_TYPES.has(v))
    .map((v) => ({
      value: v,
      label: VISUAL_TYPE_LABELS[v],
      group: VISUAL_TYPE_GROUPS[v],
    }))
    // Ordem por grupo (Gráficos → Números → Layout → Filtros → Avançados),
    // preservando a ordem original dentro de cada um (sort estável).
    .sort(
      (a, b) =>
        VISUAL_GROUP_ORDER.indexOf(a.group) -
        VISUAL_GROUP_ORDER.indexOf(b.group)
    );
  // Só os formatos de data curados aparecem (day/week/month legados ficam fora).
  const transformOptions: ComboboxOption[] = DATE_TRANSFORMS.map((t) => ({
    value: t,
    label: TRANSFORM_LABELS[t],
  }));
  const dateAggOptions: ComboboxOption[] = (
    Object.keys(DATE_AGG_LABELS) as DateAgg[]
  ).map((a) => ({ value: a, label: DATE_AGG_LABELS[a] }));
  const aggOptions: ComboboxOption[] = (
    Object.keys(AGG_LABELS) as Aggregation[]
  ).map((a) => ({ value: a, label: AGG_LABELS[a] }));
  const presetOptions: ComboboxOption[] = [
    { value: "", label: "Todo o período" },
    ...(Object.keys(PERIOD_PRESETS) as PeriodPresetKey[]).map((k) => ({
      value: k,
      label: PERIOD_PRESETS[k],
    })),
  ];
  const dateFieldOptions: ComboboxOption[] = toFieldOptions(
    dateFields,
    sourceLabels
  );

  function isDate(field: string): boolean {
    return available.find((a) => a.field === field)?.isDate ?? false;
  }

  // Campos elegíveis p/ filtros rápidos (por enquanto): Responsável, Operação e
  // datas — inclusive unificadas (↔) e do registro casado (↪ match:).
  const quickFieldOptions: ComboboxOption[] = toFieldOptions(
    available.filter(
      (f) =>
        f.field === "responsible_id" ||
        f.field === "operation_id" ||
        (f.isDate && !f.displayOnly)
    ),
    sourceLabels
  ).concat(TASK_QUICK_FIELD_OPTIONS); // v1.33: "Tem tarefa" (estado no valor)
  // Formato do dropdown de data: padrão = período (presets/personalizado);
  // demais = multi-seleção de buckets (os mesmos formatos das dimensões).
  const quickFormatOptions: ComboboxOption[] = [
    { value: "none", label: "Padrão (período)" },
    ...DATE_TRANSFORMS.filter((t) => t !== "none").map((t) => ({
      value: t,
      label: TRANSFORM_LABELS[t],
    })),
  ];

  const updateQuickFilter = (i: number, patch: Partial<QuickFilterEntry>) =>
    setQuickFilters((prev) => {
      const next = [...prev];
      next[i] = { ...next[i], ...patch };
      return next;
    });

  // Bloco de config dos filtros rápidos (reusado na seção "Filtros" e no
  // widget calculado, que não usa o Accordion).
  const quickFiltersBlock = (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <Label>Filtros rápidos</Label>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() =>
            setQuickFilters((prev) => [...prev, { id: newQuickId(), field: "" }])
          }
        >
          <Plus className="size-4" /> Adicionar
        </Button>
      </div>
      <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
        <span>Dropdowns exibidos no próprio widget.</span>
        <HelpHint ariaLabel="Como os filtros rápidos funcionam">
          <p>
            A seleção é compartilhada entre todos os usuários (persiste ao
            recarregar).
          </p>
          <p>
            Datas no formato padrão abrem um dropdown de período; nos demais
            formatos, multi-seleção (ex.: vários meses). O filtro de período
            com o MESMO campo do período geral acompanha a barra (sem alterá-la
            de volta).
          </p>
        </HelpHint>
      </p>
      {quickFilters.map((e, i) => {
        const eIsDate = isDate(e.field);
        return (
          <div key={e.id || i} className="bg-card flex flex-col gap-1.5 rounded-md border p-2">
            <div className="flex items-center gap-1.5">
              <Combobox
                className="min-w-0 flex-1"
                options={quickFieldOptions}
                chips={fieldSourceChips}
                value={e.field}
                placeholder="— campo —"
                onValueChange={(field) =>
                  updateQuickFilter(i, {
                    field,
                    // Campo não-data não tem formato; data nasce no padrão.
                    transform: undefined,
                    weekMode: undefined,
                    // Domínio de valores mudou — blacklist de opções zera.
                    hiddenOptions: undefined,
                  })
                }
                aria-label="Campo do filtro rápido"
              />
              {eIsDate ? (
                <Combobox
                  className="w-44 shrink-0"
                  searchable={false}
                  options={quickFormatOptions}
                  value={e.transform ?? "none"}
                  onValueChange={(t) =>
                    updateQuickFilter(i, {
                      transform: t === "none" ? undefined : (t as Transform),
                      weekMode: t === "week_month" ? (e.weekMode ?? "restricted") : undefined,
                    })
                  }
                  aria-label="Formato do filtro rápido"
                />
              ) : null}
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() =>
                  setQuickFilters((prev) => prev.filter((_, j) => j !== i))
                }
                aria-label="Remover filtro rápido"
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
            {eIsDate && e.transform === "week_month" ? (
              <Combobox
                className="w-44"
                searchable={false}
                options={[
                  { value: "restricted", label: "Semana restrita" },
                  { value: "full", label: "Semana cheia" },
                ]}
                value={e.weekMode ?? "restricted"}
                onValueChange={(wm) =>
                  updateQuickFilter(i, { weekMode: wm as "full" | "restricted" })
                }
                aria-label="Modo da semana do mês"
              />
            ) : null}
            <Input
              className="h-8 text-sm"
              value={e.label ?? ""}
              onChange={(ev) => updateQuickFilter(i, { label: ev.target.value })}
              placeholder={`Rótulo (opcional) — ${
                e.field ? fieldLabel(e.field, available) : "campo"
              }`}
              aria-label="Rótulo do filtro rápido"
            />
            {e.field === "responsible_id" || e.field === "operation_id" ? (
              <VisibleOptionsPicker
                hidden={e.hiddenOptions ?? []}
                onChange={(next) =>
                  updateQuickFilter(i, {
                    hiddenOptions: next.length ? next : undefined,
                  })
                }
                load={loadOptionCandidates({
                  kind:
                    e.field === "responsible_id" ? "responsible" : "operation",
                })}
              />
            ) : null}
          </div>
        );
      })}
    </div>
  );

  // Opções de orientação e "Agrupar por" da tabela agregada (Parte 2/3). As keys
  // do groupBy espelham as que o engine gera em runtime (`dim_<n>`), respeitando
  // o deslocamento quando "Quebrar por fonte" injeta record_type como dim_1.
  const orientationOptions: ComboboxOption[] = [
    { value: "rows", label: "Cabeçalho acima (resultados em linhas)" },
    { value: "columns", label: "Cabeçalho à esquerda (transposta)" },
  ];
  const groupByOffset = splitBySource ? 1 : 0;
  // No modo registros as dimensões SÃO as colunas da tabela, então o "Agrupar por"
  // é chaveado pelo próprio campo (`d.field`). No modo agregado, espelha as keys de
  // runtime do engine (`dim_<n>`), com deslocamento quando "Quebrar por fonte".
  const allGroupByOptions: ComboboxOption[] = [
    ...(!isRecordList && splitBySource
      ? [{ value: "dim_1", label: "Base" }]
      : []),
    ...dimensions
      .filter((d) => d.field)
      .map((d, i) => {
        const af = available.find((a) => a.field === d.field);
        return {
          value: isRecordList ? d.field : `dim_${groupByOffset + i + 1}`,
          label: af ? fieldOptionLabel(af, sourceLabels) : d.field,
          title: af ? fieldOptionTitle(af) : undefined,
        };
      }),
  ];
  // Na transposta UMA dimensão é o eixo de colunas (fica no topo) e não pode
  // virar grupo do eixo esquerdo (grupo == coluna seria degenerado). Qual delas
  // é configurável (`colDim`, "Colunas do topo"); ausente/órfã = a 1ª, o
  // comportamento original.
  const transposed = !isEntityList && tableOrientation === "columns";
  const effColDim =
    tableColDim && allGroupByOptions.some((o) => o.value === tableColDim)
      ? tableColDim
      : (allGroupByOptions[0]?.value ?? "");
  const groupByOptions: ComboboxOption[] = transposed
    ? allGroupByOptions.filter((o) => o.value !== effColDim)
    : allGroupByOptions;
  // Opções disponíveis para um nível: exclui as keys já usadas nos OUTROS níveis
  // (evita agrupar duas vezes pela mesma dimensão), preservando a do próprio nível.
  const levelOptions = (idx: number): ComboboxOption[] => {
    const used = new Set(tableGroupBy.filter((_, i) => i !== idx));
    return groupByOptions.filter(
      (o) => o.value === tableGroupBy[idx] || !used.has(o.value)
    );
  };
  // Só permite adicionar mais um nível se ainda há dimensões livres.
  const canAddGroupLevel =
    tableGroupBy.filter(Boolean).length < groupByOptions.length;
  const addGroupLevel = () => setTableGroupBy((prev) => [...prev, ""]);
  // Trocar/remover um nível descarta o "Formato do grupo" do field antigo (o
  // save também poda contra os níveis vigentes — limpeza dupla).
  const dropGroupFormat = (field: string) =>
    setTableGroupFormats((prev) => {
      if (!field || !(field in prev)) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  const setGroupLevel = (idx: number, value: string) => {
    const old = tableGroupBy[idx];
    if (old && old !== value) dropGroupFormat(old);
    setTableGroupBy((prev) => prev.map((v, i) => (i === idx ? value : v)));
  };
  const removeGroupLevel = (idx: number) => {
    dropGroupFormat(tableGroupBy[idx] ?? "");
    setTableGroupBy((prev) => prev.filter((_, i) => i !== idx));
  };
  const setGroupFormat = (field: string, v: string) => {
    if (v === "inherit") dropGroupFormat(field);
    else setTableGroupFormats((prev) => ({ ...prev, [field]: v }));
  };
  // Opções do "Formato do grupo": herdar (padrão) + máscaras + transforms.
  const groupFormatOptions: ComboboxOption[] = [
    { value: "inherit", label: "Herdar da dimensão (padrão)" },
    ...DATE_FORMATS.map((f) => ({ value: f, label: DATE_FORMAT_LABELS[f] })),
    ...DATE_TRANSFORMS.filter((tr) => tr !== "none").map((tr) => ({
      value: tr,
      label: TRANSFORM_LABELS[tr],
    })),
  ];
  // Dimensão por trás de uma key dim_<n> do "Agrupar por" agregado (mesmo
  // índice de allGroupByOptions: dimensões com field, deslocadas por
  // groupByOffset; dim_1 = Fonte no split → undefined).
  const dimOfGroupKey = (key: string): Dimension | undefined => {
    const m = key.match(/^dim_(\d+)$/);
    return m
      ? dimensions.filter((d) => d.field)[Number(m[1]) - 1 - groupByOffset]
      : undefined;
  };
  // Nível elegível ao "Formato do grupo": lista → coluna de data; agregada →
  // dimensão de data SEM transform "por nome" (o engine substitui o valor da
  // linha pelo rótulo e o ISO cru não sobrevive na WidgetRow p/ re-bucketizar).
  const groupFormatEligible = (level: string): boolean => {
    if (!level) return false;
    if (isRecordList) return isDate(level);
    const d = dimOfGroupKey(level);
    return !!d && isDate(d.field) && !isLabelTransform(d.transform);
  };

  // Posição inicial de um widget NOVO: primeiro espaço livre w×h na aba destino
  // (cada aba é uma tela — só os widgets da mesma aba ocupam espaço). Aba
  // destino = seletor do builder (tabId) ou a primeira. Posições correntes vêm
  // do layout otimista do shell (fallback: grid_position persistido). Sem isso,
  // createWidget usava um y fixo lá no fundo da página.
  function newWidgetPosition(w = 59, h = 31): GridPosition {
    const firstTab = tabs[0]?.id ?? "";
    const targetTab = tabId || firstTab;
    const knownTabs = new Set(tabs.map((t) => t.id));
    const occupied: GridPosition[] = [];
    siblings.forEach((s, i) => {
      if (tabs.length > 0) {
        const t = s.settings?.tab;
        const eff = t && knownTabs.has(t) ? t : firstTab;
        if (eff !== targetTab) return;
      }
      occupied.push(layoutById?.[s.id] ?? posOf(s, i));
    });
    return findFreePosition(occupied, canvasCols ?? BASE_COLS, w, h);
  }

  // Desfecho comum de todos os branches do save(). Na CRIAÇÃO com o modo
  // Posicionar disponível: fecha o painel e entrega o input (com a posição
  // fallback já calculada) ao shell — que pré-cria o widget em segundo plano e
  // deixa o usuário clicar no canvas para posicioná-lo. Edição (ou instância
  // sem onRequestPlacement) segue salvando direto.
  function commit(rawInput: Omit<WidgetInput, "grid_position">) {
    // Tree sem chave de mapa digitada: o `save` (também montador PURO da
    // prévia) deixa um sentinela, e a chave é sorteada só aqui — no gravar.
    const input =
      rawInput.settings?.tree?.mapKey === TREE_MAP_KEY_PENDING
        ? {
            ...rawInput,
            settings: {
              ...rawInput.settings,
              tree: {
                ...rawInput.settings.tree,
                mapKey: newTreeMapKey(),
              },
            },
          }
        : rawInput;
    const { w, h } = DEFAULT_WIDGET_SIZE[visualType];
    if (!widget && onRequestPlacement) {
      setOpen(false);
      onRequestPlacement({ ...input, grid_position: newWidgetPosition(w, h) });
      onCreated?.();
      return;
    }
    // EDIÇÃO: fecha o painel imediatamente — o card mostra o overlay de
    // processamento (via onPendingChange) até a revalidação entregar os dados
    // novos. Em erro, reabre com o formulário intacto (o estado do builder
    // sobrevive ao fechamento: só o SheetContent desmonta).
    if (widget) setOpen(false);
    startTransition(async () => {
      try {
        const res = widget
          ? await updateWidget(widget.id, dashboardId, input)
          : await createWidget(dashboardId, {
              ...input,
              grid_position: newWidgetPosition(w, h),
            });
        if (res.ok) {
          if (!widget) {
            setOpen(false);
            onCreated?.();
          }
        } else {
          setError(res.message ?? "Falha ao salvar.");
          if (widget) setOpen(true);
        }
      } catch {
        setError("Falha ao salvar.");
        if (widget) setOpen(true);
      }
    });
  }

  // U4/B2 (auditoria 28/11/2026): `save` também é o MONTADOR do rascunho da
  // prévia ao vivo — com `previewSink` ele roda as MESMAS validações e
  // montagens, mas entrega o input à prévia em vez de gravar, sem tocar no
  // erro do formulário. Uma montagem só: a prévia nunca diverge do save.
  const setErrorOuter = setError;
  const commitOuter = commit;
  function save(
    previewSink?: (input: Omit<WidgetInput, "grid_position">) => void
  ) {
    const setError = previewSink
      ? (_message: string | null) => {}
      : setErrorOuter;
    const commit = previewSink ?? commitOuter;
    setError(null);

    // Aba do widget (dashboards com abas): mesclada em settings de todos os tipos.
    const tabPatch = tabId ? { tab: tabId } : {};

    // Widget de filtro: sem dimensões/métricas/filtros; config vai em settings.
    // Grava excludedTargets (alvo dinâmico) e NUNCA re-grava o legado
    // `targets` — o update é wholesale, então o re-save migra e o apaga.
    if (visualType === "filtro") {
      const settings: FilterSettings = {
        kind: "period",
        field: filterField,
        excludedTargets: filterExcluded,
        defaultPreset: filterPreset,
      };
      const input = {
        title: title.trim() || null,
        visual_type: visualType,
        dimensions: [],
        metrics: [],
        filters: [],
        settings: {
          ...settings,
          ...tabPatch,
          // Preserva a aparência: este branch reconstrói settings do zero.
          ...(widget?.settings?.appearance
            ? { appearance: widget.settings.appearance }
            : {}),
        },
      };
      commit(input);
      return;
    }

    // Kanban: config própria em settings.kanban (sem dimensões/métricas do
    // engine). `sources` guarda a fonte p/ a resolução de período da page.
    if (visualType === "kanban") {
      const k = kanbanCfg;
      const isCustomCols = k.mode === "registros" && k.columnSource === "custom";
      if (k.mode === "registros") {
        if (!k.source) {
          setError("Escolha a base dos registros do kanban.");
          return;
        }
        // "Personalizar": as colunas são do usuário — não exigem campo.
        if (!isCustomCols && (k.dateBucket ? !k.dateField : !k.groupField)) {
          setError("Escolha o campo que define as colunas do kanban.");
          return;
        }
      }
      const clean: KanbanSettings =
        k.mode === "tarefas"
          ? {
              mode: "tarefas",
              ...(k.taskBoardId ? { taskBoardId: k.taskBoardId } : {}),
              ...(k.columns ? { columns: k.columns } : {}),
              ...(k.tasks ? { tasks: k.tasks } : {}),
              ...(k.appearance ? { appearance: k.appearance } : {}),
            }
          : {
              mode: "registros",
              source: k.source,
              ...(isCustomCols
                ? {
                    columnSource: "custom" as const,
                    columns: k.columns?.length
                      ? k.columns
                      : DEFAULT_CUSTOM_COLUMNS,
                    // Alocação como campo (invariante 24): o builder RECONSTRÓI
                    // o objeto kanban — sem re-emitir a chave aqui o vínculo
                    // some no save (a action ainda normaliza troca de base).
                    ...(k.allocationFieldKey
                      ? { allocationFieldKey: k.allocationFieldKey }
                      : {}),
                  }
                : k.dateBucket
                  ? { dateField: k.dateField, dateBucket: k.dateBucket }
                  : { groupField: k.groupField }),
              // Métrica do cabeçalho: columnMetric vence; `metric` legado só
              // persiste enquanto o usuário não tocar no select novo.
              ...(k.columnMetric
                ? { columnMetric: k.columnMetric }
                : k.metric
                  ? { metric: k.metric }
                  : {}),
              card: {
                titleField: k.card?.titleField || "title",
                ...(k.card?.extraFields && k.card.extraFields.filter(Boolean).length > 0
                  ? { extraFields: k.card.extraFields.filter(Boolean).slice(0, 4) }
                  : {}),
                ...(k.card?.colorField ? { colorField: k.card.colorField } : {}),
                // Badges explícitos (inclusive [] = sem badges); ausente =
                // default legado (pill de tarefas abertas).
                ...(k.card?.badges
                  ? { badges: k.card.badges.slice(0, KANBAN_MAX_BADGES) }
                  : {}),
              },
              ...(!isCustomCols && k.columns ? { columns: k.columns } : {}),
              // Chaves que a UI do QUADRO edita (ColumnConfigPopover →
              // saveWidgetSettings), não o builder: como `clean` SUBSTITUI
              // settings.kanban inteiro, não re-emiti-las aqui desligava o
              // write-back e zerava as opções de tarefa a cada save do
              // builder — mesmo motivo do allocationFieldKey acima.
              ...(k.writeBack ? { writeBack: true } : {}),
              ...(k.tasks ? { tasks: k.tasks } : {}),
              ...(k.appearance ? { appearance: k.appearance } : {}),
            };
      const input = {
        title: title.trim() || null,
        visual_type: visualType,
        sources: clean.source ? [clean.source as SourceKey] : [],
        dimensions: [],
        metrics: [],
        filters: [],
        // Preserva chaves fora do escopo do builder (ex.: appearance do card).
        settings: { ...widget?.settings, kanban: clean, ...tabPatch },
      };
      commit(input);
      return;
    }

    // Agenda: config própria em settings.agenda. Registros exigem fonte +
    // campo de data; sem fonte, o calendário mostra só tarefas.
    if (visualType === "agenda") {
      const a = agendaCfg;
      if (a.source && !a.dateField) {
        setError("Escolha o campo de data que aloca o registro no dia.");
        return;
      }
      const clean: AgendaSettings = {
        ...(a.source ? { source: a.source, dateField: a.dateField } : {}),
        showTasks: a.showTasks !== false,
        showNotes: a.showNotes !== false,
        defaultView: a.defaultView === "week" ? "week" : "month",
        // Aparência vive junto da config (settings.agenda.appearance) — o
        // estado é seeded do settings salvo, então re-salvar dados preserva.
        ...(a.appearance ? { appearance: a.appearance } : {}),
      };
      const input = {
        title: title.trim() || null,
        visual_type: visualType,
        sources: clean.source ? [clean.source as SourceKey] : [],
        dimensions: [],
        metrics: [],
        filters: [],
        // Preserva chaves fora do escopo do builder (ex.: appearance do card)
        // — paridade com o branch do kanban; sem o spread, salvar "Editar
        // dados" apagaria a aparência.
        settings: { ...widget?.settings, agenda: clean, ...tabPatch },
      };
      commit(input);
      return;
    }

    // Filtro por campo: filtra widgets-alvo por campo/valor e/ou busca. Guarda
    // `sources` (escopo), os campos expostos, os campos de busca e os alvos
    // desmarcados. Sem dimensões/métricas/filtros próprios.
    if (visualType === "filtro_campo") {
      const settings: FieldFilterSettings = {
        // Entry sem opções ocultas não grava a chave (settings enxutos).
        fields: filterFields
          .filter((f) => f.field)
          .map((f) => {
            const out: FieldFilterEntry = { ...f };
            if (!out.hiddenOptions || out.hiddenOptions.length === 0)
              delete out.hiddenOptions;
            return out;
          }),
        searchFields: searchFieldRows.filter(Boolean),
        excludedTargets,
        // Chave ausente = por usuário, o default (settings enxutos).
        ...(ffSharedValue ? { valueScope: "all" as const } : {}),
      };
      const input = {
        title: title.trim() || null,
        visual_type: visualType,
        sources,
        dimensions: [],
        metrics: [],
        filters: [],
        settings: { ...settings, ...tabPatch },
      };
      commit(input);
      return;
    }

    // Calculadora: variáveis nomeadas (fórmulas agregadas) em
    // settings.calculator. Nome obrigatório e único (case-insensitive) — a
    // expressão do card resolve [Nome] pelo rótulo; duplicado fica ambíguo.
    if (visualType === "calculadora") {
      const clean = calcVariables.filter(
        (v) => v.name.trim() || (v.formula?.tokens.length ?? 0) > 0
      );
      const seen = new Set<string>();
      for (const v of clean) {
        const name = v.name.trim();
        if (!name) {
          setError("Toda variável da calculadora precisa de um nome.");
          return;
        }
        const key = name.toLocaleLowerCase("pt-BR");
        if (seen.has(key)) {
          setError(`Variável duplicada: "${name}". Use nomes únicos.`);
          return;
        }
        seen.add(key);
        if (v.formula && v.formula.tokens.length > 0) {
          const val = validateFormula(
            v.formula,
            new Set(calcRefs.map((r) => r.ref))
          );
          if (!val.ok) {
            setError(`Variável "${name}": ${val.error ?? "fórmula inválida."}`);
            return;
          }
          const p = validateCondAggRefs(v.formula, calcRefs);
          if (!p.ok) {
            setError(`Variável "${name}": ${p.error ?? "fórmula inválida."}`);
            return;
          }
        }
      }
      const input = {
        title: title.trim() || null,
        visual_type: visualType,
        sources: [],
        splitBySource: false,
        dimensions: [],
        metrics: [],
        filters: [],
        settings: {
          ...(widget?.settings ?? {}),
          calculator: {
            variables: clean.map((v) => ({
              id: v.id || newVarId(),
              name: v.name.trim(),
              formula: v.formula,
            })),
          },
          ...tabPatch,
        },
      };
      commit(input);
      return;
    }

    // Nota (post-it): o texto é editado direto no card (settings.note fica
    // intocado aqui — preservado pelo spread); o builder só define título/aba.
    if (visualType === "nota") {
      const input = {
        title: title.trim() || null,
        visual_type: visualType,
        sources: [],
        splitBySource: false,
        dimensions: [],
        metrics: [],
        filters: [],
        settings: { ...(widget?.settings ?? {}), ...tabPatch },
      };
      commit(input);
      return;
    }

    // Tabela Livre: a estrutura (colunas/linhas/bloqueios) é editada direto no
    // card (painéis de coluna/linha e botões "+"); o builder só define
    // título/aba. Na criação nasce uma grade padrão 3×3 (ou a desenhada — M2).
    if (visualType === "tabela_editavel") {
      const input = {
        title: title.trim() || null,
        visual_type: visualType,
        sources: [],
        splitBySource: false,
        dimensions: [],
        metrics: [],
        filters: [],
        settings: {
          ...(widget?.settings ?? {}),
          quickTable: widget?.settings?.quickTable ?? defaultQuickTable(3, 3),
          ...tabPatch,
        },
      };
      commit(input);
      return;
    }

    // Forma (figura geométrica) e Linha divisória: tipo, texto e atalho em
    // settings.shape. O spread do shape anterior preserva chaves que o builder
    // não edita — o traçado da linha (shape.line, gravado pelo line-layer)
    // sumia num re-save sem ele. Na linha divisória o kind é SEMPRE "linha"
    // (formato interno; o combobox de forma nem aparece).
    if (visualType === "forma" || visualType === "linha_divisoria") {
      const input = {
        title: title.trim() || null,
        visual_type: visualType,
        sources: [],
        splitBySource: false,
        dimensions: [],
        metrics: [],
        filters: [],
        settings: {
          ...(widget?.settings ?? {}),
          shape: {
            ...(widget?.settings?.shape ?? {}),
            kind: visualType === "linha_divisoria" ? "linha" : shapeKind,
            text: shapeText.trim() || undefined,
            link: shapeLink,
          },
          ...tabPatch,
        },
      };
      commit(input);
      return;
    }

    // Imagem: valida o link do clique aqui (feedback imediato) — as actions
    // re-saneiam na escrita e o image-widget só monta src de um UUID.
    if (visualType === "imagem") {
      if (imageUploading) {
        setError("Aguarde o envio da imagem terminar.");
        return;
      }
      const href = sanitizeHttpsUrl(imageHref);
      if (imageClick === "link" && !href) {
        setError("Link do clique inválido — use um endereço https://.");
        return;
      }
      const input = {
        title: title.trim() || null,
        visual_type: visualType,
        sources: [],
        splitBySource: false,
        dimensions: [],
        metrics: [],
        filters: [],
        settings: {
          ...(widget?.settings ?? {}),
          image: {
            assetId: imageAssetId || undefined,
            fit: imageFit,
            alt: imageAlt.trim() || undefined,
            click:
              imageClick === "none"
                ? undefined
                : {
                    action: imageClick,
                    href: imageClick === "link" ? (href ?? undefined) : undefined,
                  },
          },
          ...tabPatch,
        },
      };
      commit(input);
      return;
    }

    // Métrica calculada: valida a fórmula (refs vêm do próprio seletor, mas
    // conferimos estrutura/parênteses) e grava em settings.formula — ou aponta
    // p/ um campo "Calculado (totais)" salvo (settings.calcField).
    if (visualType === "calculado") {
      if (!calcField && formula.tokens.length > 0) {
        const allowed = new Set(calcRefs.map((r) => r.ref));
        const v = validateFormula(formula, allowed);
        if (!v.ok) {
          setError(v.error ?? "Fórmula inválida.");
          return;
        }
        const p = validateCondAggRefs(formula, calcRefs);
        if (!p.ok) {
          setError(p.error ?? "Fórmula inválida.");
          return;
        }
      }
      const calcSettings = { ...(widget?.settings ?? {}), formula, ...tabPatch };
      if (calcField) calcSettings.calcField = calcField;
      else delete calcSettings.calcField;
      // Filtros rápidos também valem no widget calculado (afetam a fórmula).
      const calcQuick = cleanQuickFilters();
      if (calcQuick.length > 0) calcSettings.quickFilters = calcQuick;
      else delete calcSettings.quickFilters;
      const input = {
        title: title.trim() || null,
        visual_type: visualType,
        sources: [],
        splitBySource: false,
        dimensions: [],
        metrics: [],
        filters: [],
        settings: calcSettings,
      };
      commit(input);
      return;
    }

    // Métricas calculadas ad-hoc ('calc:formula'): fórmula obrigatória e válida.
    for (const m of metrics) {
      if (m.field !== CALC_METRIC_FIELD) continue;
      if (!m.formula || m.formula.tokens.length === 0) {
        setError("Defina a fórmula da métrica calculada.");
        return;
      }
      const v = validateFormula(m.formula, new Set(calcRefs.map((r) => r.ref)));
      if (!v.ok) {
        setError(v.error ?? "Fórmula inválida na métrica calculada.");
        return;
      }
      const p = validateCondAggRefs(m.formula, calcRefs);
      if (!p.ok) {
        setError(p.error ?? "Fórmula inválida na métrica calculada.");
        return;
      }
    }

    const cleanFilters = cleanFilterRows(filters);
    // Preserva settings existentes (ex.: KPI meta/razão) e liga/desliga o modo
    // lista de registros (Fase 1) conforme o toggle. No modo lista, as colunas
    // exibidas são as próprias Dimensões (painel unificado), na ordem escolhida.
    let settings = { ...(widget?.settings ?? {}) };
    if (isRecordList) {
      settings = {
        ...settings,
        rowMode: "records",
        rowSource,
        columns: dimensions
          .filter((d) => d.field)
          .map((d) => {
            const af = available.find((a) => a.field === d.field);
            const canEditCol = af?.editableCapable ?? false;
            const editable = canEditCol ? effEditable(d.field) : false;
            const col: RecordListColumn = { field: d.field, editable };
            if (d.label?.trim()) col.label = d.label.trim();
            if (editable && af?.writable && columnFlags[d.field]?.writeBack)
              col.writeBack = true;
            // Formato/agrupamento por período (só colunas de data).
            if (af?.isDate && d.transform && d.transform !== "none") {
              col.transform = d.transform;
              if (d.transform === "week_month") col.weekMode = d.weekMode;
              const agg = columnAgg[d.field] ?? "individual";
              if (agg !== "individual") col.agg = agg;
            }
            // Hierarquia de fontes (só colunas unificadas): poda às fontes
            // candidatas vigentes e deduplica; com ≤1 candidata a escolha é
            // implícita (membro da própria fonte) e nada é gravado.
            if (d.field.startsWith("unified:")) {
              const cand = unifiedSourceOptionsFor(d.field).map((o) => o.value);
              const list = (columnUnifiedSources[d.field] ?? []).filter(
                (s, i, arr) => cand.includes(s) && arr.indexOf(s) === i
              );
              if (cand.length > 1 && list.length > 0)
                col.unifiedSources = list;
            }
            return col;
          }),
      };
    } else {
      delete settings.rowMode;
      delete settings.rowSource;
      delete settings.columns;
    }

    // Barra de busca/filtro embutida: só nas tabelas; guarda quando oculta.
    if (visualType === "tabela") {
      if (showFilterBar) delete settings.showFilterBar;
      else settings.showFilterBar = false;
    }

    // Botão "+" de criação manual (opt-in): grava só quando ligado E o widget
    // segue elegível — trocar de base/modo limpa a chave (jsonb limpo).
    if (visualType === "tabela" && supportsAddRecord && showAddRecord) {
      settings.showAddRecord = true;
    } else {
      delete settings.showAddRecord;
    }

    // Clique na linha: só na lista de registros, e só quando escolhido. "none"
    // limpa a chave — a tabela volta a não ter clique, byte-idêntica.
    if (isRecordList && rowActionKind !== "none") {
      settings.rowAction = {
        kind: rowActionKind as NonNullable<
          typeof settings.rowAction
        >["kind"],
        ...(rowActionKind === "atributo" ? { attributeKey: rowActionAttr } : {}),
      };
    } else {
      delete settings.rowAction;
    }

    // Tree: a config do widget. Só grava no tipo certo — chave de tree num
    // widget que deixou de ser tree seria lixo silencioso no jsonb.
    if (isTreeWidget) {
      // v1.32: parte do que JÁ está gravado — `canvas`/`presentation` vivem
      // na Aparência, e reconstruir do zero as apagava. As chaves que ESTE
      // formulário controla são removidas antes e regravadas abaixo.
      const {
        recordId: _recordId,
        mapKey: _mapKey,
        showKinds: _showKinds,
        view: _view,
        rootDirection: _rootDirection,
        rootRef: _rootRef,
        months: _months,
        ...keepTree
      } = widget?.settings?.tree ?? ({} as Partial<TreeSettings>);
      void [_recordId, _mapKey, _showKinds, _view, _rootDirection, _rootRef, _months];
      settings.tree = {
        ...keepTree,
        source: treeSource,
        layout: treeLayout,
        // Registro fixo só no modo registro; vazio = o widget segue o registro
        // em foco no painel (o clique da tabela).
        ...(treeSource === "registro" && treeRecordId.trim()
          ? { recordId: treeRecordId.trim() }
          : {}),
        // v1.28: a chave é normalizada (é o `scope_id` do mapa, validado no
        // servidor pela MESMA função) e, vazia, gerada — sem ela o mapa livre
        // não tinha onde morar e o widget ficava vazio para sempre.
        ...(treeSource === "livre"
          ? {
              mapKey:
                normalizeMapKey(treeMapKey) ?? TREE_MAP_KEY_PENDING,
            }
          : {}),
        // Lista vazia = TODOS (a ausência da chave é o "sem filtro"), então
        // nunca grave [] — seria "não mostre nada".
        ...(treeKinds.length > 0 ? { showKinds: treeKinds } : {}),
        // v1.28: ausência = Lista (byte-idêntico ao widget de antes).
        ...(treeView === "root"
          ? { view: "root" as const, rootDirection: treeDirection }
          : {}),
        // v1.30: só o galho a partir deste nó (vazio = árvore inteira).
        ...(treeSource === "livre" && treeRootRef.trim()
          ? { rootRef: treeRootRef.trim() }
          : {}),
        // v1.31: só AAAA-MM válidos; nenhum = os meses do período.
        ...(treeSource === "livre" && cleanMonthKeys(treeMonths).length > 0
          ? { months: cleanMonthKeys(treeMonths) }
          : {}),
      };
    } else {
      delete settings.tree;
    }

    // v1.32: a Tabela de metas virou Tabela Livre — `goalTable` nunca mais
    // é gravado (o widget legado chega aqui já convertido).
    delete settings.goalTable;

    // v1.32: Base do Dashboard.
    if (isManualBaseWidget) {
      settings.baseManual = {
        ...(bmSeries.length > 0 ? { series: bmSeries } : {}),
        ...(bmMonth[0] ? { defaultMonth: bmMonth[0] } : {}),
        ...(bmSpread ? { defaultSpread: bmSpread } : {}),
      };
    } else {
      delete settings.baseManual;
    }

    // Filtros rápidos: grava a config limpa (ids preservados — são a chave dos
    // valores persistidos). Sem entries (ou tipo sem suporte) limpa a chave.
    const quick = cleanQuickFilters();
    if (supportsQuickFilters && quick.length > 0) settings.quickFilters = quick;
    else delete settings.quickFilters;

    // Dimensões dinâmicas: grava só quando algum eixo está ligado (jsonb limpo).
    if (supportsAutoSize && (autoWidth || autoHeight)) {
      settings.autoSize = { width: autoWidth, height: autoHeight };
    } else {
      delete settings.autoSize;
    }

    // Orientação/agrupamento da tabela: grava em appearance.table preservando as
    // demais chaves de aparência. Orientação só existe na Tabela agregada; o
    // agrupamento vale nos dois modos (agregada por dimensão `dim_<n>`, registros
    // por coluna `c.field`). Nos outros tipos, limpa para não deixar lixo.
    if (visualType === "tabela") {
      const table = { ...(settings.appearance?.table ?? {}) };
      // Níveis válidos (sem vazios), hierarquia de cima para baixo. Na
      // transposta, a dimensão das colunas não pode ser nível de grupo.
      const groupLevels = tableGroupBy
        .filter(Boolean)
        .filter((k) => !transposed || k !== effColDim);
      // "Formato do grupo": só níveis vigentes elegíveis (poda automática de
      // órfãos: nível removido/trocado, campo/dimensão que deixou de ser data
      // ou dimensão agregada que ganhou transform "por nome").
      const groupFmts: Record<string, GroupDateFormat> = {};
      for (const k of groupLevels) {
        const v = tableGroupFormats[k];
        if (v && v !== "inherit" && groupFormatEligible(k))
          groupFmts[k] = v as GroupDateFormat;
      }
      if (Object.keys(groupFmts).length > 0)
        table.groupDateFormats = groupFmts;
      else delete table.groupDateFormats;
      if (isEntityList) {
        // Listas de entidades: sem orientação transposta.
        delete table.orientation;
        delete table.colDim;
        if (groupLevels.length > 0) table.groupBy = groupLevels;
        else delete table.groupBy;
      } else {
        // Agregada E lista de Registros: orientação + agrupamento nas duas
        // orientações. Na transposta a dimensão de `colDim` (default: a 1ª)
        // vira as colunas e os níveis abaixo agrupam o eixo esquerdo.
        table.orientation = tableOrientation;
        // colDim só faz sentido na transposta; "" = automático (1ª dimensão).
        if (transposed && tableColDim && tableColDim === effColDim) {
          table.colDim = tableColDim;
        } else {
          delete table.colDim;
        }
        if (groupLevels.length > 0) table.groupBy = groupLevels;
        else delete table.groupBy;
      }
      settings = {
        ...settings,
        appearance: { ...(settings.appearance ?? {}), table },
      };
    }

    // KPI "Data atual": grava o modo sintético (resolvido no engine sem RPC) ou
    // limpa quando desmarcado. Não interfere nos KPIs meta/razão (vindos de preset).
    if (visualType === "kpi") {
      if (kpiToday) {
        settings.mode = "data_atual";
        settings.label = kpiTodayLabel.trim() || "Data atual";
      } else if (settings.mode === "data_atual") {
        delete settings.mode;
        delete settings.label;
      }
    }

    // Modos novos do Card (settings.card): valida o mínimo de cada modo e
    // grava; modo "value" (ou Data atual) limpa a chave.
    if (visualType === "kpi") {
      const cm = cardCfg.mode ?? "value";
      if (!kpiToday && cm !== "value") {
        if (cm === "record" && !cardCfg.rankField && !cardCfg.showField) {
          setError("Card (registro): escolha o campo de classificação.");
          return;
        }
        if ((cm === "topn" || cm === "list") && !cardCfg.labelField) {
          setError("Card (ranking/lista): escolha o campo do rótulo.");
          return;
        }
        if (cm === "topn" && !cardCfg.metric?.field) {
          setError("Card (ranking): escolha a métrica do ranking.");
          return;
        }
        if (cm === "formula") {
          if (!cardCfg.formula || cardCfg.formula.tokens.length === 0) {
            setError("Card (fórmula): escreva a fórmula.");
            return;
          }
          const v = validateFormula(
            cardCfg.formula,
            new Set(calcRefs.map((r) => r.ref))
          );
          if (!v.ok) {
            setError(v.error ?? "Fórmula inválida no Card.");
            return;
          }
          const p = validateCondAggRefs(cardCfg.formula, calcRefs);
          if (!p.ok) {
            setError(p.error ?? "Fórmula inválida no Card.");
            return;
          }
        }
        settings.card = cardCfg;
      } else {
        delete settings.card;
      }
    } else {
      delete settings.card;
    }

    // Comparação com período anterior: grava só quando habilitada num tipo
    // suportado (agregados); senão limpa (jsonb limpo).
    if (supportsComparison && !(visualType === "kpi" && kpiToday) && comparison.enabled) {
      settings.comparison = comparison;
    } else {
      delete settings.comparison;
    }

    // Dia útil e meta: mesma política (grava só quando habilitado no tipo
    // suportado; senão limpa).
    if (supportsBdAlign && bdAlign.enabled) {
      settings.businessDayAlign = bdAlign;
    } else {
      delete settings.businessDayAlign;
    }
    // Janela de períodos: grava quando configurada (default e/ou options);
    // runtime `active` nunca persiste no widget (vive na célula __pw__).
    if (
      supportsBdAlign &&
      periodWindow &&
      ((periodWindow.options?.length ?? 0) > 0 || periodWindow.default)
    ) {
      const { active: _active, ...pw } = periodWindow;
      settings.periodWindow = pw;
    } else {
      delete settings.periodWindow;
    }
    if (
      supportsGoalLine &&
      goalLine.enabled &&
      !(settings.comparison && settings.comparison.base === "goal")
    ) {
      settings.goalLine = goalLine;
    } else {
      delete settings.goalLine;
    }

    // SUB-FONTES (0078): só persiste "conviver" para subs efetivamente
    // selecionadas junto da pai (senão o toggle não teria efeito); limpa o resto.
    const coexistClean = coexistSubSources.filter((k) => {
      const parent = catalog.find((s) => s.key === k)?.parentKey;
      return sources.includes(k) && parent != null && sources.includes(parent);
    });
    if (coexistClean.length > 0) settings.coexistSubSources = coexistClean;
    else delete settings.coexistSubSources;
    // Exibição das sub-bases: persiste só quando difere do default ("stacked")
    // e há pernas extras num visual que as plota; senão limpa (inclui widget
    // que deixou de ter 2+ sub-bases).
    if (showSubSeriesMode && subSeriesMode !== "stacked") {
      settings.subSeriesMode = subSeriesMode;
    } else {
      delete settings.subSeriesMode;
    }

    const input = {
      title: title.trim() || null,
      visual_type: visualType,
      sources,
      splitBySource,
      dimensions: dimensions.filter((d) => d.field),
      metrics: metrics.filter((m) => m.field).map(cleanMetricSources),
      filters: cleanFilters,
      settings: { ...settings, ...tabPatch },
    };
    commit(input);
  }

  // ---- Prévia ao vivo (U4/B2) ----
  // Opt-in (consulta os dados a cada mudança, como um widget). O rascunho sai
  // do MESMO `save` (previewSink); inválido = sem prévia, com aviso.
  const previewable = supportsDraftPreview(
    visualType,
    isRecordList ? { rowMode: "records" } : undefined
  );
  const draftHolder: { input: Omit<WidgetInput, "grid_position"> | null } = {
    input: null,
  };
  if (open && livePreview && previewable) {
    save((input) => {
      draftHolder.input = input;
    });
  }
  const draftInput = draftHolder.input;
  const draftKey = draftInput ? JSON.stringify(draftInput) : "";
  const widgetIdForPreview = widget?.id ?? null;
  useEffect(() => {
    if (!draftKey) return;
    let cancelled = false;
    const t = window.setTimeout(async () => {
      setPreviewLoading(true);
      const res = await previewWidgetDraft(
        dashboardId,
        JSON.parse(draftKey),
        window.location.search,
        widgetIdForPreview
      );
      if (cancelled) return;
      setPreviewLoading(false);
      setPreview(
        res.ok
          ? { key: draftKey, data: res.data }
          : { key: draftKey, message: res.message }
      );
    }, 700);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [draftKey, dashboardId, widgetIdForPreview]);

  return (
    <PreferredFieldChipsContext.Provider value={sources}>
    <Sheet open={open} onOpenChange={setOpen}>
      {trigger ? <SheetTrigger asChild>{trigger}</SheetTrigger> : null}
      <ResizableSheetContent
        storageKey="widget-builder-width"
        defaultWidth={512}
        minWidth={360}
        className="overflow-y-auto"
      >
        <SheetHeader>
          <SheetTitle>{widget ? "Editar widget" : "Novo widget"}</SheetTitle>
          <SheetDescription>{builderDescription(visualType)}</SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-5 px-4 pb-6">
          <div className="flex flex-col gap-1.5">
            <Label>Título</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          {tabs.length > 0 ? (
            <div className="flex flex-col gap-1.5">
              <Label>Aba</Label>
              <Combobox
                searchable={false}
                options={tabs.map((t) => ({ value: t.id, label: t.name }))}
                value={tabId || tabs[0].id}
                onValueChange={setTabId}
                aria-label="Aba do widget"
              />
            </div>
          ) : null}

          <div className="flex flex-col gap-1.5">
            <Label>Visual</Label>
            <Combobox
              options={visualOptions}
              value={visualType}
              onValueChange={(v) => {
                setVisualType(v as VisualType);
                // v2.0 (28/11/2026): um Filtro de período NOVO herda o período
                // da barra global (?periodo=) em vez de "Todo o período" — antes
                // o widget recém-criado sobrescrevia a barra com outro período
                // e os números mudavam sem aviso.
                if (v === "filtro" && !widget && !filterPreset) {
                  const cur = new URLSearchParams(window.location.search).get(
                    "periodo"
                  );
                  if (cur && cur in PERIOD_PRESETS) setFilterPreset(cur);
                }
              }}
              aria-label="Visual"
            />
          </div>

          {/* Config do widget de filtro de período */}
          {visualType === "filtro" ? (
            <>
              <div className="flex flex-col gap-1.5">
                <Label>Campo de data</Label>
                <Combobox
                  options={dateFieldOptions}
                  chips={fieldSourceChips}
                  value={filterField}
                  onValueChange={setFilterField}
                  aria-label="Campo de data"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label>Período padrão</Label>
                <Combobox
                  options={presetOptions}
                  value={filterPreset}
                  onValueChange={setFilterPreset}
                  aria-label="Período padrão"
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label>Aplicar a</Label>
                <p className="text-muted-foreground text-xs">
                  Por padrão o filtro controla o dashboard inteiro, em todas as
                  abas — inclusive widgets criados depois. Desmarque os que não
                  devem reagir (o checkbox da aba marca/desmarca a aba inteira).
                </p>
                {targetable.length === 0 ? (
                  <p className="text-muted-foreground text-sm">
                    Nenhum outro widget para vincular ainda.
                  </p>
                ) : (
                  <TargetTabChecklist
                    targets={targetable}
                    tabs={tabs}
                    excluded={filterExcluded}
                    onToggle={toggleFilterExcluded}
                    onBulk={bulkExclude(setFilterExcluded)}
                  />
                )}
              </div>
            </>
          ) : null}

          {/* Config do widget de "Filtro por campo" */}
          {visualType === "filtro_campo" ? (
            <>
              <div className="flex flex-col gap-2">
                <Label className="gap-1.5">
                  Bases
                  <HelpHint ariaLabel="Como as bases do filtro funcionam">
                    <p>
                      Este filtro atinge os widgets cujas bases se sobrepõem às
                      escolhidas aqui — e neles só restringe os registros das
                      bases escolhidas; registros de outras bases dos
                      widgets-alvo não são afetados.
                    </p>
                  </HelpHint>
                </Label>
                <p className="text-muted-foreground text-xs">
                  Sem seleção = todas as bases.
                </p>
                <div className="flex flex-col gap-2 rounded-md border p-3">
                  {catalog.map((s) => (
                    <label key={s.key} className="flex items-center gap-2 text-sm">
                      <Checkbox
                        checked={sources.includes(s.key)}
                        onCheckedChange={() => toggleSource(s.key)}
                      />
                      {s.label}
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2 border-t pt-4">
                <div className="flex items-center justify-between">
                  <Label>Campos de busca (texto)</Label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setSearchFieldRows([...searchFieldRows, ""])}
                  >
                    <Plus className="size-4" /> Adicionar
                  </Button>
                </div>
                <p className="text-muted-foreground text-xs">
                  Colunas varridas pela caixa de busca (OR entre elas).
                </p>
                {searchFieldRows.map((sf, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Combobox
                      className="flex-1"
                      options={rpcFieldOptions}
                      chips={fieldSourceChips}
                      value={sf}
                      placeholder="— campo —"
                      onValueChange={(field) => {
                        const next = [...searchFieldRows];
                        next[i] = field;
                        setSearchFieldRows(next);
                      }}
                      aria-label="Campo de busca"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        setSearchFieldRows(
                          searchFieldRows.filter((_, j) => j !== i)
                        )
                      }
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2 border-t pt-4">
                <div className="flex items-center justify-between">
                  <Label>Campos filtráveis</Label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      setFilterFields([...filterFields, { field: "", op: "eq" }])
                    }
                  >
                    <Plus className="size-4" /> Adicionar
                  </Button>
                </div>
                <p className="text-muted-foreground text-xs">
                  Cada campo vira um controle no widget; o valor é digitado na
                  visualização.
                </p>
                {filterFields.map((f, i) => {
                  // Picker de opções visíveis: só p/ campo com dropdown de
                  // opções e operador com valor (o domínio muda com o campo —
                  // trocar campo/op p/ vazio zera a blacklist).
                  const optSrc = opHasNoValue(f.op ?? "eq")
                    ? null
                    : optionSourceFor(f.field);
                  return (
                    <div key={i} className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2">
                        <Combobox
                          className="flex-1"
                          options={rpcFieldOptions}
                          chips={fieldSourceChips}
                          value={f.field}
                          placeholder="— campo —"
                          onValueChange={(field) => {
                            const next = [...filterFields];
                            next[i] = { ...f, field, hiddenOptions: undefined };
                            setFilterFields(next);
                          }}
                          aria-label="Campo filtrável"
                        />
                        <Combobox
                          className="w-28 shrink-0"
                          searchable={false}
                          options={FILTER_OP_OPTIONS}
                          value={f.op ?? "eq"}
                          onValueChange={(op) => {
                            const next = [...filterFields];
                            next[i] = { ...f, op: op as FilterOp };
                            if (opHasNoValue(op as FilterOp))
                              next[i].hiddenOptions = undefined;
                            setFilterFields(next);
                          }}
                          aria-label="Operador"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() =>
                            setFilterFields(
                              filterFields.filter((_, j) => j !== i)
                            )
                          }
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                      {optSrc ? (
                        <VisibleOptionsPicker
                          hidden={f.hiddenOptions ?? []}
                          onChange={(next) => {
                            const rows = [...filterFields];
                            rows[i] = {
                              ...f,
                              hiddenOptions: next.length ? next : undefined,
                            };
                            setFilterFields(rows);
                          }}
                          load={loadOptionCandidates(optSrc)}
                        />
                      ) : null}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-col gap-2 border-t pt-4">
                <Label>Aplicar a</Label>
                <p className="text-muted-foreground text-xs">
                  Por padrão atinge todos os widgets com base sobreposta, em
                  todas as abas. Desmarque os que não devem reagir (o checkbox
                  da aba marca/desmarca a aba inteira).
                </p>
                {affectedSiblings.length === 0 ? (
                  <p className="text-muted-foreground text-sm">
                    Nenhum widget de dados compatível ainda.
                  </p>
                ) : (
                  <TargetTabChecklist
                    targets={affectedSiblings}
                    tabs={tabs}
                    excluded={excludedTargets}
                    onToggle={toggleExcluded}
                    onBulk={bulkExclude(setExcludedTargets)}
                  />
                )}
              </div>

              <div className="flex flex-col gap-2 border-t pt-4">
                <label className="flex items-center gap-2 text-sm">
                  <Checkbox
                    checked={ffSharedValue}
                    onCheckedChange={(v) => setFfSharedValue(v === true)}
                  />
                  Aplicar filtro para todos os usuários (compartilhado)
                  <HelpHint ariaLabel="Como o filtro compartilhado funciona">
                    <p>
                      Desmarcado (padrão), cada usuário mantém a própria
                      seleção. Marcado, quem mudar o filtro muda para todos que
                      veem este dashboard — como os filtros rápidos do card.
                    </p>
                  </HelpHint>
                </label>
              </div>
            </>
          ) : null}

          {/* Métrica calculada: fórmula sobre agregações dos registros */}
          {visualType === "calculado" ? (
            <div className="flex flex-col gap-1.5">
              {aggCalcFields.length > 0 ? (
                <>
                  <Label>Usar campo salvo</Label>
                  <Combobox
                    searchable={false}
                    options={[
                      { value: "", label: "Escrever a fórmula neste widget" },
                      ...toFieldOptions(aggCalcFields, sourceLabels),
                    ]}
                    value={calcField}
                    onValueChange={setCalcField}
                    className="w-full"
                    aria-label="Usar campo salvo"
                  />
                  <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                    <span>Fórmula escrita aqui vale só neste widget.</span>
                    <HelpHint ariaLabel="Campo salvo × fórmula do widget">
                      <p>
                        Campo salvo (&quot;Calculado — totais do recorte&quot;,
                        de Campos) = reutilizável em vários widgets; a
                        fórmula/moeda vêm do campo. Fórmula escrita aqui vale
                        só neste widget.
                      </p>
                    </HelpHint>
                  </p>
                </>
              ) : null}
              {!calcField ? (
                <>
                  <Label>Fórmula</Label>
                  <FormulaEditor
                    key={`calcw-${calcRecipeNonce}`}
                    context="aggregate"
                    catalog={calcRefs}
                    chips={fieldSourceChips}
                    sources={catalog}
                    preferBases={sources}
                    initial={
                      calcRecipeFormula ?? widget?.settings?.formula ?? null
                    }
                    onChange={(f) => setFormula(f)}
                    preview={aggPreview(sources, false, null)}
                    header={
                      <RecipeStrip
                        recipes={["conversion_rate"]}
                        aggCatalog={calcRefs}
                        sources={catalog}
                        onApply={(r) => {
                          setFormula(r.formula);
                          setCalcRecipeFormula(r.formula);
                          setCalcRecipeNonce((n) => n + 1);
                        }}
                      />
                    }
                  />
                </>
              ) : null}
              {/* Filtros rápidos (o calculado não usa o Accordion de dados). */}
              <div className="border-t pt-3">{quickFiltersBlock}</div>
            </div>
          ) : null}

          {/* Config da Calculadora: variáveis de campos (nome + fórmula). */}
          {visualType === "calculadora" ? (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <Label>Variáveis de campos</Label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    setCalcVariables((prev) => [
                      ...prev,
                      { id: newVarId(), name: "" },
                    ])
                  }
                >
                  <Plus className="size-4" /> Adicionar variável
                </Button>
              </div>
              <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                <span>
                  Cada variável entra na expressão como <code>[Nome]</code> —
                  digite <code>[</code> no card para buscar.
                </span>
                <HelpHint ariaLabel="Como as variáveis da calculadora funcionam">
                  <p>
                    Cada variável é um total dos dados (respeita filtros e
                    período do dashboard). A expressão é editada direto no
                    card da calculadora.
                  </p>
                </HelpHint>
              </p>
              {calcVariables.map((v, i) => (
                <div key={v.id} className="flex flex-col gap-2 rounded-md border p-3">
                  <div className="flex items-center gap-2">
                    <Input
                      value={v.name}
                      placeholder="Nome da variável (ex.: Vendas)"
                      onChange={(e) => updateVariable(i, { name: e.target.value })}
                      aria-label="Nome da variável"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label="Remover variável"
                      onClick={() =>
                        setCalcVariables((prev) => prev.filter((_, j) => j !== i))
                      }
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                  {/* Editor completo (visual+texto) — antes as variáveis eram
                      texto-only; ganharam paleta de funções, validação viva e
                      prévia. */}
                  <FormulaEditor
                    context="aggregate"
                    catalog={calcRefs}
                    chips={fieldSourceChips}
                    sources={catalog}
                    preferBases={sources}
                    initial={v.formula ?? null}
                    onChange={(f) => updateVariable(i, { formula: f })}
                    preview={aggPreview(sources, false, null)}
                  />
                </div>
              ))}
              {calcVariables.length === 0 ? (
                <p className="text-muted-foreground text-sm">
                  Sem variáveis a calculadora ainda funciona para contas
                  básicas (+ − × ÷ e parênteses).
                </p>
              ) : null}
            </div>
          ) : null}

          {/* Config da Nota: o texto é editado direto no card. */}
          {visualType === "nota" ? (
            <p className="text-muted-foreground flex items-center gap-1.5 rounded-md border p-3 text-sm">
              <span>
                O texto da nota é editado direto no card (modo{" "}
                <strong>Editar layout</strong> → clique no post-it).
              </span>
              <HelpHint ariaLabel="Recursos da nota">
                <p>
                  Use <code>{"{= … }"}</code> para cálculos com campos e
                  condicionais, e o botão <strong>Link…</strong> para
                  transformar palavras em atalhos para outros widgets. Cores em{" "}
                  <strong>Aparência</strong>.
                </p>
              </HelpHint>
            </p>
          ) : null}

          {/* Tabela Livre: estrutura editada direto no card. */}
          {visualType === "tabela_editavel" ? (
            <>
              <p className="text-muted-foreground rounded-md border p-3 text-sm">
                A tabela é montada direto no card: com{" "}
                <strong>Editar layout</strong> ativo, use os botões{" "}
                <strong>+</strong> para adicionar linhas/colunas e o cabeçalho
                de cada coluna para definir rótulo, tipo (livre, dimensão ou
                métrica) e quem pode editar. Digite livremente nas células; use{" "}
                <code>=</code> para fórmulas entre células e{" "}
                <code>{"{= … }"}</code> para valores do sistema.
              </p>
              {!widget && onRequestDraw ? (
                <div className="flex flex-col gap-1.5">
                  <Button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      onRequestDraw(title.trim() || null);
                    }}
                  >
                    <SquareDashedMousePointer className="size-4" /> Desenhar no
                    painel
                  </Button>
                  <p className="text-muted-foreground text-xs">
                    Arraste um retângulo no dashboard para posicionar e definir
                    a grade inicial — ou salve abaixo para uma grade 3×3.
                  </p>
                </div>
              ) : null}
            </>
          ) : null}

          {/* Config do KANBAN: modo, fonte, colunas (campo ou bucket de data),
              métrica da coluna e conteúdo do card. Colunas (ordem/cor/WIP)
              são configuradas no próprio card depois de criado. */}
          {visualType === "kanban" ? (
            (() => {
              const k = kanbanCfg;
              const src = k.source ?? "";
              const customsOf = (pred: (f: FieldDefinition) => boolean) =>
                fields
                  .filter(
                    (f) =>
                      pred(f) &&
                      (!src || fieldAppliesToSource(f.applies_to, src))
                  )
                  .map((f) => ({
                    value: `custom:${f.field_key}`,
                    label: f.label,
                  }));
              const groupOptions: ComboboxOption[] = [
                { value: "stage", label: "Etapa" },
                { value: "pipeline", label: "Pipeline" },
                { value: "sale_type", label: "Tipo de venda" },
                { value: "channel", label: "Canal" },
                ...customsOf(
                  (f) => f.data_type === "selecao" || f.data_type === "texto"
                ),
              ];
              const dateOptions: ComboboxOption[] = [
                { value: "closed_at", label: "Data de fechamento" },
                { value: "opened_at", label: "Data de abertura" },
                { value: "source_created_at", label: "Data de criação (origem)" },
                ...customsOf((f) => f.data_type === "data"),
              ];
              // Métricas expandidas (28/07/2026): opções compartilhadas com o
              // popover da página dedicada, na forma serializada
              // (encodeMetricSpec). O select cobre o legado `metric` (exibido
              // como "field:<ref>"; ao tocar, grava columnMetric e limpa o
              // legado).
              const metricOpts = kanbanMetricOptions(
                fields,
                src || undefined,
                catalog
              );
              const headerMetricOptions: ComboboxOption[] = [
                { value: "", label: "— nenhuma —" },
                ...metricOpts.fields,
                ...metricOpts.indicators,
              ];
              const badgeOptions: ComboboxOption[] = [
                { value: "", label: "—" },
                ...metricOpts.indicators,
                ...metricOpts.fields,
              ];
              const headerSpec =
                k.columnMetric?.spec ??
                (k.metric ? parseMetricSpec(`field:${k.metric}`) : null);
              const headerValue = headerSpec ? encodeMetricSpec(headerSpec) : "";
              const headerAgg: KanbanAgg =
                k.columnMetric?.agg ??
                (headerSpec ? defaultAggFor(headerSpec) : "sum");
              const setHeaderMetric = (v: string) => {
                const spec = v ? parseMetricSpec(v) : null;
                patchKanban({
                  columnMetric: spec ? { spec, agg: headerAgg } : undefined,
                  metric: undefined,
                });
              };
              // Slots de indicadores do card: `badges` ausente (legado) exibe
              // o default real (tarefas abertas no slot 1); qualquer toque
              // grava card.badges explícito.
              const badgeList = (): KanbanMetricSpec[] =>
                k.card?.badges ?? [{ kind: "tasks", metric: "open" }];
              const badgeAt = (i: number): string => {
                const s = badgeList()[i];
                return s ? encodeMetricSpec(s) : "";
              };
              const setBadge = (i: number, v: string) => {
                const list: (KanbanMetricSpec | null)[] = badgeList().slice(
                  0,
                  KANBAN_MAX_BADGES
                );
                while (list.length < KANBAN_MAX_BADGES) list.push(null);
                list[i] = v ? parseMetricSpec(v) : null;
                patchKanban({
                  card: {
                    ...k.card,
                    badges: list.filter(
                      (s): s is KanbanMetricSpec => s != null
                    ),
                  },
                });
              };
              const cardFieldOptions: ComboboxOption[] = [
                { value: "", label: "—" },
                { value: "stage", label: "Etapa" },
                { value: "value", label: "Valor" },
                { value: "responsible_id", label: "Responsável" },
                { value: "closed_at", label: "Data de fechamento" },
                { value: "source_created_at", label: "Data de criação (origem)" },
                ...customsOf(
                  (f) =>
                    f.data_type !== "calculado_agg" && f.data_type !== "calculado"
                ),
              ];
              const extra = (i: number) => k.card?.extraFields?.[i] ?? "";
              const setExtra = (i: number, v: string) => {
                const arr = [...(k.card?.extraFields ?? [])];
                arr[i] = v;
                patchKanban({
                  card: { ...k.card, extraFields: arr },
                });
              };
              return (
                <div className="flex flex-col gap-3 rounded-md border p-3">
                  <div className="flex flex-col gap-1.5">
                    <Label>Tipo de quadro</Label>
                    <Combobox
                      searchable={false}
                      options={[
                        { value: "registros", label: "Registros de uma base" },
                        { value: "tarefas", label: "Tarefas (fases de execução)" },
                      ]}
                      value={k.mode}
                      onValueChange={(v) =>
                        patchKanban({
                          mode: v === "tarefas" ? "tarefas" : "registros",
                        })
                      }
                      className="w-full"
                      aria-label="Tipo de quadro"
                    />
                  </div>

                  {k.mode === "tarefas" ? (
                    <div className="flex flex-col gap-1.5">
                      <Label>Quadro de tarefas</Label>
                      <Combobox
                        options={[
                          { value: "", label: "Minhas tarefas (todas visíveis)" },
                          ...(taskBoards ?? []).map((b) => ({
                            value: b.id,
                            label: b.name,
                          })),
                        ]}
                        value={k.taskBoardId ?? ""}
                        onValueChange={(v) =>
                          patchKanban({ taskBoardId: v || undefined })
                        }
                        className="w-full"
                        aria-label="Quadro de tarefas"
                      />
                      <p className="text-muted-foreground text-xs">
                        Aponte para um kanban de tarefas existente (fases dele)
                        ou mostre todas as tarefas visíveis por fase padrão.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-col gap-1.5">
                        <Label>Base dos registros</Label>
                        <Combobox
                          options={catalog.map((s) => ({
                            value: s.key,
                            label: s.label,
                          }))}
                          value={src}
                          onValueChange={(v) => patchKanban({ source: v })}
                          className="w-full"
                          aria-label="Base dos registros"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label>Colunas do quadro</Label>
                        <Combobox
                          searchable={false}
                          options={[
                            {
                              value: "field",
                              label: "Valores de um campo (ex.: etapa)",
                            },
                            {
                              value: "date",
                              label: "Períodos de um campo de data",
                            },
                            {
                              value: "custom",
                              label: "Personalizar (colunas livres)",
                            },
                          ]}
                          value={
                            k.columnSource === "custom"
                              ? "custom"
                              : k.dateBucket
                                ? "date"
                                : "field"
                          }
                          onValueChange={(v) =>
                            v === "custom"
                              ? patchKanban({
                                  columnSource: "custom",
                                  dateBucket: undefined,
                                  dateField: undefined,
                                  groupField: undefined,
                                  columns: k.columns?.length
                                    ? k.columns
                                    : DEFAULT_CUSTOM_COLUMNS,
                                })
                              : v === "date"
                                ? patchKanban({
                                    columnSource: undefined,
                                    dateBucket: k.dateBucket ?? "weekday",
                                    dateField: k.dateField ?? "source_created_at",
                                    groupField: undefined,
                                  })
                                : patchKanban({
                                    columnSource: undefined,
                                    dateBucket: undefined,
                                    dateField: undefined,
                                    groupField: k.groupField ?? "stage",
                                  })
                          }
                          className="w-full"
                          aria-label="Tipo de agrupamento"
                        />
                      </div>
                      {k.columnSource === "custom" ? (
                        <p className="text-muted-foreground text-xs">
                          As colunas são suas: adicione/renomeie pela engrenagem
                          do quadro ou pelo “+” ao lado das colunas. Mover um
                          card NÃO altera o registro — a posição vale só para
                          este quadro. Novos registros entram na primeira
                          coluna.
                          {k.allocationFieldKey ? (
                            <>
                              {" "}
                              Este quadro expõe a fase no campo “
                              {k.allocationFieldKey}” (ligue/desligue na
                              engrenagem “Colunas” do quadro).
                            </>
                          ) : null}
                        </p>
                      ) : k.dateBucket ? (
                        <>
                          <div className="flex flex-col gap-1.5">
                            <Label>Campo de data</Label>
                            <Combobox
                              options={dateOptions}
                              value={k.dateField ?? ""}
                              onValueChange={(v) => patchKanban({ dateField: v })}
                              className="w-full"
                              aria-label="Campo de data"
                            />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <Label>Período de cada coluna</Label>
                            <Combobox
                              searchable={false}
                              options={Object.entries(
                                KANBAN_DATE_BUCKET_LABELS
                              ).map(([value, label]) => ({ value, label }))}
                              value={k.dateBucket}
                              onValueChange={(v) =>
                                patchKanban({
                                  dateBucket:
                                    v in KANBAN_DATE_BUCKET_LABELS
                                      ? (v as KanbanDateBucket)
                                      : "weekday",
                                })
                              }
                              className="w-full"
                              aria-label="Período de cada coluna"
                            />
                          </div>
                        </>
                      ) : (
                        <div className="flex flex-col gap-1.5">
                          <Label>Campo que define as colunas</Label>
                          <Combobox
                            options={groupOptions}
                            value={k.groupField ?? "stage"}
                            onValueChange={(v) => patchKanban({ groupField: v })}
                            className="w-full"
                            aria-label="Campo que define as colunas"
                          />
                          <p className="text-muted-foreground text-xs">
                            Mover um card entre colunas altera esse valor no
                            registro.
                          </p>
                        </div>
                      )}
                      <div className="flex flex-col gap-1.5">
                        <Label>Métrica no cabeçalho da coluna</Label>
                        <div className="grid grid-cols-2 gap-3">
                          <Combobox
                            options={headerMetricOptions}
                            value={headerValue}
                            onValueChange={setHeaderMetric}
                            className="w-full"
                            aria-label="Métrica no cabeçalho"
                          />
                          {headerSpec ? (
                            <Combobox
                              searchable={false}
                              options={aggOptions}
                              value={headerAgg}
                              onValueChange={(v) =>
                                patchKanban({
                                  columnMetric: {
                                    spec: headerSpec,
                                    agg: v as KanbanAgg,
                                  },
                                  metric: undefined,
                                })
                              }
                              className="w-full"
                              aria-label="Agregação da métrica"
                            />
                          ) : null}
                        </div>
                        <p className="text-muted-foreground text-xs">
                          Campos numéricos ou indicadores calculados, com a
                          agregação escolhida por coluna.
                        </p>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label className="gap-1.5">
                          Indicadores do card (até {KANBAN_MAX_BADGES})
                          <HelpHint ariaLabel="O que são os indicadores do card">
                            <p>
                              Badges no rodapé do card — ex.: &ldquo;Leads
                              vinculados&rdquo; (registros conectados por
                              base), tarefas abertas/atrasadas ou idade em
                              dias.
                            </p>
                          </HelpHint>
                        </Label>
                        <div className="grid grid-cols-2 gap-3">
                          {Array.from(
                            { length: KANBAN_MAX_BADGES },
                            (_, i) => (
                              <Combobox
                                key={i}
                                options={badgeOptions}
                                value={badgeAt(i)}
                                onValueChange={(v) => setBadge(i, v)}
                                className="w-full"
                                aria-label={`Indicador do card ${i + 1}`}
                              />
                            )
                          )}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1.5">
                          <Label>Campo extra 1 (card)</Label>
                          <Combobox
                            options={cardFieldOptions}
                            value={extra(0)}
                            onValueChange={(v) => setExtra(0, v)}
                            className="w-full"
                            aria-label="Campo extra 1"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <Label>Campo extra 2 (card)</Label>
                          <Combobox
                            options={cardFieldOptions}
                            value={extra(1)}
                            onValueChange={(v) => setExtra(1, v)}
                            className="w-full"
                            aria-label="Campo extra 2"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <Label>Campo extra 3 (card)</Label>
                          <Combobox
                            options={cardFieldOptions}
                            value={extra(2)}
                            onValueChange={(v) => setExtra(2, v)}
                            className="w-full"
                            aria-label="Campo extra 3"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <Label>Campo extra 4 (card)</Label>
                          <Combobox
                            options={cardFieldOptions}
                            value={extra(3)}
                            onValueChange={(v) => setExtra(3, v)}
                            className="w-full"
                            aria-label="Campo extra 4"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label>Cor do card por campo</Label>
                        <Combobox
                          options={cardFieldOptions}
                          value={k.card?.colorField ?? ""}
                          onValueChange={(v) =>
                            patchKanban({
                              card: { ...k.card, colorField: v || undefined },
                            })
                          }
                          className="w-full"
                          aria-label="Cor do card por campo"
                        />
                      </div>
                    </>
                  )}
                </div>
              );
            })()
          ) : null}

          {/* Config da AGENDA: fonte + campo de data (registros no dia) e
              tarefas por vencimento. */}
          {visualType === "agenda" ? (
            (() => {
              const a = agendaCfg;
              const dateOptions: ComboboxOption[] = [
                { value: "closed_at", label: "Data de fechamento" },
                { value: "opened_at", label: "Data de abertura" },
                { value: "source_created_at", label: "Data de criação (origem)" },
                ...fields
                  .filter(
                    (f) =>
                      f.data_type === "data" &&
                      (!a.source || fieldAppliesToSource(f.applies_to, a.source))
                  )
                  .map((f) => ({
                    value: `custom:${f.field_key}`,
                    label: f.label,
                  })),
              ];
              return (
                <div className="flex flex-col gap-3 rounded-md border p-3">
                  <div className="flex flex-col gap-1.5">
                    <Label>Base dos registros</Label>
                    <Combobox
                      options={[
                        { value: "", label: "— nenhuma (só tarefas) —" },
                        ...catalog.map((s) => ({ value: s.key, label: s.label })),
                      ]}
                      value={a.source ?? ""}
                      onValueChange={(v) =>
                        patchAgenda({
                          source: v || undefined,
                          dateField: v
                            ? (a.dateField ?? "source_created_at")
                            : undefined,
                        })
                      }
                      className="w-full"
                      aria-label="Base dos registros"
                    />
                  </div>
                  {a.source ? (
                    <div className="flex flex-col gap-1.5">
                      <Label>Campo de data (aloca o registro no dia)</Label>
                      <Combobox
                        options={dateOptions}
                        value={a.dateField ?? ""}
                        onValueChange={(v) => patchAgenda({ dateField: v })}
                        className="w-full"
                        aria-label="Campo de data"
                      />
                    </div>
                  ) : null}
                  <label className="flex items-center gap-2 text-sm">
                    <Checkbox
                      checked={a.showTasks !== false}
                      onCheckedChange={(v) =>
                        patchAgenda({ showTasks: v === true })
                      }
                    />
                    Mostrar tarefas (vencimento)
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <Checkbox
                      checked={a.showNotes !== false}
                      onCheckedChange={(v) =>
                        patchAgenda({ showNotes: v === true })
                      }
                    />
                    Mostrar anotações do dia (post-its)
                  </label>
                  <div className="flex flex-col gap-1.5">
                    <Label>Visão inicial</Label>
                    <Combobox
                      searchable={false}
                      options={[
                        { value: "month", label: "Mês" },
                        { value: "week", label: "Semana" },
                      ]}
                      value={a.defaultView ?? "month"}
                      onValueChange={(v) =>
                        patchAgenda({
                          defaultView: v === "week" ? "week" : "month",
                        })
                      }
                      className="w-full"
                      aria-label="Visão inicial"
                    />
                  </div>
                </div>
              );
            })()
          ) : null}

          {/* Config da Forma e da Linha divisória: tipo (só forma), texto
              interno e atalho para widget. A linha divisória não tem combobox
              de tipo (kind fixo "linha"); a forma não oferece mais "linha"
              para formas novas (o tipo próprio assumiu) — exceto quando o
              valor ATUAL é "linha" (forma legada não backfillada, ex.:
              re-import de JSON antigo), p/ o combobox não exibir valor órfão. */}
          {visualType === "forma" || visualType === "linha_divisoria" ? (
            <>
              {visualType === "forma" ? (
                <div className="flex flex-col gap-1.5">
                  <Label>Forma</Label>
                  <Combobox
                    searchable={false}
                    options={(Object.keys(SHAPE_KIND_LABELS) as ShapeKind[])
                      .filter((k) => k !== "linha" || shapeKind === "linha")
                      .map((k) => ({ value: k, label: SHAPE_KIND_LABELS[k] }))}
                    value={shapeKind}
                    onValueChange={(v) => setShapeKind(v as ShapeKind)}
                    aria-label="Tipo de forma"
                  />
                </div>
              ) : null}
              {visualType === "linha_divisoria" || shapeKind === "linha" ? (
                <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                  <span>
                    No modo edição, arraste o corpo ou as pontas direto no
                    painel.
                  </span>
                  <HelpHint ariaLabel="Como a linha se comporta">
                    <p>
                      A linha é livre: não se prende às colunas do grid e fica
                      sempre na horizontal ou na vertical (a ponta decide pelo
                      gesto dominante).
                    </p>
                  </HelpHint>
                </p>
              ) : null}
              <div className="flex flex-col gap-1.5">
                <Label>Texto na forma</Label>
                <Input
                  value={shapeText}
                  onChange={(e) => setShapeText(e.target.value)}
                  placeholder="Opcional"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Atalho para widget</Label>
                <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                  <span>
                    Clicar na forma (fora do modo edição) vai até o
                    widget-alvo.
                  </span>
                  <HelpHint ariaLabel="Como o atalho da forma funciona">
                    <p>
                      O alvo pode estar em qualquer aba deste dashboard ou de
                      outro — o clique navega e centraliza o widget na tela.
                    </p>
                  </HelpHint>
                </p>
                <WidgetLinkPicker
                  currentDashboardId={dashboardId}
                  value={shapeLink}
                  onChange={setShapeLink}
                />
              </div>
              <p className="text-muted-foreground text-xs">
                Cores (preenchimento/contorno/texto) em{" "}
                <strong>Aparência</strong>.
              </p>
            </>
          ) : null}

          {/* Config da Imagem: arquivo enviado, ajuste, alt e ação de clique. */}
          {visualType === "imagem" ? (
            <>
              <div className="flex flex-col gap-1.5">
                <Label>Imagem</Label>
                <input
                  ref={imageFileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    e.target.value = "";
                    if (f) void uploadImage(f);
                  }}
                />
                {imageAssetId ? (
                  <div className="bg-muted/40 flex h-28 items-center justify-center overflow-hidden rounded-md border">
                    {/* eslint-disable-next-line @next/next/no-img-element -- arquivo da própria origem */}
                    <img
                      src={widgetImageSrc(imageAssetId) ?? undefined}
                      alt="Prévia da imagem enviada"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                ) : null}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="w-fit"
                  disabled={imageUploading}
                  onClick={() => imageFileRef.current?.click()}
                >
                  <Upload className="size-4" />
                  {imageUploading
                    ? "Enviando…"
                    : imageAssetId
                      ? "Trocar imagem"
                      : "Enviar imagem"}
                </Button>
                {imageUploadError ? (
                  <p role="alert" className="text-destructive text-xs">
                    {imageUploadError}
                  </p>
                ) : null}
                {hadLegacyImageUrl && !imageAssetId ? (
                  <p className="text-warning text-xs">
                    Este widget usava uma imagem por link, que não é mais
                    exibida. Envie o arquivo para substituí-la.
                  </p>
                ) : null}
                <p className="text-muted-foreground text-xs">
                  Qualquer imagem comum (PNG, JPG, WebP, GIF, SVG…): arquivos
                  grandes são reduzidos automaticamente. PNG com fundo
                  transparente aparece sem card por trás.
                </p>
                {imageUploadNote ? (
                  <p className="text-muted-foreground text-xs">{imageUploadNote}</p>
                ) : null}
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Ajuste no card</Label>
                <Combobox
                  searchable={false}
                  options={(
                    Object.keys(IMAGE_FIT_LABELS) as ImageFit[]
                  ).map((k) => ({ value: k, label: IMAGE_FIT_LABELS[k] }))}
                  value={imageFit}
                  onValueChange={(v) => setImageFit(v as ImageFit)}
                  aria-label="Ajuste da imagem no card"
                />
                <p className="text-muted-foreground text-xs">
                  O tamanho do card é livre — redimensione pelas bordas no modo
                  edição.
                </p>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Ao clicar (fora do modo edição)</Label>
                <Combobox
                  searchable={false}
                  options={(
                    Object.keys(IMAGE_CLICK_LABELS) as ImageClickAction[]
                  ).map((k) => ({ value: k, label: IMAGE_CLICK_LABELS[k] }))}
                  value={imageClick}
                  onValueChange={(v) => setImageClick(v as ImageClickAction)}
                  aria-label="Ação ao clicar na imagem"
                />
              </div>
              {imageClick === "link" ? (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="image-href">Link do clique</Label>
                  <Input
                    id="image-href"
                    value={imageHref}
                    onChange={(e) => setImageHref(e.target.value)}
                    placeholder="https://exemplo.com/pagina"
                    inputMode="url"
                    spellCheck={false}
                  />
                  <p className="text-muted-foreground text-xs">
                    Abre em nova aba. Endereço próprio (https://) — não é a URL
                    da imagem.
                  </p>
                </div>
              ) : null}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="image-alt">Texto alternativo</Label>
                <Input
                  id="image-alt"
                  value={imageAlt}
                  onChange={(e) => setImageAlt(e.target.value)}
                  placeholder="Opcional — descrição p/ leitores de tela"
                />
              </div>
            </>
          ) : null}

          {/* KPI "Data atual": mostra o dia de hoje (Brasília), sem métrica. */}
          {visualType === "kpi" ? (
            <div className="flex flex-col gap-2 rounded-md border p-3">
              <label className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={kpiToday}
                  onCheckedChange={(v) => setKpiToday(v === true)}
                />
                Card de Data atual (mostra o dia de hoje, horário de Brasília)
              </label>
              {kpiToday ? (
                <>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="kpi-today-label">Rótulo</Label>
                    <Input
                      id="kpi-today-label"
                      value={kpiTodayLabel}
                      onChange={(e) => setKpiTodayLabel(e.target.value)}
                      placeholder="Data atual"
                    />
                  </div>
                  <p className="text-muted-foreground text-xs">
                    Métricas e filtros são ignorados neste modo.
                  </p>
                </>
              ) : null}
            </div>
          ) : null}

          {/* Modos do Card: registro (maior/menor), ranking, lista e fórmula. */}
          {visualType === "kpi" && !kpiToday ? (
            <CardModeSection
              value={cardCfg}
              onChange={setCardCfg}
              fieldOptions={availableOptions}
              rankOptions={cardRankOptions}
              metricFieldOptions={cardMetricOptions}
              fieldChips={fieldSourceChips}
              calcRefs={calcRefs}
              sources={catalog}
              previewAdapter={aggPreview(sources, false, null)}
            />
          ) : null}

          {previewable ? (
            <div className="flex flex-col gap-2 rounded-md border p-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium">Prévia</span>
                <Button
                  type="button"
                  size="sm"
                  variant={livePreview ? "secondary" : "outline"}
                  className="h-7 text-xs"
                  aria-pressed={livePreview}
                  onClick={() => setLivePreview((v) => !v)}
                >
                  {livePreview ? "Desligar prévia" : "Ver prévia ao vivo"}
                </Button>
              </div>
              {livePreview ? (
                <>
                  <div className="relative h-56 overflow-hidden rounded border">
                    {!draftKey ? (
                      <p className="text-muted-foreground flex h-full items-center justify-center p-3 text-center text-xs">
                        Complete a configuração (base, métrica ou dimensão)
                        para ver a prévia.
                      </p>
                    ) : preview?.message ? (
                      <p className="text-muted-foreground flex h-full items-center justify-center p-3 text-center text-xs">
                        {preview.message}
                      </p>
                    ) : preview?.data ? (
                      <WidgetChart
                        visualType={visualType}
                        data={preview.data}
                        appearance={draftInput?.settings?.appearance}
                        metricsConfig={draftInput?.metrics ?? []}
                      />
                    ) : (
                      <p className="text-muted-foreground flex h-full items-center justify-center text-xs">
                        Calculando…
                      </p>
                    )}
                    {previewLoading ? (
                      <Loader2
                        className="text-muted-foreground absolute top-1.5 right-1.5 size-4 animate-spin"
                        aria-label="Atualizando a prévia"
                      />
                    ) : null}
                  </div>
                  <p className="text-muted-foreground text-xs">
                    Com o período e os filtros do painel. Nada é gravado até
                    você salvar.
                  </p>
                </>
              ) : (
                <p className="text-muted-foreground text-xs">
                  Mostra o resultado enquanto você monta, sem salvar (consulta
                  os dados a cada mudança).
                </p>
              )}
            </div>
          ) : null}

          {/* Bloco de dados em seções recolhíveis. O badge resume o que está
              configurado, visível mesmo com a seção fechada. Todas abrem
              recolhidas; o usuário expande sob demanda. */}
          {visualType !== "filtro" &&
          visualType !== "filtro_campo" &&
          visualType !== "calculado" &&
          visualType !== "calculadora" &&
          visualType !== "nota" &&
          visualType !== "forma" &&
          visualType !== "linha_divisoria" &&
          visualType !== "imagem" &&
          visualType !== "tabela_editavel" &&
          visualType !== "kanban" &&
          visualType !== "agenda" ? (
          <Accordion type="multiple" className="-mt-2">
          {/* Fontes + modo de combinação */}
          <BuilderSection
            value="fontes"
            title="Bases de dados"
            badge={
              sources.length === 0 ? "Todas" : sources.length === 1 ? "1 selecionada" : `${sources.length} selecionadas`
            }
          >
            <p className="text-muted-foreground text-xs">
              Sem seleção = todas as bases. Colunas correspondidas (↔) somam
              entre as bases escolhidas.
            </p>
            <div className="flex flex-col gap-2 rounded-md border p-3">
              {/* PASTAS (0107): heading por pasta (quando houver) e cada
                  raiz seguida das PRÓPRIAS subs (antes as subs ficavam
                  todas no fim do catálogo, longe da pai). */}
              {builderSourceGroups.map((g) => (
                <div
                  key={g.folder?.id ?? "__sem_pasta__"}
                  className="flex flex-col gap-2"
                >
                  {showBuilderFolders ? (
                    <p className="text-muted-foreground text-xs font-medium uppercase">
                      {g.folder?.label ?? IMPLICIT_FOLDER_LABEL}
                    </p>
                  ) : null}
                  {g.roots
                    .flatMap((root) => [
                      root,
                      ...subSourcesOf(root.key, catalog),
                    ])
                    .map((s) => renderBuilderSourceRow(s))}
                </div>
              ))}
              {orphanSubSources.map((s) => renderBuilderSourceRow(s))}
            </div>
            <label className="mt-1 flex items-center gap-2 text-sm">
              <Checkbox
                checked={splitBySource}
                onCheckedChange={(v) => setSplitBySource(v === true)}
              />
              Quebrar por base (uma série por base)
            </label>
            {showSubSeriesMode ? (
              <div className="mt-1 flex flex-col gap-1.5">
                <Label>Exibição das sub-bases</Label>
                <Combobox
                  searchable={false}
                  options={[
                    {
                      value: "stacked",
                      label: "Empilhado (segmentos por sub-base)",
                    },
                    {
                      value: "total",
                      label: "Total (somado, sem coluna Base)",
                    },
                    {
                      value: "grouped",
                      label: "Lado a lado (uma barra por sub-base)",
                    },
                  ]}
                  value={subSeriesMode}
                  onValueChange={(v) =>
                    setSubSeriesMode(v as "stacked" | "total" | "grouped")
                  }
                  aria-label="Exibição das sub-bases"
                />
                <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                  <span>Com 2+ sub-bases, cada uma vira uma série própria.</span>
                  <HelpHint ariaLabel="Como sub-bases viram séries">
                    <p>
                      Com 2+ sub-bases da mesma base, cada uma vira uma série
                      com a contagem PRÓPRIA. &quot;Total&quot; soma as
                      sub-bases por categoria — a coluna &quot;Base&quot; some
                      da tabela e do CSV.
                    </p>
                  </HelpHint>
                </p>
              </div>
            ) : null}
            {hasSubLegs &&
            ["pizza", "funil", "kpi"].includes(visualType) ? (
              <p className="text-muted-foreground mt-1 text-xs">
                Pizza, funil e cards sempre SOMAM as sub-bases por categoria
                (sem série separada por sub-base).
              </p>
            ) : null}
          </BuilderSection>

          {/* 28/11/2026: Dimensões e Métricas não se aplicam à Tree (mostrava
              seções que não fazem nada). */}
          {!isTreeWidget ? (
          <>
          {/* Dimensões (no modo lista, definem também as colunas exibidas) */}
          <BuilderSection
            value="dimensoes"
            title={isRecordList ? "Dimensões (colunas da tabela)" : "Dimensões"}
            badge={
              dimensions.filter((d) => d.field).length > 0
                ? String(dimensions.filter((d) => d.field).length)
                : null
            }
          >
            {dimensions.map((d, i) => {
              const af = available.find((a) => a.field === d.field);
              const isAxis = parseManualAxisRef(d.field) != null;
              return (
                <DimensionRow
                  key={i}
                  dim={d}
                  // No modo lista as dimensões são colunas do cliente → permite
                  // campos sintéticos (ex.: "Data atual"). Na tabela/gráfico
                  // agregado a dimensão vai ao RPC → só campos reais.
                  fieldOptions={organizeFields(
                    isRecordList
                      ? availableOptions
                      : [...rpcFieldOptions, ...manualAxisFieldOptions(manualAxes)]
                  )}
                  fieldChips={isRecordList ? fieldSourceChips : axisChips}
                  transformOptions={transformOptions}
                  dateAggOptions={dateAggOptions}
                  isDateField={isAxis ? false : isDate(d.field)}
                  defaultLabel={
                    manualAxisDefaultLabel(d.field, manualAxes) ??
                    fieldLabel(d.field, available)
                  }
                  isRecordList={isRecordList}
                  columnAggValue={columnAgg[d.field]}
                  unifiedSourceOptions={
                    isRecordList && d.field.startsWith("unified:")
                      ? unifiedSourceOptionsFor(d.field)
                      : undefined
                  }
                  unifiedSourcesValue={columnUnifiedSources[d.field] ?? []}
                  onUnifiedSourcesChange={(list) =>
                    setColumnUnifiedSources((prev) => {
                      const next = { ...prev };
                      if (list.length > 0) next[d.field] = list as SourceKey[];
                      else delete next[d.field];
                      return next;
                    })
                  }
                  caseCapable={isAxis ? false : caseCapableFor(d)}
                  caseCatalog={caseDimCatalog}
                  editable={effEditable(d.field)}
                  writeBack={columnFlags[d.field]?.writeBack ?? false}
                  editableCapable={af?.editableCapable ?? false}
                  writable={af?.writable ?? false}
                  fieldMenu={isAxis ? null : renderFieldMenu(d.field)}
                  onChange={(patch) =>
                    setDimensions((prev) => {
                      const next = [...prev];
                      next[i] = { ...prev[i], ...patch };
                      return next;
                    })
                  }
                  onRemove={() =>
                    setDimensions((prev) => prev.filter((_, j) => j !== i))
                  }
                  onColumnAggChange={(a) =>
                    setColumnAgg((prev) => ({ ...prev, [d.field]: a }))
                  }
                  onFlagChange={(patch) => setColumnFlag(d.field, patch)}
                />
              );
            })}
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="self-start"
              onClick={() =>
                setDimensions((prev) => [
                  ...prev,
                  { field: "", transform: "none" },
                ])
              }
            >
              <Plus className="size-4" /> Adicionar dimensão
            </Button>
            {/* Criar coluna direto no editor (admins) */}
            {canManageFields ? (
              <div className="flex items-center justify-between rounded-md border border-dashed px-3 py-2">
                <span className="text-muted-foreground text-xs">
                  Falta uma coluna? Crie sem sair do editor.
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setEditingField(null);
                    setFieldSheetOpen(true);
                  }}
                >
                  <Plus className="size-4" /> Novo campo
                </Button>
              </div>
            ) : null}
          </BuilderSection>

          {/* Métricas */}
          <BuilderSection
            value="metricas"
            title="Métricas"
            badge={metrics.length > 0 ? String(metrics.length) : null}
          >
            {metrics.map((m, i) => {
              // 28/11/2026 (U3): métrica de uma base que NÃO está no widget
              // calculava "—" sem explicação. Avisa e oferece incluir a base.
              const fSource = available.find((a) => a.field === m.field)?.source;
              const baseMismatch =
                fSource && sources.length > 0 && !sources.includes(fSource)
                  ? fSource
                  : null;
              return (
              <div key={i} className="flex flex-col gap-1">
              {baseMismatch ? (
                <p
                  role="alert"
                  className="text-foreground bg-warning/15 border-warning/40 flex flex-wrap items-center gap-2 rounded-md border px-2 py-1.5 text-xs"
                >
                  <span>
                    Esta métrica é da base{" "}
                    <strong>{sourceLabels[baseMismatch] ?? baseMismatch}</strong>,
                    que não está no widget — o resultado ficará vazio (—).
                  </span>
                  <button
                    type="button"
                    className="underline"
                    onClick={() => setSources((prev) => [...prev, baseMismatch])}
                  >
                    Incluir a base no widget
                  </button>
                </p>
              ) : null}
              <MetricRow

                metric={m}
                metricOptions={organizeFields(metricOptions)}
                fieldChips={metricChips}
                aggOptions={aggOptions}
                isMoney={isMoneyField(m.field)}
                isAggCalc={isAggCalcField(m.field)}
                isCalcSentinel={m.field === CALC_METRIC_FIELD}
                isManual={parseManualRef(m.field) != null}
                calcRefs={calcRefs}
                sourceDefs={catalog}
                previewAdapter={aggPreview(
                  m.sources && m.sources.length > 0 ? m.sources : sources,
                  m.resultPercent === true,
                  m.resultCurrency ?? null
                )}
                onSaveAsField={
                  canManageFields
                    ? () => {
                        // Promove a fórmula ad-hoc a campo reutilizável: abre o
                        // FieldForm pré-preenchido; ao criar, a métrica passa a
                        // apontar p/ o campo salvo (onDone abaixo).
                        setFieldPreset({
                          dataType: "calculado_agg",
                          formula: m.formula ?? null,
                          replaceMetricIndex: i,
                        });
                        setEditingField(null);
                        setFieldSheetOpen(true);
                      }
                    : undefined
                }
                resultFormatOptions={[
                  { value: "", label: "Número (sem moeda)" },
                  { value: "percent", label: "Percentual (%) — exibe ×100" },
                  ...(currencyOptions ?? []).map((o) => ({
                    value: o.value,
                    label: `Moeda — ${o.label}`,
                  })),
                ]}
                defaultLabel={
                  isAggCalcField(m.field)
                    ? m.field === CALC_METRIC_FIELD
                      ? "Fórmula"
                      : fieldLabel(m.field, available)
                    : m.field === "*"
                      ? "Contagem de registros"
                      : // Base manual (v1.26): a série não é AvailableField —
                        // o fieldLabel devolveria o ref cru.
                        (manualSeriesLabel(m.field, manualSeries) ??
                        `${AGG_LABELS[m.agg]} · ${fieldLabel(m.field, available)}`)
                }
                fieldMenu={renderFieldMenu(m.field)}
                sourceOptions={metricSourceOptions(m)}
                onFieldChange={(field) => {
                  setMetrics((prev) => {
                    const next = [...prev];
                    const cur = prev[i];
                    if (isAggCalcField(field)) {
                      // Métrica calculada de agregados: a fórmula manda (agg
                      // persiste 'sum' por compat); fórmula/moeda ad-hoc só no
                      // sentinela 'calc:formula'. `sources` sobrevive à troca
                      // de campo (como o label — é config da LINHA da métrica).
                      next[i] = {
                        field,
                        agg: "sum",
                        calc: true,
                        label: cur.label,
                        sources: cur.sources,
                        ...(field === CALC_METRIC_FIELD
                          ? {
                              formula: cur.formula,
                              resultCurrency: cur.resultCurrency,
                              resultPercent: cur.resultPercent,
                            }
                          : {}),
                      };
                    } else {
                      // Base manual (v1.26): `agg` é ignorada pelo engine (o
                      // valor da linha É a soma dos lançamentos que caem no
                      // recorte — applyManualBase) e `sources` não significa
                      // nada, porque a Base manual não tem record_type.
                      const manual = parseManualRef(field) != null;
                      const cleaned: Metric = {
                        ...cur,
                        field,
                        agg: field === "*" ? "count" : manual ? "sum" : cur.agg,
                      };
                      delete cleaned.calc;
                      delete cleaned.formula;
                      delete cleaned.resultCurrency;
                      delete cleaned.resultPercent;
                      if (manual) delete cleaned.sources;
                      next[i] = cleaned;
                    }
                    return next;
                  });
                }}
                onChange={(patch) => updateMetric(i, patch)}
                onRemove={() =>
                  setMetrics((prev) => prev.filter((_, j) => j !== i))
                }
              />
              </div>
              );
            })}
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="self-start"
              onClick={() =>
                setMetrics((prev) => [...prev, { field: "*", agg: "count" }])
              }
            >
              <Plus className="size-4" /> Adicionar métrica
            </Button>
          </BuilderSection>
          </>
          ) : null}

          {/* Filtros (fixos do widget + barra de busca + filtros rápidos) */}
          <BuilderSection
            value="filtros"
            title="Filtros"
            badge={
              filters.length + quickFilters.filter((e) => e.field).length > 0
                ? String(
                    filters.length + quickFilters.filter((e) => e.field).length
                  )
                : null
            }
          >
            {filters.map((f, i) => (
              <FilterRow
                key={i}
                filter={f}
                fieldOptions={organizeFields([
                  ...rpcFieldOptions,
                  ...manualAxisFieldOptions(manualAxes),
                  // v1.33 (10/10/2026): filtro "Tem tarefa" (task-filter-options).
                  ...TASK_FILTER_FIELD_OPTIONS,
                ])}
                fieldChips={axisChips}
                // 0143: num eixo de família só `=`/`≠`/`em (lista)` fazem
                // sentido. `é vazio` fica FORA de propósito: ele confundiria
                // "não declarou a família" (outro nível) com "declarou o
                // residual" (este nível), que é a distinção inteira — e o
                // residual já é um valor selecionável na lista.
                opOptions={
                  parseManualAxisRef(f.field) != null
                    ? FILTER_OP_OPTIONS.filter((o) =>
                        MANUAL_COORD_OPS.includes(o.value as FilterOp)
                      )
                    : FILTER_OP_OPTIONS
                }
                sourceOptions={filterSourceOptions(f)}
                // 0143: eixo de FAMÍLIA — os valores são as chaves dos
                // MEMBROS. A decisão fica AQUI, e não dentro de
                // `filterValueSource`: um early return com closure ali dentro
                // faz o React Compiler desistir de compilar o construtor
                // (medido), e com ele cai a memoização do `calcRefs`.
                valueSource={
                  manualAxisValueSource(f.field, manualAxes) ??
                  filterValueSource(f.field)
                }
                onChange={(patch) =>
                  setFilters((prev) => {
                    const next = [...prev];
                    next[i] = { ...prev[i], ...patch };
                    return next;
                  })
                }
                onRemove={() =>
                  setFilters((prev) => prev.filter((_, j) => j !== i))
                }
              />
            ))}
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="self-start"
              onClick={() =>
                setFilters((prev) => [
                  ...prev,
                  { field: "", op: "eq", value: "" },
                ])
              }
            >
              <Plus className="size-4" /> Adicionar filtro
            </Button>

            {/* Controles de filtro na VISUALIZAÇÃO, agrupados aqui: a barra de
                busca embutida (tabelas) e os filtros rápidos (dropdowns). */}
            {visualType === "tabela" ? (
              <label className="flex items-center gap-2 border-t pt-3 text-sm">
                <Checkbox
                  checked={showFilterBar}
                  onCheckedChange={(v) => setShowFilterBar(v === true)}
                />
                Mostrar barra de busca/filtro na tabela
              </label>
            ) : null}
            {supportsQuickFilters ? (
              <div className={visualType === "tabela" ? "" : "border-t pt-3"}>
                {quickFiltersBlock}
              </div>
            ) : null}
          </BuilderSection>

          {/* Opções da tabela: modo lista, orientação e agrupamento */}
          {visualType === "tabela" ? (
            <BuilderSection
              value="tabela"
              title="Opções da tabela"
              badge={recordsMode ? "Registros individuais" : "Agregada"}
            >
              <label className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={recordsMode}
                  onCheckedChange={(v) => setRecordsMode(v === true)}
                />
                Linhas = registros individuais (permite editar valores)
              </label>
              {isRecordList ? (
                <div className="flex flex-col gap-1.5">
                  <Label>Base das linhas</Label>
                  <Combobox
                    searchable={false}
                    options={[
                      { value: "records", label: "Registros" },
                      { value: "responsibles", label: "Responsáveis" },
                      { value: "operations", label: "Operações" },
                    ]}
                    value={rowSource}
                    onValueChange={(v) => setRowSource(v as RowSource)}
                    aria-label="Base das linhas"
                  />
                  <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                    <span>As colunas são as Dimensões acima (na ordem).</span>
                    <HelpHint ariaLabel="Edição inline das colunas">
                      <p>
                        Campos personalizados não calculados ficam editáveis
                        (se o papel permitir) e gravam na entidade listada.
                      </p>
                    </HelpHint>
                  </p>
                </div>
              ) : null}
              {/* A barra de busca/filtro é configurada na seção "Filtros"
                  (agrupada com os filtros rápidos). */}
              {/* Orientação (agregada + lista de Registros) + Agrupar por (todos) */}
              <div className="flex flex-col gap-3 border-t pt-3">
                {!isEntityList ? (
                  <div className="flex flex-col gap-1.5">
                    <Label>Orientação</Label>
                    <Combobox
                      searchable={false}
                      options={orientationOptions}
                      value={tableOrientation}
                      onValueChange={(v) =>
                        setTableOrientation(v as "rows" | "columns")
                      }
                      aria-label="Orientação da tabela"
                    />
                  </div>
                ) : null}
                {transposed ? (
                  <div className="flex flex-col gap-1.5">
                    <Label>Colunas do topo</Label>
                    <Combobox
                      searchable={false}
                      options={allGroupByOptions}
                      value={effColDim}
                      onValueChange={(v) => {
                        setTableColDim(v);
                        // A dimensão das colunas não pode seguir como nível de
                        // grupo (grupo == coluna seria degenerado).
                        setTableGroupBy((prev) => prev.filter((k) => k !== v));
                      }}
                      aria-label="Dimensão das colunas do topo"
                    />
                    <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                      <span>Os valores desta dimensão viram as colunas do topo.</span>
                      <HelpHint ariaLabel="Como o pivot funciona">
                        <p>
                          As demais dimensões ficam disponíveis no
                          &quot;Agrupar por&quot; para agrupar o eixo esquerdo.
                        </p>
                      </HelpHint>
                    </p>
                  </div>
                ) : null}
                {(() => {
                  return (
                    <div className="flex flex-col gap-1.5">
                      <Label>Agrupar por</Label>
                      {tableGroupBy.map((level, idx) => (
                        <div key={idx} className="flex flex-col gap-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-muted-foreground w-5 shrink-0 text-right text-xs tabular-nums">
                              {idx + 1}.
                            </span>
                            <div className="flex-1">
                              <Combobox
                                searchable={false}
                                options={levelOptions(idx)}
                                value={level}
                                placeholder="— selecione —"
                                onValueChange={(v) => setGroupLevel(idx, v)}
                                aria-label={`Agrupar por — nível ${idx + 1}`}
                              />
                            </div>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="text-muted-foreground hover:text-destructive size-8 shrink-0"
                              onClick={() => removeGroupLevel(idx)}
                              title="Remover nível"
                              aria-label={`Remover nível ${idx + 1}`}
                            >
                              <Trash2 className="size-4" />
                            </Button>
                          </div>
                          {/* Formato do GRUPO (níveis de data): funde/rotula o
                              cabeçalho sem alterar o formato da dimensão nas
                              linhas expandidas. Na agregada, só dims SEM
                              transform "por nome" (ver groupFormatEligible). */}
                          {groupFormatEligible(level) ? (
                            <div className="flex items-center gap-1.5 pl-6 pr-9">
                              <Label className="text-muted-foreground shrink-0 text-xs font-normal">
                                Formato do grupo
                              </Label>
                              <div className="flex-1">
                                <Combobox
                                  searchable={false}
                                  options={groupFormatOptions}
                                  value={tableGroupFormats[level] ?? "inherit"}
                                  onValueChange={(v) => setGroupFormat(level, v)}
                                  aria-label={`Formato do grupo — nível ${idx + 1}`}
                                />
                              </div>
                            </div>
                          ) : null}
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="self-start"
                        disabled={!canAddGroupLevel}
                        onClick={addGroupLevel}
                      >
                        <Plus className="size-4" />
                        {tableGroupBy.length === 0
                          ? "Agrupar por…"
                          : "Adicionar nível"}
                      </Button>
                      <p className="text-muted-foreground text-xs">
                        {transposed ? (
                          <>
                            Na orientação transposta, a 1ª dimensão fica nas colunas
                            do topo e as dimensões escolhidas aqui viram grupos
                            recolhíveis dentro de cada métrica. Recolhido mostra o
                            total; expandido detalha cada grupo. Vários níveis criam
                            uma hierarquia (o 1º aninha os demais dentro).
                          </>
                        ) : (
                          <>
                            Agrupa as linhas por uma ou mais{" "}
                            {isRecordList ? "colunas" : "dimensões"} em seções
                            recolhíveis com subtotais. Vários níveis criam uma
                            hierarquia (o 1º é o grupo principal, os demais aninham
                            dentro). Os grupos abrem recolhidos por padrão. Em
                            níveis de data, o &quot;Formato do grupo&quot; funde
                            as linhas por esse período no cabeçalho (ex.:
                            Mês/ano) — as linhas expandidas mantêm o formato da
                            dimensão.
                          </>
                        )}
                      </p>
                    </div>
                  );
                })()}
              </div>
            </BuilderSection>
          ) : null}

          {/* Comparação com período anterior (variação). Modos do Card:
              fórmula compara (escalar re-consultado no range deslocado) mas
              sem bases de janela; registro não tem valor agregado p/ comparar
              (seção oculta). meta/razão têm precedência (settings.mode). */}
          {supportsComparison &&
          !(visualType === "kpi" && kpiToday) &&
          !(
            visualType === "kpi" &&
            !widget?.settings?.mode &&
            (cardCfg.mode ?? "value") === "record"
          ) ? (
            <ComparisonSection
              value={comparison}
              onChange={setComparison}
              visualType={visualType}
              bdAlignOn={supportsBdAlign && (bdAlign.enabled ?? false)}
              metricLabels={metrics.map(
                (m, i) =>
                  m.label?.trim() ||
                  (m.field === "*"
                    ? `Contagem (${i + 1})`
                    : `${AGG_LABELS[m.agg] ?? m.agg} · ${
                        available.find((f) => f.field === m.field)?.label ??
                        m.field
                      }`)
              )}
              excludeWindowBases={
                visualType === "kpi" &&
                !widget?.settings?.mode &&
                (cardCfg.mode ?? "value") === "formula"
              }
            >
              {supportsBdAlign ? (
                <BusinessDayFields
                  bdAlign={bdAlign}
                  onBdAlignChange={setBdAlign}
                  periodWindow={periodWindow}
                  onPeriodWindowChange={setPeriodWindow}
                  legacyGoalLine={
                    supportsGoalLine &&
                    !(comparison.enabled && comparison.base === "goal")
                      ? goalLine
                      : null
                  }
                  onRemoveLegacyGoalLine={() => setGoalLine({})}
                  hasMonthlyDim={dimensions.some(
                    (d) =>
                      d.transform === "month" ||
                      d.transform === "month_name" ||
                      d.transform === "month_year"
                  )}
                />
              ) : null}
            </ComparisonSection>
          ) : null}

          {/* v1.32: Base do Dashboard — o que a grade mostra e como a linha
              nova nasce. */}
          {isManualBaseWidget ? (
            <BuilderSection
              value="base_manual"
              title="Base do Dashboard"
              badge={bmSeries.length > 0 ? `${bmSeries.length} dado(s)` : "Todos os dados"}
            >
              <p className="text-muted-foreground text-xs">
                A grade dos números digitados (Registros → Base manual), editável
                no próprio painel. Escolha os dados que aparecem como coluna —
                nenhum marcado mostra todos.
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {manualSeries.map((ms) => (
                  <label key={ms.key} className="flex items-center gap-2 text-sm">
                    <Checkbox
                      checked={bmSeries.includes(ms.key)}
                      onCheckedChange={(v) =>
                        setBmSeries((prev) =>
                          v === true ? [...prev, ms.key] : prev.filter((x) => x !== ms.key)
                        )
                      }
                    />
                    {ms.label}
                  </label>
                ))}
                {manualSeries.length === 0 ? (
                  <span className="text-muted-foreground text-xs">
                    Nenhum dado cadastrado ainda — crie em Registros → Base manual.
                  </span>
                ) : null}
              </div>
              <Label>Mês da linha nova</Label>
              <MonthRangePicker
                value={bmMonth}
                onChange={(m) => setBmMonth(m.slice(-1))}
                single
                periodLabel="Mês corrente"
                ariaLabel="Mês inicial da linha nova"
              />
              <Label>Como a linha nova conta no período</Label>
              <Combobox
                options={[
                  { value: "", label: "Padrão" },
                  ...MANUAL_SPREADS.map((sp) => ({ value: sp, label: MANUAL_SPREAD_LABELS[sp] })),
                ]}
                value={bmSpread}
                onValueChange={(v) => setBmSpread(v as ManualSpread | "")}
                searchable={false}
                aria-label="Distribuição da linha nova"
              />
            </BuilderSection>
          ) : null}

          {/* Tree: de onde saem os nós e como a árvore se organiza. */}
          {isTreeWidget ? (
            <BuilderSection
              value="tree"
              title="Tree"
              badge={
                treeSource === "livre"
                  ? "Mapa livre"
                  : treeRecordId
                    ? "Registro fixo"
                    : "Segue o clique"
              }
            >
              <Label>De onde saem os nós</Label>
              <Combobox
                options={[
                  { value: "registro", label: "Histórico de um registro" },
                  { value: "livre", label: "Mapa livre (mapa mental)" },
                ]}
                value={treeSource}
                onValueChange={(v) =>
                  setTreeSource(v as "registro" | "livre")
                }
                searchable={false}
                aria-label="Fonte dos nós da Tree"
              />

              <Label>Como desenhar</Label>
              <Combobox
                options={Object.entries(TREE_VIEW_LABELS).map(([v, l]) => ({
                  value: v,
                  label: l,
                }))}
                value={treeView}
                onValueChange={(v) => setTreeView(v as TreeView)}
                searchable={false}
                aria-label="Visualização da Tree"
              />
              {treeView === "root" ? (
                <>
                  <p className="text-muted-foreground text-xs">
                    Na Root cada branch pode ser arrastada (para o vazio: muda
                    de lugar; sobre outro nó: passa a depender dele),
                    recolhida e aberta para o lado ou para baixo. Clique
                    direito no canvas cria uma branch independente; o &quot;+&quot; de
                    um card cria uma branch dele. Toda branch nasce como
                    anotação — o clique direito nela a converte em comentário
                    ou tarefa.
                  </p>
                  <Label>Branches abrem, por padrão</Label>
                  <Combobox
                    options={Object.entries(TREE_DIRECTION_LABELS).map(
                      ([v, l]) => ({ value: v, label: l })
                    )}
                    value={treeDirection}
                    onValueChange={(v) => setTreeDirection(v as TreeDirection)}
                    searchable={false}
                    aria-label="Direção padrão das branches"
                  />
                </>
              ) : null}

              {/* v1.28: no mapa livre a forma não se aplica — ele é sempre o
                  parentesco que alguém desenhou. */}
              {treeSource === "registro" ? (
                <>
                  <Label>Como a árvore se organiza</Label>
                  <Combobox
                    options={Object.entries(TREE_LAYOUT_LABELS).map(
                      ([v, l]) => ({ value: v, label: l })
                    )}
                    value={treeLayout}
                    onValueChange={(v) => setTreeLayout(v as TreeLayout)}
                    searchable={false}
                    aria-label="Forma da árvore"
                  />
                </>
              ) : null}

              {treeSource === "registro" ? (
                <>
                  <Label>Registro fixo (opcional)</Label>
                  <p className="text-muted-foreground text-xs">
                    Deixe vazio para a árvore seguir o registro em foco no
                    painel — o clique numa tabela com &quot;Clique na linha →
                    Uma funcionalidade → Tree&quot;. Escolhendo um registro
                    aqui, o widget mostra sempre ele e ignora o clique; na
                    maioria dos casos o ideal é deixar vazio.
                  </p>
                  <RecordSearchCombobox
                    name="tree_record"
                    defaultId={treeRecordId.trim() || null}
                    defaultLabel="Registro selecionado"
                    onChange={(id) => setTreeRecordId(id ?? "")}
                    placeholder="Seguir o registro clicado na tabela"
                    removeLabel="Voltar a seguir o clique"
                  />
                </>
              ) : (
                <>
                  {/* v1.32: o mapa sai de uma lista; "Novo mapa" pede a chave. */}
                  <Label>Mapa</Label>
                  <p className="text-muted-foreground text-xs">
                    Dois widgets no mesmo mapa mostram os mesmos cartões —
                    é assim que cada slide mostra um galho da mesma árvore.
                  </p>
                  <Combobox
                    options={[
                      ...(treeMaps ?? []).map((m) => ({
                        value: m.key,
                        label: `${m.key} · ${m.nodes} cartão(ões)`,
                      })),
                      ...(treeMapKey &&
                      treeMaps &&
                      !treeMaps.some((m) => m.key === treeMapKey)
                        ? [{ value: treeMapKey, label: `${treeMapKey} (novo)` }]
                        : []),
                      { value: "__novo__", label: "+ Novo mapa…" },
                    ]}
                    value={treeNewMap ? "__novo__" : treeMapKey}
                    onValueChange={(v) => {
                      if (v === "__novo__") {
                        setTreeNewMap(true);
                        setTreeMapKey("");
                      } else {
                        setTreeNewMap(false);
                        setTreeMapKey(v);
                      }
                      setTreeRootRef("");
                    }}
                    placeholder={treeMaps ? "Escolha um mapa" : "Carregando mapas…"}
                    aria-label="Mapa da Tree"
                  />
                  {treeNewMap ? (
                    <Input
                      value={treeMapKey}
                      onChange={(e) => setTreeMapKey(e.target.value)}
                      onBlur={(e) =>
                        setTreeMapKey(normalizeMapKey(e.target.value) ?? "")
                      }
                      placeholder="nome do novo mapa (ex.: planejamento-2026; vazio = gerado ao salvar)"
                      aria-label="Chave do novo mapa"
                    />
                  ) : null}
                  {/* v1.30: uma árvore, várias vistas. v1.32: seletor de nós. */}
                  <Label>Mostrar só o galho (opcional)</Label>
                  <Combobox
                    options={[
                      { value: "", label: "O mapa inteiro" },
                      ...(treeOutlineNodes ?? []).map((n) => ({
                        value: n.ref,
                        label: `${"· ".repeat(n.depth)}${n.label}`,
                        cleanLabel: n.label,
                        title: TREE_NODE_KIND_LABELS[n.kind as keyof typeof TREE_NODE_KIND_LABELS] ?? n.kind,
                      })),
                      // Valor gravado que o mapa não tem mais (ou é o id
                      // lógico de um nó com chave de preset): segue visível.
                      ...(treeRootRef &&
                      !(treeOutlineNodes ?? []).some(
                        (n) => n.ref === treeRootRef || n.id === treeRootRef
                      )
                        ? [{ value: treeRootRef, label: `${treeRootRef} (não encontrado)` }]
                        : []),
                    ]}
                    value={
                      (treeOutlineNodes ?? []).find((n) => n.id === treeRootRef)?.ref ??
                      treeRootRef
                    }
                    onValueChange={setTreeRootRef}
                    placeholder="O mapa inteiro"
                    aria-label="Galho exibido"
                  />
                  {/* v1.31: a janela dos números não depende da barra. */}
                  <Label>Meses dos indicadores</Label>
                  <MonthRangePicker
                    value={treeMonths}
                    onChange={setTreeMonths}
                    periodLabel="Meses do período do painel"
                    ariaLabel="Meses fixos dos indicadores"
                  />
                  {/* v1.32: de onde vêm os números dos cartões. */}
                  <div className="bg-muted/40 flex flex-col gap-1 rounded-md border p-2 text-xs">
                    <p className="font-medium">De onde vêm os números dos cartões</p>
                    <p className="text-muted-foreground">
                      <b>Meta</b>: as metas mensais do indicador (globais ou do
                      responsável do cartão), cadastradas em Configurações →
                      Metas — ou editadas no próprio cartão.
                    </p>
                    <p className="text-muted-foreground">
                      <b>Realizado</b>: a fórmula do indicador, calculada sobre
                      os registros — ou uma métrica própria do cartão (com
                      recorte e quebra por dimensão), no editor do cartão.
                    </p>
                    <p className="text-muted-foreground">
                      <b>Projetado</b>: combina os cartões-filho indicadores
                      (soma, multiplicação…) pela regra escolhida no cartão.
                    </p>
                    <Link
                      href="/configuracoes/metas"
                      target="_blank"
                      className="text-primary self-start underline-offset-2 hover:underline"
                    >
                      Abrir indicadores e metas
                    </Link>
                  </div>
                </>
              )}

              <Label className="border-t pt-3">O que exibir</Label>
              <p className="text-muted-foreground text-xs">
                Nada marcado = mostra tudo. Anotações aparecem sempre:
                elas são o que se desenha na própria árvore.
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {TREE_FILTERABLE_KINDS.map((k) => (
                  <label
                    key={k}
                    className="flex items-center gap-2 text-sm"
                  >
                    <Checkbox
                      checked={treeKinds.includes(k)}
                      onCheckedChange={(v) =>
                        setTreeKinds((prev) =>
                          v === true
                            ? [...prev, k]
                            : prev.filter((x) => x !== k)
                        )
                      }
                    />
                    {/* 28/11/2026: "occurrence" e "task" têm o MESMO rótulo (Tarefa)
                        — duas caixas iguais. Aqui, só no filtro, a ocorrência é
                        "Tarefa da sequência". */}
                    {k === "occurrence" ? "Tarefa da sequência" : TREE_NODE_KIND_LABELS[k]}
                  </label>
                ))}
              </div>
            </BuilderSection>
          ) : null}

          {/* Dimensões dinâmicas: cresce p/ caber o conteúdo (por eixo) */}
          {supportsAutoSize ? (
            <BuilderSection
              value="avancado"
              title="Opções avançadas"
              badge={autoWidth || autoHeight ? "Tamanho dinâmico" : null}
            >
              <Label>Tamanho dinâmico</Label>
              <p className="text-muted-foreground text-xs">
                O widget cresce para caber o conteúdo; a alça define o tamanho
                mínimo.
              </p>
              <label className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={autoWidth}
                  onCheckedChange={(v) => setAutoWidth(v === true)}
                />
                Largura dinâmica (cresce com o conteúdo)
              </label>
              <label className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={autoHeight}
                  onCheckedChange={(v) => setAutoHeight(v === true)}
                />
                Altura dinâmica (cresce com o conteúdo)
              </label>
              {/* Clique na LINHA: abre o detalhe, as tarefas ou um atributo
                  do registro, sem sair do dashboard. */}
              {isRecordList ? (
                <div className="flex flex-col gap-2 border-t pt-3">
                  <Label>Clique na linha</Label>
                  <p className="text-muted-foreground text-xs">
                    O que abrir ao clicar num registro da tabela. A edição de
                    célula continua sendo no duplo-clique.
                  </p>
                  <Combobox
                    options={[
                      { value: "none", label: "Nada (padrão)" },
                      { value: "detalhe", label: "Detalhe do registro" },
                      { value: "tarefas", label: "Tarefas do registro" },
                      { value: "atributo", label: "Uma funcionalidade (atributo)" },
                    ]}
                    value={rowActionKind}
                    onValueChange={setRowActionKind}
                    searchable={false}
                    aria-label="Ação do clique na linha"
                  />
                  {rowActionKind === "atributo" ? (
                    <Combobox
                      options={ATTRIBUTE_REGISTRY.map((a) => ({
                        value: a.key,
                        label: a.label,
                      }))}
                      value={rowActionAttr}
                      onValueChange={setRowActionAttr}
                      searchable={false}
                      aria-label="Atributo a abrir"
                    />
                  ) : null}
                </div>
              ) : null}

              {/* Botão "+" (criação manual): só lista de registros com UMA
                  Base raiz de criação manual (bases de Sync ficam de fora). */}
              {supportsAddRecord && addRecordSource ? (
                <label className="flex items-start gap-2 border-t pt-3 text-sm">
                  <Checkbox
                    checked={showAddRecord}
                    onCheckedChange={(v) => setShowAddRecord(v === true)}
                    className="mt-0.5"
                  />
                  <span>
                    Botão &quot;+&quot; para criar registro em{" "}
                    {addRecordSource.label}
                    <span className="text-muted-foreground block text-xs">
                      Abre o formulário de novo registro no canto da tabela
                      (usuários com permissão de edição de registros).
                    </span>
                  </span>
                </label>
              ) : null}
            </BuilderSection>
          ) : null}
          </Accordion>
          ) : null}

          {error ? <p className="text-destructive text-sm">{error}</p> : null}

          <Button onClick={() => save()} disabled={pending}>
            {pending
              ? "Salvando..."
              : !widget && onRequestPlacement
                ? "Criar widget"
                : "Salvar widget"}
          </Button>
          {!widget && onRequestPlacement ? (
            <p className="text-muted-foreground -mt-3 text-center text-xs">
              Depois de criar, clique no painel para posicionar (Esc posiciona
              automaticamente).
            </p>
          ) : null}
        </div>
      </ResizableSheetContent>

      {/* Criar/CONFIGURAR campo sem sair do editor: reusa o FieldForm de /campos;
          ao salvar, router.refresh() recomputa `available`/`fields`. Em modo edição
          (⋮ "Configurar campo") só fecha e atualiza; em criação, já insere o campo. */}
      {canManageFields ? (
        <Sheet
          open={fieldSheetOpen}
          onOpenChange={(o) => {
            setFieldSheetOpen(o);
            if (!o) {
              setEditingField(null);
              setFieldPreset(null);
            }
          }}
        >
          <ResizableSheetContent
            storageKey="panel-w:field-form"
            defaultWidth={448}
            className="overflow-y-auto"
          >
            <SheetHeader>
              <SheetTitle>
                {editingField ? "Configurar campo" : "Novo campo"}
              </SheetTitle>
              <SheetDescription>
                {editingField
                  ? "Edite este campo sem sair do construtor. As mudanças refletem no widget ao salvar."
                  : fieldPreset
                    ? "A fórmula da métrica veio pré-preenchida — dê um rótulo e salve para reutilizá-la em vários widgets. A métrica passa a apontar para o campo salvo."
                    : "A coluna nasce disponível nos seletores (Exibir ligado). Atualizamos a lista automaticamente ao salvar."}
              </SheetDescription>
            </SheetHeader>
            <div className="px-4 pb-4">
              <FieldForm
                key={`${editingField?.id ?? (fieldSheetOpen ? "open" : "closed")}-${fieldPreset ? "preset" : "blank"}`}
                field={editingField ?? undefined}
                numericRefs={fieldFormNumericRefs}
                allRefs={fieldFormAllRefs}
                excludeKeys={perRecordOps.excludeKeys}
                fieldChips={fieldSourceChips}
                aggRefs={calcRefs}
                sources={catalog}
                currencyOptions={currencyOptions}
                initialDataType={fieldPreset?.dataType}
                initialFormula={fieldPreset?.formula}
                onDone={(created) => {
                  const wasEditing = Boolean(editingField);
                  const replaceIdx = fieldPreset?.replaceMetricIndex;
                  setFieldSheetOpen(false);
                  setEditingField(null);
                  setFieldPreset(null);
                  // Só na CRIAÇÃO o campo recém-criado entra na config: campo
                  // comum vira dimensão; "Calculado (totais)" vira métrica —
                  // e, vindo de "Salvar como campo reutilizável", SUBSTITUI a
                  // métrica ad-hoc de origem (rótulo/fontes preservados).
                  if (!wasEditing && created?.field_key) {
                    const ref = `custom:${created.field_key}`;
                    if (created.data_type === "calculado_agg") {
                      setMetrics((prev) => {
                        if (
                          replaceIdx != null &&
                          prev[replaceIdx]?.field === CALC_METRIC_FIELD
                        ) {
                          const next = [...prev];
                          next[replaceIdx] = {
                            ...next[replaceIdx],
                            field: ref,
                            agg: "sum",
                            calc: true,
                            formula: undefined,
                            resultPercent: undefined,
                            resultCurrency: undefined,
                          };
                          return next;
                        }
                        return prev.some((m) => m.field === ref)
                          ? prev
                          : [...prev, { field: ref, agg: "sum", calc: true }];
                      });
                    } else {
                      setDimensions((prev) =>
                        prev.some((d) => d.field === ref)
                          ? prev
                          : [...prev, { field: ref, transform: "none" }]
                      );
                    }
                  }
                  router.refresh();
                }}
              />
            </div>
          </ResizableSheetContent>
        </Sheet>
      ) : null}
    </Sheet>
    </PreferredFieldChipsContext.Provider>
  );
}

// Wrapper: remonta o builder após cada CRIAÇÃO para o próximo "Novo widget"
// abrir com o formulário limpo (título, tipo e bases do widget anterior não
// vazam mais — auditoria de UX 28/11/2026, F3).
type WidgetBuilderProps = React.ComponentProps<typeof WidgetBuilderInner>;
// Ordem dos grupos do seletor Visual (B3, auditoria 28/11/2026).
const VISUAL_GROUP_ORDER = [
  "Gráficos",
  "Números e tabelas",
  "Elementos de layout",
  "Filtros",
  "Avançados",
];

// Sentinela da chave de mapa livre da Tree (ver commit).
const TREE_MAP_KEY_PENDING = "__pending_map_key__";
function newTreeMapKey(): string {
  return `mapa-${Math.random().toString(36).slice(2, 8)}`;
}

export function WidgetBuilder(props: Omit<WidgetBuilderProps, "onCreated">) {
  const [gen, setGen] = useState(0);
  return (
    <WidgetBuilderInner
      key={`${gen}:${props.widget ? "edit" : (props.activeTabId ?? "")}`}
      {...props}
      onCreated={() => setGen((g) => g + 1)}
    />
  );
}
