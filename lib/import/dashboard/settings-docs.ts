// Versão: 1.17 | Data: 11/10/2026
// v1.17 (11/10/2026): `tree.card`/`tree.fit`/`tree.numbers` e a cor em
//   `tree.typography` (enums derivados de lib/tree/display.ts e card-fit.ts).
// v1.16 (11/10/2026): linha `tree.typography` (fonte/tamanho por tipo de texto
//   dos cartões — enums derivados de lib/tree/typography.ts).
// Versão: 1.15 | Data: 10/10/2026
// v1.15 (10/10/2026): linha `style` descreve o estilo operacional.
// v1.14 (10/10/2026): quickFilters documenta a entry "Tem tarefa" (`task:`).
// v1.13 (02/10/2026): `tree` deixa de ser `null` — a justificativa ("depende
//   de série e de registro concreto") envelheceu com o mapa livre, os
//   indicadores e a Root, e foi esse `null` que deixou a IA cega para a Tree.
//   Documentado aqui o que é do WIDGET; o que é do NÓ (linhas do cartão, fonte
//   do realizado, planos, rituais) é a seção `mapas` do SPEC.
// Versão: 1.12 | Data: 02/10/2026
// v1.12 (02/10/2026): `goalTable` vira ATALHO — a Tabela de metas foi
//   absorvida pela Tabela Livre; "metas" + goalTable segue aceito e o
//   validador converte para 'tabela_editavel' com colunas de meta.
// v1.11 (02/10/2026): `slide.date` e as expressões {= … } em
//   `tabs[].headline` documentadas para a IA.
// v1.10 (02/10/2026): esqueleto de slide (slide, tabs[].headline/kicker),
//   anotações, rótulo direto, área e KPI em escala documentados para a IA.
// Versão: 1.9 | Data: 02/10/2026
// v1.9 (02/10/2026): ESTILO do dashboard (`style`), apresentação como palco
//   (`presentation.fit/transition`), fundo por aba, `hideInPresentation`,
//   `note.variant/align/valign/padding`, `title.kicker` e o markdown leve do
//   texto da nota documentados para a IA.
// Versão: 1.8 | Data: 01/10/2026
// v1.8 (01/10/2026): `goalTable` (Tabela de metas, 0149) e
//   `presentation` (modo Apresentar) documentados para a IA.
// Versão: 1.7 | Data: 07/09/2026
// v1.7 (07/09/2026): `kanban` e `agenda` deixam de ser `null` — a IA passa
//   a CONFIGURAR quadros e calendários, não só a criar o widget vazio. Os
//   blocos derivam dos mapas de rótulo de lib/kanban/types.ts e
//   lib/agenda/types.ts e dos tetos reais; os vínculos LOCAIS do quadro
//   (allocationFieldKey/taskBoardId) ficam de fora de propósito — o
//   validador os descarta (invariante 24) e o apply os preserva.
// v1.6 (06/09/2026): `formulaBar` (Tabela Livre: barra de fórmula "fx" + régua
//   A/B/C; false oculta).
// v1.5 (12/08/2026): `showAddRecord` (tabela modo lista: botão "+" de criação
//   manual; só com UMA Base raiz com manual_entry — gate re-checado em runtime).
// v1.4 (30/07/2026): FORMULA_FUNC_GROUPS/FormulaFuncGroup passam a DERIVAR do
//   catálogo único FORMULA_FUNCS (lib/records/formula-funcs.ts — exaustivo por
//   `satisfies Record<FormulaFuncName, …>`, mesma ordem histórica de chaves);
//   render do SPEC byte-idêntico, `formulaFuncsIn` inalterado.
// v1.3 (26/07/2026): cromo dos cards — `hideComparisonLabels`/
//   `hideBusinessDayBadges` (dashboard), `comparison.hideLabel` e
//   `hideBusinessDayBadge` (appearance), todos tri-state (ausente herda o
//   dashboard; true oculta; false força exibir).
// v1.2 (25/07/2026): grade fina/páginas — `pages` (mescla de widgets) entra
//   como null (referencia ids do banco; export remove, validador rejeita) e a
//   linha de `canvas` aponta as DUAS escalas (gridVersion — regra 8 do SPEC).
// v1.1 (25/07/2026): merge da 0100 — entradas p/ as chaves novas de
//   AppearanceSettings (barFillPct, chartInset, filter) e comentário de
//   dataLabels com a semântica da barra horizontal (portados do SPEC v1.4,
//   que os documentava à mão antes da derivação).
// Documentação DERIVADA dos settings para o prompt de importação por IA
// (instructions.ts). Cada dicionário é EXAUSTIVO por construção
// (`satisfies Record<keyof T, string | null>`): chave NOVA no tipo sem entrada
// aqui QUEBRA o typecheck — na mesma entrega, documente-a (valor = linha(s) do
// bloco pseudo-JSON do SPEC, sem indentação à esquerda; o render indenta) ou
// marque-a `null` (sem linha própria: interna, fora do escopo da IA, ou
// coberta na linha de OUTRA chave — diga qual no comentário). O validador
// trata settings como passthrough, então este arquivo é a única ponte entre os
// tipos reais e o que a IA sabe gerar. Guarda textual:
// lib/import/dashboard/instructions.test.ts.
import {
  DASHBOARD_FONTS,
  DASHBOARD_STYLE_KEYS,
} from "@/lib/dashboards/style";
import type {
  AppearanceSettings,
  DashboardSettings,
  WidgetSettings,
} from "@/lib/widgets/types";
import {
  CARD_MODE_LABELS,
  COMPARISON_BASE_LABELS,
  COMPARISON_WINDOW_LABELS,
  COND_OP_LABELS,
  IMAGE_FIT_LABELS,
  PERIOD_WINDOW_LABELS,
  SHAPE_KIND_LABELS,
} from "@/lib/widgets/types";
import type { FormulaFuncName } from "@/lib/records/formulas";
import {
  FORMULA_FUNC_LIST,
  type FormulaFuncGroup,
} from "@/lib/records/formula-funcs";
import { PERIOD_ALL, PERIOD_PRESETS } from "@/lib/widgets/period";
import { MANUAL_SPREAD_LABELS } from "@/lib/manual-base/types";
import {
  TREE_DIRECTION_LABELS,
  TREE_LAYOUT_LABELS,
  TREE_VIEW_LABELS,
} from "@/lib/tree/model";
import { GOAL_TABLE_MODE_LABELS } from "@/lib/widgets/goal-table";
import { TREE_TEXT_MAX_PX, TREE_TEXT_MIN_PX, TREE_TEXT_ROLES } from "@/lib/tree/typography";
import { TREE_TONES } from "@/lib/tree/display";
import {
  TREE_ABBREVIATE_MODES,
  TREE_FIT_MAX_WIDTH_MAX,
  TREE_FIT_MAX_WIDTH_MIN,
  TREE_FIT_MODES,
  TREE_FIT_PADDING_MAX,
  TREE_NUMBER_DECIMALS_MAX,
  TREE_NUMBER_STYLES,
} from "@/lib/tree/card-fit";
import {
  DEFAULT_CUSTOM_COLUMNS,
  DEFAULT_TASK_PHASES,
  KANBAN_AGG_LABELS,
  KANBAN_DATE_BUCKET_LABELS,
  KANBAN_MAX_BADGES,
  KANBAN_MAX_COLUMNS,
  KANBAN_METRIC_KIND_LABELS,
  KANBAN_MODE_LABELS,
  KANBAN_TASK_METRIC_LABELS,
} from "@/lib/kanban/types";
import { KANBAN_MAX_EXTRA_FIELDS } from "@/lib/import/dashboard/kanban-settings";
import { AGENDA_DENSITY_LABELS, AGENDA_VIEW_LABELS } from "@/lib/agenda/types";

// ---------- Helpers de render ----------

/** "a | b | c" a partir das chaves de um Record de labels. */
export function enumKeys(labels: Record<string, unknown>): string {
  return Object.keys(labels).join(" | ");
}

/** "a (Rótulo A), b (Rótulo B)" a partir de um Record chave→rótulo. */
export function enumKeysLabeled(labels: Record<string, string>): string {
  return Object.entries(labels)
    .map(([k, l]) => `${k} (${l})`)
    .join(", ");
}

/** Chaves com linha própria no SPEC (valor não-null), na ordem do dicionário. */
export function documentedKeys(doc: Record<string, string | null>): string[] {
  return Object.entries(doc)
    .filter(([, v]) => v != null)
    .map(([k]) => k);
}

/** Junta os valores não-null do dicionário, indentando cada linha. */
export function renderDocBlock(
  doc: Record<string, string | null>,
  indent = "  "
): string {
  return Object.values(doc)
    .filter((v): v is string => v != null)
    .map((v) =>
      v
        .split("\n")
        .map((line) => (line.length > 0 ? indent + line : line))
        .join("\n")
    )
    .join("\n");
}

// ---------- Funções de fórmula por grupo ----------
// Fonte da verdade dos NOMES é o union FormulaFuncName (lib/records/formulas.ts)
// e a dos METADADOS (grupo/assinatura/descrição) é o catálogo FORMULA_FUNCS
// (lib/records/formula-funcs.ts — exaustivo por `satisfies`; função nova sem
// entrada lá = erro de typecheck). Aqui só DERIVAMOS o mapa nome→grupo que o
// SPEC renderiza, na MESMA ordem de chaves do catálogo.

export type { FormulaFuncGroup } from "@/lib/records/formula-funcs";

export const FORMULA_FUNC_GROUPS: Record<FormulaFuncName, FormulaFuncGroup> =
  Object.fromEntries(
    FORMULA_FUNC_LIST.map((f) => [f.name, f.group])
  ) as Record<FormulaFuncName, FormulaFuncGroup>;

export function formulaFuncsIn(group: FormulaFuncGroup): string[] {
  return Object.entries(FORMULA_FUNC_GROUPS)
    .filter(([, g]) => g === group)
    .map(([name]) => name);
}

// ---------- appearance.table ----------
// `null` nas chaves de manipulação DIRETA (resize/pintura por célula/ordem
// manual de linhas): estado de edição in-loco que a IA não deve gerar.

export const APPEARANCE_TABLE_DOC = {
  gridLines: `"gridLines": "both",                   // linhas de grade: none | horizontal | vertical | both`,
  cellText: `"cellText": "wrap",                    // texto que excede a célula: "clip" (corta, default) | "wrap" (quebra linha)`,
  headerBg: `"headerBg": "#f1f5f9", "headerColor": "#0f172a",   // cabeçalho: fundo e texto`,
  headerColor: null, // documentado na linha de headerBg
  bodyBg: `"bodyBg": "#ffffff", "bodyColor": "#1e293b", "borderColor": "#e2e8f0",  // corpo e bordas`,
  bodyColor: null, // documentado na linha de bodyBg
  borderColor: null, // documentado na linha de bodyBg
  colColors: `"colColors": { "metric_1": { "fill": "#eff6ff", "text": "#1d4ed8" } },  // cor POR COLUNA (colKey: dim_<n>/metric_<n> na agregada; field na lista)`,
  rowColors: `"rowColors": { "<rowKey>": { "fill": "#fef2f2" } },        // cor POR LINHA`,
  cellColors: `"cellColors": { "<rowKey>:<colKey>": { "fill": "#fee2e2" } },  // cor POR CÉLULA`,
  groupColColors: `"groupColColors": { "metric_1": { "fill": "#f8fafc" } },  // cor das linhas de GRUPO (subtotais/Total geral)`,
  columnOrder: `"columnOrder": ["dim_1", "metric_2", "metric_1"],  // ordem das colunas`,
  dateFormats: `"dateFormats": { "closed_at": "dd/mm/aa" },  // formato de data POR COLUNA (override do padrão do dashboard)`,
  align: `"align": "center",                     // alinhamento global: left | center | right`,
  colAlign: `"colAlign": { "metric_1": "right" },   // override de alinhamento por coluna (há também "rowAlign"/"cellAlign", mesmas chaves de rowColors/cellColors)`,
  rowAlign: null, // citado na linha de colAlign
  cellAlign: null, // citado na linha de colAlign
  colDecimals: `"colDecimals": { "metric_1": 2 },      // casas decimais por coluna (há também "rowDecimals"/"cellDecimals")`,
  rowDecimals: null, // citado na linha de colDecimals
  cellDecimals: null, // citado na linha de colDecimals
  sort: `"sort": { "column": "metric_1", "dir": "desc" },  // ordenação (dir: "asc" | "desc")`,
  orientation: `"orientation": "columns",              // "rows" (default) | "columns" (transposta: grupos viram colunas)`,
  groupBy: `"groupBy": ["dim_1"],                  // "Agrupar por": níveis com subtotais recolhíveis (dim_<n> na agregada; field na lista)`,
  groupDateFormats: `"groupDateFormats": { "dim_1": "month_year" },  // formato/bucket do CABEÇALHO do grupo (transform "por nome" ou máscara de data)`,
  formulaBar: `"formulaBar": false,                  // Tabela Livre: oculta a barra de fórmula "fx" e a régua A/B/C (default: visíveis p/ quem pode digitar)`,
  colDim: `"colDim": "dim_2",                     // transposta: qual dimensão vira as colunas do topo`,
  colWidths: null, // resize manual (px por coluna) — manipulação direta, não gerar
  rowHeights: null, // resize manual (px por linha) — manipulação direta, não gerar
  cellBorders: null, // borda pintada por célula — manipulação direta, não gerar
  rowOrder: null, // ordem manual de linhas (drag) — manipulação direta, não gerar
} satisfies Record<keyof NonNullable<AppearanceSettings["table"]>, string | null>;

// ---------- appearance ----------

export const APPEARANCE_DOC = {
  decimals: `"decimals": 0,                           // casas decimais (tabelas, Card, rótulos, tooltip); overrides por coluna em table.colDecimals etc.`,
  seriesColors: `// gráficos (barra / barra_horizontal / linha):
"seriesColors": { "metric_1": "#2563eb" },   // cor POR MÉTRICA/série (chave = metric_<n>, na ordem das métricas)`,
  categoryColors: `"categoryColors": { "Instagram": { "fill": "#16a34a", "text": "#166534" } },
                                         // cor POR BARRA (série única): chave = NOME exibido da categoria;
                                         // "fill" = cor da barra, "text" = cor do rótulo de dados`,
  colorByCategory: `"colorByCategory": true,                 // série única: cada barra pega uma cor da paleta (categoryColors vence)`,
  palette: `"palette": "design",                     // paleta nomeada (pizza/funil e colorByCategory) — ver "Paletas" abaixo`,
  stacked: `"stacked": true,                         // 2+ métricas no widget "barra": empilha num único stack`,
  splitSeries: `"splitSeries": true,                     // barra/linha com 2 dimensões: a 2ª vira séries (ex.: Mês no eixo, um vendedor por barra); com "stacked" empilha`,
  chartBackground: `"chartBackground": "#0b1220",            // fundo do gráfico`,
  gridLines: `"gridLines": "horizontal",               // linhas de grade do gráfico: none | horizontal | vertical | both`,
  fillMode: `"fillMode": "solid",                     // "solid" | "gradient"`,
  barFillPct: `"barFillPct": 80,                        // espessura das barras: % do slot da categoria (10-100; omitir = Auto)`,
  chartInset: `"chartInset": 8,                         // margem interna do plot em px (barra/barra_horizontal/linha; omitir = Auto)`,
  seriesAxis: `"seriesAxis": { "metric_2": "right" },    // eixo por métrica (combo de 2 eixos): "left" | "right"`,
  categoryOrder: `"categoryOrder": ["Instagram", "Google"],  // ordem MANUAL das categorias (eixo X / fatias)`,
  categorySort: `"categorySort": { "dir": "desc", "by": "value" },  // ordenação dinâmica: dir "asc"|"desc"; by "label"|"value" (+ "metric": "metric_<n>" opcional)`,
  categoryLimit: `"categoryLimit": { "n": 8, "others": true },  // Top-N de categorias + "Outros"`,
  dataLabels: `"dataLabels": { "show": true, "position": "top", "format": "value",
                "color": "#0f172a", "mode": "detailed" },
                                         // position: barra "top"(=acima)|"inside"; barra_horizontal "top"(=FORA, à direita
                                         //   da barra; rótulo "inside" que não cabe na barra aparece fora sozinho e a área
                                         //   do gráfico reserva o espaço automaticamente); linha "top"|"bottom"; pizza "top"(=fora)|"inside"
                                         // format: "value" | "percent" | "both"
                                         // mode (SÓ barras empilhadas): "detailed" (um rótulo por segmento, default)
                                         //   | "total" (um único rótulo com a SOMA da barra; detalhe fica na tooltip)
                                         // AUSENTE em "barra"/"barra_horizontal" = valores VISÍVEIS (padrão);
                                         //   para ocultar emita { "show": false }`,
  legend: `"legend": { "show": true, "color": "#334155" },  // legenda das séries`,
  sliceColors: `// pizza / funil:
"sliceColors": { "0": "#2563eb", "1": "#f59e0b" },  // cor por fatia (índice como string) — sobrepõe a paleta`,
  conditional: `// formatação condicional (tabelas, listas, Card, gráficos):
"conditional": { "rules": [ { "id": "cr_1", "target": "metric_1", "op": "lt", "value": 0.2,
                              "scope": "cell",
                              "style": { "text": "#dc2626", "fill": "#fee2e2", "bold": true } } ],
                 "scales": [ { "id": "cs_1", "target": "metric_1", "min": "#fee2e2", "max": "#dcfce7" } ] }
                                         // rule.op: ${enumKeys(COND_OP_LABELS)}
                                         // rule.scope (tabelas): "cell" (default) | "row" | "col"
                                         // rule.style: { "text", "fill", "bold", "icon": "up"|"down"|"dot"|"warn" }`,
  table: `// tabela (agregada e lista de registros):
"table": {
${renderDocBlock(APPEARANCE_TABLE_DOC, "  ")}
},`,
  kpi: `"kpi": { "bg": "#ffffff", "border": "#e2e8f0", "accent": "#2563eb" },  // Card: fundo, borda e abinha superior`,
  filter: `// widgets de filtro (filtro / filtro_campo):
"filter": { "bg": "#f8fafc", "border": "#e2e8f0", "accent": "#2563eb" },  // fundo/borda do card + abinha superior`,
  title: `"title": { "color": "#0f172a", "bg": "#f8fafc", "border": "#e2e8f0", "hidden": false, "kicker": "SEÇÃO" },  // barra de título / contorno do card (todos os tipos); "hidden": true oculta a barra (borda e corpo ficam); "kicker" = rótulo pequeno em caixa-alta acima do título (só nos estilos com título-conclusão)`,
  hideBusinessDayBadge: `"hideBusinessDayBadge": true,            // selo "Nº dia útil": omitir = herda o padrão do dashboard; true oculta; false força exibir`,
  note: `"note": { "variant": "texto", "align": "left", "valign": "top", "padding": 12, "bg": "#fef9c3", "color": "#1f2937", "fontSize": 14 },  // aparência da nota. "variant": postit (padrão, papel amarelo) | texto (sem fundo nem moldura) | comentario (coluna de notas com filete à esquerda) | rodape (pequeno, filete em cima); "align": left|center|right; "valign": top|center|bottom; "frameless": true = sem cromo do card`,
  shape: `"shape": { "fill": "#eef2ff", "stroke": "#6366f1", "strokeWidth": 2, "textColor": "#312e81" },  // aparência da forma`,
  calculator: null, // cores da calculadora (visor/teclas) — estética de nicho, edite na UI
  annotations: `"annotations": [ { "x": "Outubro", "text": "Greve de transportes", "series": "metric_0" } ],  // anotações (barra/linha): texto curto com filete até o ponto; "x" = rótulo da categoria como aparece no eixo; "series" opcional (padrão: a 1ª); máx. 6`,
  legendMode: `"legendMode": "direto",                 // "direto" = nome da série no fim de cada linha, sem legenda; "legenda" = legenda clássica; ausente = padrão do estilo`,
  area: `"area": true,                           // linha com área de baixa opacidade sob o traço`,
  kpiCompact: `"kpiCompact": true,                     // número do Card/KPI em escala ("4,2 mi", "830 mil")`,
  highlight: `"highlight": { "series": "metric_0", "categories": ["Outubro"] },  // técnica do destaque (barra/linha): tudo em cinza e só a série ("series" = metric_<n>) ou as categorias ("categories" = valores da dimensão, série única) que sustentam a conclusão na cor de destaque do estilo`,
  fonts: `"fonts": { "title": 14, "value": 30, "labels": 12, "table": 14, "chart": 11 },  // px por elemento; ausente = auto (× fontScale do dashboard)`,
} satisfies Record<keyof AppearanceSettings, string | null>;

// ---------- widget.settings ----------

export const WIDGET_SETTINGS_DOC = {
  tab: `"tab": "geral",                            // id da aba`,
  quickFilters: `"quickFilters": [                          // dropdowns no card (seleção compartilhada)
  { "id": "qf1", "field": "responsible_id" },
  { "id": "qf2", "field": "operation_id" },
  { "id": "qf3", "field": "closed_at" },                          // dropdown de período
  { "id": "qf4", "field": "closed_at", "transform": "month_name" }, // multi-seleção de meses
  { "id": "qf5", "field": "task:" }                               // "Tem tarefa": estado + dias atrás/à frente
],`,
  comparison: `"comparison": {                            // variação vs outro período
  "enabled": true,
  "base": "previous_period",               // ${enumKeys(COMPARISON_BASE_LABELS)}
  "window": "last_12m",                    // só window_*: ${enumKeys(COMPARISON_WINDOW_LABELS)}
  "format": "pct",                         // pct | abs | both
  "style": "both",                         // color | arrow | both
  "showBaseValue": false, "invertColors": false,
  "ghostSeries": false, "chartLabels": false,
  "ghostPlacement": "side",                // barras com ghostSeries: side (ao lado) | behind (atrás — o realizado preenche a meta)
  "hideLabel": false,                      // Card: texto "vs. período…" — omitir = herda o padrão do dashboard; true oculta SÓ o texto (badge fica); false força exibir
  "tablePlacement": "inline",              // tabela: inline | column
  "goalMetric": "mrr",                     // só base "goal": chave de meta (Configurações → Metas); compara com a meta por mês (dim mensal) e por responsável/operação (dim correspondente); outras dims = "—"
  "goalMetricIndex": 0,                    // só "goal": índice da métrica do widget comparada com a meta (default 0)
  "goalMode": "full",                      // só "goal": full | pace (mês corrente proporcional aos dias úteis)
  "goalScope": "auto",                     // só "goal": auto (meta total) | operation | responsible (exige goalOperationId/goalResponsibleId — UUID; prefira auto)
  "goalLine": true, "goalLineLabel": "Meta", "goalLineColor": "#94a3b8"  // só "goal" em barra/linha: desenha a meta como linha tracejada (default true); prefira isto a settings.goalLine
},`,
  businessDayAlign: `"businessDayAlign": { "enabled": true, "reference": "today" },  // "today"|"period_end"`,
  periodWindow: `"periodWindow": { "options": ["3m","6m","12m"], "default": "6m", "showAlignToggle": true },  // chaves: ${enumKeys(PERIOD_WINDOW_LABELS)}`,
  goalLine: `"goalLine": { "enabled": true, "metric": "mrr", "mode": "pace", "label": "Meta" },  // LEGADO (use comparison base "goal"); mode: monthly|pace; só barra/linha`,
  mode: `"mode": "meta",                            // Card especial (kpi): "meta" (compara com a meta cadastrada) | "ratio" (razão numerador/denominador) | "data_atual" (mostra o dia de hoje)`,
  metric: `"metric": "mrr", "scope": "global", "period": "month",          // config do Card de meta`,
  scope: null, // documentado na linha de `metric` (Card de meta)
  period: null, // documentado na linha de `metric` (Card de meta)
  operationId: null, // Card de meta com escopo por operação — exige UUID; prefira quickFilters (regra 6)
  responsibleId: null, // idem, escopo por responsável
  numerator: `"numerator": { "field": "*", "agg": "count" }, "denominator": { "field": "mrr", "agg": "sum" },  // Card ratio: métricas da razão`,
  denominator: null, // documentado na linha de `numerator`
  label: `"label": "Conversão",                      // rótulo do Card de meta/razão`,
  percent: `"percent": true,                           // Card ratio: exibe a razão ×100 + "%"`,
  conversionBasis: null, // config avançada de moeda do KPI — edite na UI
  currencyDisplay: null, // idem
  currencyMultiMode: null, // idem
  grandTotalMode: null, // idem
  kind: null, // FilterSettings.kind: sempre "period" (implícito no visual_type "filtro")
  targets: null, // LEGADO do widget "filtro" (whitelist congelada de ids) — não gerar; ausente = dashboard inteiro
  field: `"field": "closed_at",                      // widget "filtro": campo de data primário do controle`,
  fieldBySource: `"fieldBySource": { "<baseKey>": "<campo de data daquela Base>" },  // widget "filtro": campo por Base (mesma semântica do periodBar)`,
  defaultPreset: `"defaultPreset": "este_mes",               // widget "filtro": preset inicial (mesmas chaves do periodBar)`,
  defaultDe: null, // range personalizado inicial (ISO) do widget "filtro" — prefira defaultPreset
  defaultAte: null, // idem
  fields: `"fields": [ { "field": "stage" }, { "field": "custom:fonte" } ],  // widget "filtro_campo": campos expostos como controles`,
  searchFields: `"searchFields": ["title"],                 // widget "filtro_campo": colunas de texto da busca livre`,
  excludedTargets: null, // widgets desmarcados na edição do "filtro" e do "filtro_campo" — estado de UI; ausente = atinge todos
  valueScope: null, // escopo do valor do filtro_campo ("all" compartilhado | "user") — o default por usuário serve
  rowMode: `"rowMode": "records",                      // tabela: lista de registros individuais`,
  rowSource: `"rowSource": "records",                    // modo lista: "records" (default) | "responsibles" | "operations"`,
  columns: `"columns": [ { "field": "title" }, { "field": "closed_at", "transform": "month_year" },
            { "field": "custom:fonte", "label": "Origem" } ],   // modo lista: colunas ordenadas`,
  limit: `"limit": 10,                               // modo lista: teto de linhas (ausente = sem limite)`,
  showFilterBar: `"showFilterBar": false,                    // tabela: oculta a barra de busca/filtro embutida`,
  showAddRecord: `"showAddRecord": true,                     // tabela modo lista: botão "+" de criação manual (só com UMA Base raiz com manual_entry)`,
  card: `"card": { "mode": "topn", "labelField": "responsible_id",       // Card: ${enumKeys(CARD_MODE_LABELS)}
          "metric": { "field": "mrr", "agg": "sum" }, "limit": 5 },`,
  note: `"note": { "text": "^^ SEÇÃO\\n# Título\\n- item com **negrito**\\n[Planilha](https://…)" },  // widget "nota": texto. Markdown leve por linha: ^^ kicker, # / ## / ### títulos, - ou 1. listas, > citação, --- filete; inline **negrito**, *itálico*, [rótulo](https://…); (( … )) = comentário do autor (só no modo edição)`,
  shape: `"shape": { "kind": "retangulo", "text": "Etapa 1" },  // widget "forma"; kind: ${enumKeys(SHAPE_KIND_LABELS)}`,
  image: `"image": { "fit": "contain", "alt": "Logo" },  // widget "imagem": o ARQUIVO é enviado pelo usuário no construtor (você NÃO cria nem informa imagem/URL; "assetId" só existe no que veio do export — preserve-o); fit: ${enumKeys(IMAGE_FIT_LABELS)}`,
  coexistSubSources: `"coexistSubSources": ["<key de Sub-base>"],  // Sub-bases a manter como série/perna PRÓPRIA (conviver com a Base-mãe); ausente/vazio = absorvidas (padrão)`,
  subSeriesMode: `"subSeriesMode": "stacked",                // 2+ sub-bases no widget: stacked (empilhado, default) | total (somado, some a coluna Base) | grouped (lado a lado)`,
  autoSize: `"autoSize": { "width": false, "height": false },`,
  formula: null, // métrica calculada da IA usa metrics[].formula_text — nunca tokens aqui
  calcField: null, // campo calculado_agg salvo — via "fields" + metrics[].field
  calculator: null, // variáveis da calculadora usam Formula tokenizada (editor); o widget funciona sem settings
  quickTable: null, // estrutura da Tabela Livre (colunas/linhas editáveis) — montada na UI, fora do escopo da IA
  presetKey: null, // identidade de preset/import — o SERVIDOR carimba; a IA nunca envia
  pages: null, // mescla de widgets (páginas) — referencia widget ids do banco; o export a remove e o validador a rejeita; a IA nunca envia
  kanban: `"kanban": {                               // SÓ com "visual_type": "kanban". "sources" do widget DEVE ser [source] (é de lá que a page resolve o período)
  "mode": "registros",                    // ${enumKeysLabeled(KANBAN_MODE_LABELS)}
  "source": "<key de Base>",              // modo registros: obrigatório (Base raiz ou Sub-base)
  // COLUNAS — escolha UMA das três formas:
  //  (a) por VALOR de um campo:
  "groupField": "pipeline",               // campo categórico; campo "selecao" usa a ordem das opções, texto livre usa os valores mais frequentes (teto ${String(KANBAN_MAX_COLUMNS)} + coluna "Outros", que não recebe cards)
  //  (b) por PERÍODO de um campo de data — troque groupField por:
  //      "dateField": "closed_at", "dateBucket": "month_year"   // ${enumKeysLabeled(KANBAN_DATE_BUCKET_LABELS)}; mover o card REESCREVE a data
  //  (c) fases livres ("Personalizar") — sem campo nenhum:
  //      "columnSource": "custom"        // a coluna do card é dado da VISÃO (não altera o registro); defina as fases em "columns"
  "columnMetric": {                       // total no cabeçalho da coluna (opcional)
    "spec": { "kind": "field", "ref": "value" },   // ${enumKeysLabeled(KANBAN_METRIC_KIND_LABELS)}
    // outras formas: { "kind": "linked", "source": "<key de Base RAIZ>" } | { "kind": "tasks", "metric": "open" } (${enumKeys(KANBAN_TASK_METRIC_LABELS)}) | { "kind": "age" }
    "agg": "sum" },                       // ${enumKeysLabeled(KANBAN_AGG_LABELS)}; ausente = padrão do indicador
  "card": {
    "titleField": "title",                // ausente = "title"
    "extraFields": ["custom:fonte"],      // até ${String(KANBAN_MAX_EXTRA_FIELDS)} refs no corpo do card
    "colorField": "pipeline",             // campo que pinta a faixa lateral
    "badges": [ { "kind": "tasks", "metric": "overdue" } ] },  // até ${String(KANBAN_MAX_BADGES)}; AUSENTE = badge padrão de tarefas abertas, [] = nenhum
  "columns": [ { "key": "${DEFAULT_CUSTOM_COLUMNS[0].key}", "label": "${DEFAULT_CUSTOM_COLUMNS[0].label}", "color": "#eef2ff", "wipLimit": 10, "hidden": false } ],
  // A ORDEM do array é a ordem das colunas. Em "custom"/tarefas, "columns" DEFINE as fases (a key é estável — renomear o label não move card);
  // nas formas (a)/(b) é só override do que já existe. Modo tarefas: "completesTask": true na coluna que conclui a tarefa.
  // Fases padrão de "custom": ${DEFAULT_CUSTOM_COLUMNS.map((c) => c.key).join(", ")} — de tarefas: ${DEFAULT_TASK_PHASES.map((c) => c.key).join(", ")}.
  "writeBack": false,                     // modo registros + coluna por VALOR: true grava a mudança de volta no Bitrix; false/ausente = edição LOCAL
  "tasks": { "lockByDefault": false, "dueSoonDays": 3 }   // só modo tarefas
}`,
  agenda: `"agenda": {                               // SÓ com "visual_type": "agenda". Como no kanban, "sources" do widget = [source]
  "source": "<key de Base>",              // ausente = calendário só de tarefas/anotações
  "dateField": "closed_at",               // OBRIGATÓRIO junto de source — é o campo que aloca o registro no dia
  "showTasks": true,                      // tarefas por vencimento (default true)
  "showNotes": true,                      // anotações do dia (default true)
  "defaultView": "month"                  // ${enumKeys(AGENDA_VIEW_LABELS)} — visão inicial (mês ou semana)
  // appearance.cell/chip/density (${enumKeys(AGENDA_DENSITY_LABELS)}) seguem o molde do kanban — ajuste pela UI.
}`,
  // Clique na LINHA de uma tabela de registros (opções avançadas). Fora do
  // escopo da IA: ela não sabe quais atributos existem na organização, e um
  // clique que abre a tela errada é pior que tabela sem clique.
  rowAction: null,
  // v1.13 (02/10/2026): Widget Tree — só o que é do WIDGET. Linhas do cartão
  // (Meta/Realizado/…), fonte do realizado, planos e rituais são do NÓ: seção
  // "mapas" do SPEC (lib/import/dashboard/tree-maps.ts).
  tree: `"tree": {                                 // SÓ com "visual_type": "tree"
  "source": "livre",                      // "livre" (mapa: indicadores, Multi-fatores, rituais, anotações) | "registro" (histórico de UM registro)
  "layout": "livre",                      // ${enumKeys(TREE_LAYOUT_LABELS)}
  "mapKey": "metas_4t26",                 // modo livre: chave do MAPA — os nós dele estão (e se editam) em "mapas"
  "rootRef": "preset:plano_1",            // mostra só o GALHO a partir deste nó ("preset:<key>"); ausente = árvore inteira
  "view": "root",                         // ${enumKeys(TREE_VIEW_LABELS)}
  "rootDirection": "h",                   // ${enumKeys(TREE_DIRECTION_LABELS)} (só na Root)
  "months": ["2026-10", "2026-11", "2026-12"],   // meses FIXOS dos nós de indicador; ausente = período do dashboard
  "canvas": { "bg": "#ffffff", "pattern": "pontos" },   // fundo da Root: pattern pontos | linhas | nenhum
  "presentation": { "kindBadge": false, "addBranch": false, "ritualSchedule": false, "doneToggle": false, "warnings": false },  // o que os cartões mostram AO APRESENTAR (true = mostra)
  "typography": { "title": { "font": "inter", "size": 16, "color": "#1f2937" }, "value": { "size": 14 } },  // fonte/tamanho/cor PADRÃO dos textos dos cartões, por tipo: ${TREE_TEXT_ROLES.join(" | ")}; font: ${Object.keys(DASHBOARD_FONTS).join(" | ")}; size em px (${TREE_TEXT_MIN_PX}–${TREE_TEXT_MAX_PX}); color #RRGGBB; ausente = o de sempre. Cada cartão sobrepõe na tela
  "card": { "tone": "azul", "borderColor": "#2563eb", "bgColor": "#eff6ff" },   // cor PADRÃO dos cartões: tone ${TREE_TONES.filter((t) => t !== "padrao").join(" | ")}; borderColor/bgColor #RRGGBB vencem o tom; ausente = cor do tipo
  "fit": { "overflow": "cartao", "padding": 4, "maxWidth": 560 },   // texto que não cabe: overflow ${TREE_FIT_MODES.join(" | ")} (cartao = cresce até caber, padrão; texto = encolhe; cortar); padding 0–${TREE_FIT_PADDING_MAX} px; maxWidth ${TREE_FIT_MAX_WIDTH_MIN}–${TREE_FIT_MAX_WIDTH_MAX} px
  "numbers": { "abbreviate": "auto", "style": "k", "decimals": 1 }   // números grandes: abbreviate ${TREE_ABBREVIATE_MODES.join(" | ")} (auto = só quando não couber, padrão); style ${TREE_NUMBER_STYLES.join(" | ")} (k = 125,4k; mil = 125,4 mil; custom = "suffixes": { "mil", "mi", "bi" } + "space"); decimals 0–${TREE_NUMBER_DECIMALS_MAX}
  // NÃO há aqui chave para as linhas do cartão (Meta/Realizado/Projetado…): elas são de CADA nó — "mapas[].nodes[].payload.rows".
}`,
  // Widget "Base do Dashboard" (0142): a grade editável dos números digitados.
  // A IA de dashboards pode CRIAR o widget e escolher as colunas — as chaves
  // dos dados ela vê no catálogo de operandos (`manual:<chave>`). O que ela
  // NÃO faz aqui é lançar número: quem escreve na Base manual é o assistente
  // dela (contrato `base-manual-edit`), com prévia e apply próprios.
  baseManual: `"baseManual": {
  "series": ["emails_replied"],           // chaves dos dados exibidos como coluna; [] ou ausente = todos
  "defaultMonth": "2026-08",              // mês semeado no formulário (ausente = mês atual)
  "defaultSpread": "ancora"               // ${enumKeys(MANUAL_SPREAD_LABELS)} — como o lançamento conta no período
}`,
  // v1.8 (01/10/2026): Tabela de metas (visual_type "metas", 0149). A IA
  // escolhe QUAIS indicadores e como exibir; as METAS e a fórmula do realizado
  // vivem no catálogo de Indicadores (Configurações → Metas) — nunca aqui.
  // v1.12: ATALHO — o validador converte "metas" + goalTable numa Tabela Livre
  // com colunas de meta (o tipo "metas" saiu do seletor do construtor).
  goalTable: `"goalTable": {                          // ATALHO: SÓ com "visual_type": "metas" — o import converte numa Tabela Livre com colunas de meta (o widget fica "tabela_editavel"); "sources"/"dimensions"/"metrics" ficam vazios
  "mode": "indicadores",                  // ${Object.keys(GOAL_TABLE_MODE_LABELS).join(" | ")}
  "rows": [ { "indicator": "mrr", "label": "MRR novo", "bold": false, "responsible": "<nome, opcional>" } ],  // modo indicadores; "indicator" = chave de meta/indicador existente (operandos meta:<chave>)
  "indicator": "mrr", "responsibles": ["<nome>", "<nome>"], "totalRowLabel": "Total",  // modo por_responsavel
  "months": ["2026-10", "2026-11"],       // AAAA-MM fixos; ausente = meses do período do dashboard
  "showRealized": true, "showAttainment": true, "totalColumn": true,
  "headerLabel": "Indicador", "editable": false, "note": "rodapé (regra de cálculo, donos)"
}`,
  hideInPresentation: `"hideInPresentation": true,              // fora dos slides do modo Apresentar (formulários de lançamento, tabelas de conferência); a computação segue igual`,
  layer: `"layer": 1,                                // camada quando widgets se sobrepõem: inteiro de -3 a 3, maior fica na frente (ausente = 0)`,
  appearance: `"appearance": {                            // aparência (tudo opcional; TUDO NO NÍVEL RAIZ — NÃO existe sub-objeto "chart")
${renderDocBlock(APPEARANCE_DOC, "  ")}
}`,
} satisfies Record<keyof WidgetSettings, string | null>;

// ---------- dashboard.settings ----------

export const DASHBOARD_SETTINGS_DOC = {
  tabs: `"tabs": [ { "id": "geral", "name": "Visão geral", "color": "#eef2ff" },
           { "id": "capa", "name": "Capa", "background": { "mode": "solid", "color": "#1c1b19" } },
           { "id": "receita", "name": "Receita", "headline": "MRR cresce 13% no trimestre", "kicker": "Receita" } ],  // "background" (opcional) = fundo PRÓPRIO da aba (ex.: capa escura); "headline" = título-conclusão da aba no esqueleto de slide; "kicker" = rótulo da seção (substitui o slide.kicker); "frame": false = aba SEM esqueleto (capa, divisória)`,
  periodBar: `"periodBar": {
  "enabled": true,
  "defaultPreset": "este_mes",       // ${[...Object.keys(PERIOD_PRESETS), PERIOD_ALL].join("|")}
  "field": "closed_at",              // campo de data primário
  "fieldBySource": { "<baseKey>": "<campo de data daquela Base>" },
  "scope": "global",                 // "global" | "tab"
  "byTab": { "<tabId>": { "enabled": true, "defaultPreset": "este_ano", "field": "closed_at",
                          "fieldBySource": { "<baseKey>": "<campo>" } } }
  // SÓ com "scope": "tab" — override por aba; chave ausente HERDA o global acima.
  // "enabled": false numa aba = barra oculta E período FIXO no padrão dela p/ todos
  // (para não filtrar, use "defaultPreset": "all").
},`,
  canvas: `"canvas": { "cols": 12, "rowHeight": 30 },   // escala CLÁSSICA (sem gridVersion); com "gridVersion": 2 = grade FINA (base 120) — ver regra 8 do SPEC`,
  dateFormat: `"dateFormat": "dd/mm/aaaa",          // dd/mm/aaaa | dd/mm/aa | mm/aa`,
  background: `"background": { "mode": "solid", "color": "#f8fafc" },  // fundo do dashboard; gradiente: { "mode": "gradient", "from": "#eef2ff", "to": "#fdf2f8", "angle": 135 }`,
  outerBackground: `"outerBackground": { "mode": "same" },  // fundo do ENTORNO (cabeçalho, abas, barra de período e a janela); "same" herda o fundo interno. Também aceita { "mode": "solid", "color": "#0b1220" } ou { "mode": "gradient", "from": "...", "to": "...", "angle": 135 }; ausente = tema do sistema`,
  fontScale: `"fontScale": 1,                      // escala global de fonte (1 = 100%)`,
  hideComparisonLabels: `"hideComparisonLabels": true,        // oculta o texto "vs. período…" de TODOS os Cards (badge de variação fica; override por card em comparison.hideLabel)`,
  hideBusinessDayBadges: `"hideBusinessDayBadges": true,       // oculta o selo "Nº dia útil" de todos os widgets (override por widget em appearance.hideBusinessDayBadge)`,
  kanban: null, // config de kanban dedicado — nunca no import (o export não a emite)
  connectors: null, // linhas entre widgets — o export não as emite; criadas na UI
  preset: null, // identidade de preset — o SERVIDOR gerencia; a IA nunca envia
  sourceScope: null, // recorte de Bases do board (⋮ → Bases) — config manual, fora do import
  // v1.8 (01/10/2026): modo Apresentar — abas fora dos slides.
  presentation: `"presentation": { "hiddenTabs": ["<tabId>"], "fit": "palco", "transition": "suave" },   // hiddenTabs = abas de trabalho que o modo Apresentar pula; fit: palco (slide 16:9 escalado à tela, sem rolagem) | altura (só as linhas se ajustam); transition: suave | nenhuma. fit/transition ausentes = padrão do estilo`,
  // v1.10 (02/10/2026): esqueleto de slide.
  slide: `"slide": { "kicker": "Comercial · 4T26", "footer": "Fonte: CRM", "showDate": true, "showNumber": true, "date": "2026-10-15" },   // ESQUELETO DE SLIDE: o mesmo topo (filete com kicker à esquerda e data à direita) e rodapé (fonte + nº do slide) em todas as abas-slide; "date" (opcional, AAAA-MM-DD) fixa a data exibida (ausente = hoje); o título-conclusão de cada aba vai em "tabs[].headline" (aceita {= … } como a Nota, ex.: "{= [Meta: MRR novo] }") e o kicker próprio da aba em "tabs[].kicker"`,
  // v1.9 (02/10/2026): estilo visual do board (lib/dashboards/style.ts).
  style: `"style": { "key": "editorial", "overrides": { "accent": "#b4532a" } },   // estilo do dashboard: ${DASHBOARD_STYLE_KEYS.join(" | ")}. classico = visual de sempre; editorial = papel off-white, títulos em serifa, divisórias finas; editorial_escuro = quase-preto quente (capas/projetor); executivo = sans, superfícies brancas; operacional = denso para o dia a dia, segue o claro/escuro e a paleta do sistema com destaque na cor da marca (sem paleta própria: overrides de cor não se aplicam). overrides (opcional): accent/page/surface/ink (#RRGGBB) e fontDisplay/fontBody (${Object.keys(DASHBOARD_FONTS).join(" | ")}). Ausente = padrão da organização`,
} satisfies Record<keyof DashboardSettings, string | null>;
