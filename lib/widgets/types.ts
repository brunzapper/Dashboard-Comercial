// Versão: 1.26 | Data: 11/10/2026
// v1.26 (11/10/2026): TreeSettings.card (cor padrão dos cartões), .fit (texto
//   que não cabe) e .numbers (abreviação de números grandes) — cada cartão
//   sobrepõe (lib/tree/display.ts, lib/tree/card-fit.ts).
// v1.25 (11/10/2026): TreeSettings.typography — fonte e tamanho por tipo de
//   texto dos cartões da Tree (lib/tree/typography.ts).
// Versão: 1.24 | Data: 10/10/2026
// v1.24 (10/10/2026): DashboardSettings.style.key aceita "operacional".
// v1.23 (02/10/2026): a Tabela Livre absorve a Tabela de metas — colunas
//   rowLabel/goal/goalTotal, linhas ligadas a indicador (QuickTableRowBind),
//   `quickTable.goals` e `quickTable.display`. O tipo "metas" vira legado,
//   convertido na leitura (lib/widgets/quick-table/goal-convert.ts).
// Versão: 1.22 | Data: 02/10/2026
// v1.22 (02/10/2026): o que só o preset Metas 4T26 sabia configurar virou peça
//   reutilizável — DashboardSettings.slide.date (data fixa do topo do slide);
//   (demais chaves desta versão comentadas no próprio tipo, com "v1.22").
// v1.21 (02/10/2026): ESQUELETO DE SLIDE (DashboardSettings.slide,
//   tabs[].headline/kicker);
//   AppearanceSettings.annotations/legendMode/area/kpiCompact (anotação, rótulo
//   direto, área e KPI em escala).
// Versão: 1.20 | Data: 02/10/2026
// v1.20 (02/10/2026): ESTILO DO DASHBOARD (lib/dashboards/style.ts) —
//   DashboardSettings.style (tokens semânticos por board, com padrão da org);
//   presentation.fit/transition (palco 16:9 e entrada suave); tabs[].background
//   e tabs[].headline (fundo e título-conclusão por slide);
//   WidgetSettings.hideInPresentation; AppearanceSettings.note ganha
//   variant/align/valign/padding e AppearanceSettings.title ganha kicker.
//   Ausentes = render byte-idêntico ao anterior.
// Versão: 1.19 | Data: 01/10/2026
// v1.19 (01/10/2026): TreeSettings.months — meses FIXOS dos nós de indicador.
// v1.18 (01/10/2026): (a) visual_type 'metas' — a TABELA DE METAS (0149):
//   indicador × mês com meta, realizado e atingimento, lidos pelo catálogo de
//   Indicadores (lib/indicators) — `GoalTableSettings`; (b) TreeSettings.rootRef
//   — o widget mostra só o GALHO a partir de um nó do mapa ("uma árvore, várias
//   vistas"); (c) DashboardSettings.presentation — abas fora do modo Apresentar.
// Versão: 1.17 | Data: 30/09/2026
// v1.17 (30/09/2026): TreeSettings.view ("lista" | "root") e rootDirection —
//   a visualização Root da Tree (canvas de galhos arrastáveis). Ausentes = a
//   lista de sempre, byte-idêntica.
// v1.16 (10/09/2026): só vocabulário — o substantivo da ocorrência
//   da série saiu do código e virou dado (SeriesConfig.noun, e
//   tasks.occurrence_noun por tarefa).
// v1.15 (06/09/2026): AppearanceSettings.table.formulaBar — barra "fx" + régua
//   A/B/C da Tabela Livre (endereços das células no cálculo entre elas).
// v1.14 (12/08/2026): RecordListSettings.showAddRecord — botão "+" de criação
//   manual na tabela modo lista (gate manualEntryRootSource, lib/sources.ts).
// v1.13 (25/07/2026): visual_type 'linha_divisoria' (a Forma "linha" vira
//   widget próprio; ShapeKind "linha" segue existindo p/ linhas legadas e
//   como formato interno do novo tipo — ver isLineShapeWidget em lines.ts);
//   rótulo de 'barra' vira "Barra vertical"; AppearanceSettings.barFillPct
//   (espessura das barras, % do slot de categoria), .chartInset (margem
//   interna do plot em px) e .filter (aparência dos widgets de filtro,
//   espelhando o grupo kpi).
// v1.12 (24/07/2026): WidgetSettings.subSeriesMode (exibição das pernas de
// sub-base: stacked default | total | grouped) e WidgetData.subSeries
// (marcador p/ o chart pivotar as pernas em séries). Ver §4.8 da arquitetura.
// v1.11 (23/07/2026): FieldFilterSettings.valueScope — escopo do VALOR do
// "Filtro por campo": "all" = compartilhado entre usuários (célula __ff__ de
// dashboard_table_cells); ausente/"user" = por usuário (lastFieldFilters).
// v1.10 (21/07/2026): WidgetData.businessDayRef — N de corte do
// businessDayAlign (compartilhado entre os meses; badge "Nº dia útil").
// v1.9 (18/07/2026): groupDateFormats estendido à tabela AGREGADA (keys
//   dim_<n>; só dims de data sem transform "por nome") e
//   RecordListColumn.unifiedSources — hierarquia de fontes com fallback das
//   colunas unificadas no modo lista (valor próprio ou do registro casado).
// v1.8 (18/07/2026): formato de data do GRUPO — GroupDateFormat e
//   AppearanceSettings.table.groupDateFormats (por nível do "Agrupar por" nas
//   listas de registros/entidades; funde e rotula o grupo sem alterar o
//   formato da dimensão). Ver bucketGroupDate em lib/widgets/date-buckets.ts.
// v1.7 (18/07/2026): fontes por MÉTRICA — Metric.sources (universo de cálculo
//   próprio da métrica; linhas/registros seguem widgets.sources) e
//   WidgetRow.__calcOpsBy (basis por métrica calculada com fontes próprias).
//   Ver lib/widgets/metric-sources.ts.
// v1.6 (16/07/2026): kanban — DashboardSettings.kanban (kanban dedicado, kind
//   'kanban' na 0062) e WidgetSettings.kanban (widget kanban). Config em
//   lib/kanban/types.ts (compartilhada página ↔ widget).
// v1.5 (15/07/2026): widget "Tabela Livre" (visual_type 'tabela_editavel',
//   reaproveitado da Fase 2) — QuickTableSettings: colunas tipadas (livre/
//   dimensão/métrica), linhas livres e bloqueio de edição por papel. A
//   estrutura vive em widgets.settings.quickTable; os VALORES das células em
//   dashboard_table_cells (ver lib/widgets/quick-table/model.ts).
// v1.4 (15/07/2026): novos widgets 'calculadora', 'nota' e 'forma' —
//   CalculatorSettings/NoteSettings/ShapeSettings, WidgetLinkTarget (atalho
//   para widget em qualquer aba/dashboard), Connector (linhas entre widgets,
//   em DashboardSettings.connectors) e grupos calculator/note/shape em
//   AppearanceSettings.
// v1.3 (15/07/2026): WidgetFilter ganha `sources` (fontes-alvo do filtro,
//   pass-through — persistido) e `record_types` (formato de fio; ver
//   lib/widgets/filter-sources.ts).
// v1.2 (15/07/2026): exibição percentual — Metric.percent (sufixo "%") e
//   Metric.resultPercent (calc ad-hoc ×100), KpiSettings.percent (razão) e o
//   carimbo percent em WidgetData.metrics (engine).
// v1.1 (09/07/2026): Fase 8 — WidgetConfig/Widget ganham `sources` (fontes
//   usadas; vazio = todas) e `splitBySource` (quebrar por fonte).
// Tipos do construtor de dashboards (Fase 6A).
import type {
  TreeDirection,
  TreeFilterableKind,
  TreeView,
} from "@/lib/tree/model";
import type { ManualSpread } from "@/lib/manual-base/types";
import type { TreeTypography } from "@/lib/tree/typography";
import type { TreeCardFit, TreeNumberFormat } from "@/lib/tree/card-fit";
import type { TreeCardColors } from "@/lib/tree/display";
import type { SourceKey } from "@/lib/sources";
import type { RoleKey } from "@/lib/auth/roles";
import type { Formula } from "@/lib/records/formulas";
import type { KanbanSettings } from "@/lib/kanban/types";
import type { AgendaSettings } from "@/lib/agenda/types";
import type { DateFormat } from "./format";
import type {
  ConversionBasis,
  CurrencyDisplay,
  CurrencyMultiMode,
  GrandTotalMode,
  MoneyBreakdown,
} from "./currency";

export type VisualType =
  | "tabela"
  | "tabela_editavel"
  | "barra"
  | "barra_horizontal"
  | "linha"
  | "pizza"
  | "kpi"
  | "funil"
  | "filtro"
  | "filtro_campo"
  | "calculado"
  | "calculadora"
  | "nota"
  | "forma"
  | "linha_divisoria"
  | "kanban"
  | "agenda"
  | "imagem"
  | "tree"
  | "base_manual"
  // v1.18 (01/10/2026): Tabela de metas (0149).
  | "metas";

/**
 * v1.23 (02/10/2026): tipos que existem (CHECK do banco, widgets antigos,
 * snapshots congelados) mas NÃO são oferecidos ao criar widget. A Tabela de
 * metas foi absorvida pela Tabela Livre (colunas de meta) — os widgets
 * existentes são convertidos na leitura.
 */
export const HIDDEN_VISUAL_TYPES: ReadonlySet<VisualType> = new Set<VisualType>(["metas"]);

export const VISUAL_TYPE_LABELS: Record<VisualType, string> = {
  kpi: "Card",
  calculado: "Métrica calculada",
  calculadora: "Calculadora",
  nota: "Nota (post-it)",
  forma: "Forma",
  // Linha livre (divisor) — era a Forma "linha" até a 0100; settings.shape
  // continua sendo o formato interno (kind "linha" + line).
  linha_divisoria: "Linha divisória",
  imagem: "Imagem",
  tabela: "Tabela",
  // O valor 'tabela_editavel' no banco é herdado da Fase 2 (o CHECK já o
  // aceita); o produto atual chama o widget de "Tabela Livre".
  tabela_editavel: "Tabela Livre",
  barra: "Barra vertical",
  barra_horizontal: "Barra horizontal",
  linha: "Linha",
  pizza: "Pizza",
  funil: "Funil",
  filtro: "Filtro de período",
  filtro_campo: "Filtro por campo",
  kanban: "Kanban",
  agenda: "Agenda",
  tree: "Tree",
  base_manual: "Base do Dashboard",
  metas: "Tabela de metas",
};

// B3 (auditoria 28/11/2026): grupos do seletor "Visual" do construtor. Record
// EXAUSTIVO: tipo novo sem grupo quebra o typecheck (nunca cai "sem grupo").
export const VISUAL_TYPE_GROUPS: Record<VisualType, string> = {
  barra: "Gráficos",
  barra_horizontal: "Gráficos",
  linha: "Gráficos",
  pizza: "Gráficos",
  funil: "Gráficos",
  kpi: "Números e tabelas",
  calculado: "Números e tabelas",
  tabela: "Números e tabelas",
  tabela_editavel: "Números e tabelas",
  metas: "Números e tabelas",
  nota: "Elementos de layout",
  forma: "Elementos de layout",
  linha_divisoria: "Elementos de layout",
  imagem: "Elementos de layout",
  calculadora: "Elementos de layout",
  filtro: "Filtros",
  filtro_campo: "Filtros",
  kanban: "Avançados",
  agenda: "Avançados",
  tree: "Avançados",
  base_manual: "Avançados",
};

export type Aggregation = "sum" | "count" | "avg" | "min" | "max";
export const AGG_LABELS: Record<Aggregation, string> = {
  sum: "Soma",
  count: "Contagem",
  avg: "Média",
  min: "Mínimo",
  max: "Máximo",
};

export type Transform =
  | "none"
  | "weekday" // Segunda-feira…
  | "quarter" // T1/26
  | "year" // 2026
  // Transforms "por nome" (rótulo textual, agrupam por mês/semana no período):
  | "month_name" // Janeiro
  | "month_year" // Janeiro/26
  | "week_year" // 5ª semana
  | "week_month" // 1ª semana de Janeiro
  // Legados (aceitos pelo RPC / widgets antigos; fora da lista da UI):
  | "day"
  | "week"
  | "month";
export const TRANSFORM_LABELS: Record<Transform, string> = {
  none: "—",
  weekday: "Dia da semana",
  quarter: "Trimestre",
  year: "Ano",
  month_name: "Nome do mês",
  month_year: "Mês/ano",
  week_year: "Semana do ano",
  week_month: "Semana do mês",
  day: "Dia",
  week: "Semana",
  month: "Mês",
};

// Formato de data do GRUPO (cabeçalho do "Agrupar por" nas listas): um transform
// "por nome" (o subconjunto de Transform em LABEL_TRANSFORMS, date-buckets.ts)
// ou uma máscara de data. Determina a FUSÃO e o rótulo do grupo, sem alterar o
// formato da dimensão nas linhas expandidas.
export type GroupDateFormat =
  | Exclude<Transform, "none" | "day" | "week" | "month">
  | DateFormat;

// Agregação por período no widget de "registros individuais": como uma coluna de
// data expõe as métricas do widget. "individual" mantém 1 linha por registro; as
// demais colapsam em 1 linha por período (Janeiro, Fevereiro…). Mediana/moda são
// calculadas no cliente (o SQL não faz), o que é ok pois o widget tem os registros.
export type DateAgg =
  | "individual"
  | "sum"
  | "count"
  | "avg"
  | "median"
  | "mode";
export const DATE_AGG_LABELS: Record<DateAgg, string> = {
  individual: "Individual (por registro)",
  sum: "Soma",
  count: "Contagem",
  avg: "Média",
  median: "Mediana",
  mode: "Moda",
};

export type FilterOp =
  | "eq"
  | "neq"
  | "gt"
  | "gte"
  | "lt"
  | "lte"
  | "in"
  | "ilike"
  | "is_null"
  | "not_null"
  // Operadores NORMALIZADOS (migração 0050) — internos das condições de
  // SOMASE/CONT.SE/MÉDIASE (lib/widgets/calc-metrics.condFilters); fora da UI
  // de filtros. eq_ci/neq_ci: texto com trim+minúsculas+booleanos canonizados
  // e null ≡ ''. *_num: comparação numérica com cast seguro.
  | "eq_ci"
  | "neq_ci"
  // Pertencimento com a normalização do eq_ci (0105) — interno da FUSÃO de
  // perfis de operação (lib/config/operation-scope.ts); fora da UI de filtros
  // e do SPEC da IA. Modo lista não o traduz (mesma degradação do eq_ci).
  | "in_ci"
  | "eq_num"
  | "neq_num"
  | "gt_num"
  | "gte_num"
  | "lt_num"
  | "lte_num"
  // GRUPO OU (0158) — só com `field: "@or"`; `value` = alternativas
  // (WidgetFilter[]). Interno do predicado de SUB-BASE (lib/widgets/or-filter.ts);
  // fora da UI de filtros do widget.
  | "or";

export interface Dimension {
  field: string;
  // Nome exibido (estético) desta dimensão no dashboard. Não altera o campo real
  // no banco; ausente = rótulo padrão do campo. Ver lib/widgets/engine.ts.
  label?: string;
  transform?: Transform;
  // Só para transform 'week_month': "restricted" (recorta na virada do mês) ou
  // "full" (semana cheia seg→dom, pega dias do mês vizinho). Default restricted.
  weekMode?: "full" | "restricted";
  // Semana fechada (03/08/2026), só transforms de semana: o período da RODADA
  // expande p/ semanas COMPLETAS nas bordas (regra da expansão desde
  // 12/08/2026: toda semana tocada entra inteira —
  // lib/widgets/closed-week.ts). "seg_dom" usa o bucket de segunda do servidor;
  // "sab_sex" desce ao RPC como 'day' e o engine funde client-side
  // (bucket-merge). Com week_month, weekMode é tratado como "full". Engine-only
  // — RPCs intocados.
  closedWeek?: "seg_dom" | "sab_sex";
  // "Agrupar período" (só dimensão de data com transform): como a data expõe as
  // métricas do widget agregado. Ausente = comportamento atual (agrega via RPC pela
  // agregação da métrica). Definido → engine agrega por registro (ver DateAgg):
  // 'individual' = 1 ponto/linha por registro; demais colapsam por período.
  dateAgg?: DateAgg;
  // Expressão CONDICIONAL da dimensão (07/08/2026): fórmula SE/E/OU que
  // reclassifica os valores em rótulos — ex.:
  // Se([Fruta]="Mamão";"Doce";Se([Fruta]="Pera";"Dura";"Outros")).
  // 100% engine (RPCs intocados): refs SÓ do próprio campo ⇒ o RPC agrupa
  // pelo cru e o bucket-merge funde valor→rótulo (mecanismo simples); refs de
  // MAIS campos ⇒ o engine expande as refs em dims extras no RPC e contrai
  // client-side (mecanismo robusto — lib/widgets/case-dim.ts). SE sem
  // "senão" preserva o valor cru. Mutuamente exclusivo com transform/
  // dateAgg/closedWeek; proibido em campo de data/FK (UI não oferece; import
  // remove com aviso). Fora do escopo: modo lista, dateAgg, kanban.
  caseFormula?: Formula;
}
export interface Metric {
  field: string;
  agg: Aggregation;
  // Métrica calculada de AGREGADOS (14/07/2026): fórmula sobre agg:sum|avg|count
  // avaliada por grupo/subtotal (ver lib/widgets/calc-metrics.ts). `calc` marca a
  // métrica (robusto a campo deletado); `field` é 'custom:<key>' (campo
  // 'calculado_agg' reutilizável) ou 'calc:formula' (ad-hoc, com `formula` e
  // `resultCurrency` aqui). `agg` é ignorado nesse caso (persistido 'sum' por
  // compat). A métrica NUNCA vai ao RPC — só seus operandos.
  calc?: boolean;
  formula?: Formula;
  resultCurrency?: string | null; // ad-hoc: moeda fixa (conversão real); null = número
  // Ad-hoc calc (15/07/2026): "Formato do resultado" = Percentual — o resultado
  // exibe ×100 + "%" (0.35 → "35%"). Mutuamente exclusivo com resultCurrency.
  resultPercent?: boolean;
  // Toggle "%" (15/07/2026): SÓ anexa "%" ao número exibido (35 → "35%"), sem
  // multiplicar — p/ números que já vêm em magnitude percentual. Ignorado em
  // métrica monetária e quando o campo já é percentual (×100 vence).
  percent?: boolean;
  // Nome exibido (estético) desta métrica; ausente = "<Agg> · <campo>".
  label?: string;
  // Fontes desta MÉTRICA (18/07/2026; PERSISTIDO em widgets.metrics): a métrica
  // é calculada sobre essas fontes — pode ampliar OU restringir o universo em
  // relação às fontes do widget (ex.: linhas só de Deals + conversão contando
  // Leads e Deals). Ausente/vazio = fontes do widget (comportamento clássico).
  // NUNCA vai ao RPC como chave: vira filtro `record_type in (...)` de uma
  // chamada separada, mesclada por tupla de dims (lib/widgets/metric-sources.ts
  // + engine.ts). O universo de LINHAS/registros segue widgets.sources.
  sources?: SourceKey[];
  // Moeda (12/07/2026): só relevante p/ métrica monetária (value/mrr/campo moeda).
  // A taxa a usar (ano/trimestre do registro ou do período do dashboard):
  conversionBasis?: ConversionBasis;
  // Exibição quando o recorte tem UMA moeda estrangeira:
  currencyDisplay?: CurrencyDisplay;
  // Exibição quando o recorte (grupo/KPI/total) tem VÁRIAS moedas:
  currencyMultiMode?: CurrencyMultiMode;
  // Como o "Total geral" aparece (convertido em R$ ou total em US$ separado):
  grandTotalMode?: GrandTotalMode;
}
export interface WidgetFilter {
  field: string;
  op: FilterOp;
  value?: unknown;
  // Fontes-alvo do filtro (PERSISTIDO em widgets.filters): o filtro só restringe
  // as linhas dessas fontes; as demais fontes do widget passam sem restrição
  // (pass-through). Ausente/vazio = todas as fontes (comportamento clássico).
  sources?: SourceKey[];
  // Formato de FIO (record_type[]) p/ o RPC e o modo lista: produzido por
  // applyFilterSourceTargets na hora da consulta; nunca persistido/editado.
  record_types?: string[];
}

// Extras de KPI (Fase 6B): comparação com meta e razões (TM, valor/conta).
export interface KpiSettings {
  // 'data_atual' = card sintético que mostra o dia de hoje (Brasília), sem RPC.
  mode?: "meta" | "ratio" | "data_atual";
  // Modo meta: chave do registry de métricas de meta (lib/metas/metrics.ts —
  // builtins 'mrr'/'clientes' + custom do sync_config 'goal_metrics', ex.
  // 'sql'). O realizado vem da métrica configurada no PRÓPRIO widget
  // (config.metrics[0]); sem ela, legado por chave ('clientes' = contagem,
  // demais = soma do campo homônimo).
  metric?: string;
  scope?: "global" | "operation" | "responsible";
  operationId?: string | null;
  responsibleId?: string | null;
  period?: "month" | "year";
  numerator?: Metric; // modo razão
  denominator?: Metric;
  label?: string;
  // Razão (15/07/2026): exibe o valor ×100 + "%" (razão de contagens ≈ 0.35 →
  // "35%"). Ignorado quando o numerador é monetário. Sem UI própria — via
  // settings JSON/preset.
  percent?: boolean;
  // Moeda do KPI monetário (mesma semântica dos campos de Metric acima).
  conversionBasis?: ConversionBasis;
  currencyDisplay?: CurrencyDisplay;
  currencyMultiMode?: CurrencyMultiMode;
  grandTotalMode?: GrandTotalMode;
}

// Config do widget de filtro de período (visual_type 'filtro'), guardada em
// widgets.settings. `defaultPreset` guarda uma chave de PERIOD_PRESETS (ou "").
export interface FilterSettings {
  kind?: "period";
  // LEGADO: whitelist congelada de ids (widgets criados depois ficavam de
  // fora). Honrada só quando `excludedTargets` está AUSENTE — snapshots
  // congelados e widgets nunca re-salvos dependem desse ramo; não remover.
  targets?: string[];
  // Ids de widgets desmarcados na edição; presente (mesmo []) = alvo dinâmico
  // "todos os widgets de dados, inclusive futuros, menos estes" (mesma
  // semântica do filtro_campo). Vence `targets`.
  excludedTargets?: string[];
  field?: string; // campo de data PRIMÁRIO (visível/selecionável; default closed_at)
  // Override do campo de data por fonte (secundária/terciária/…): a mesma
  // seleção de calendário filtra cada fonte pela sua coluna de data. Ausente
  // para uma fonte = cai no campo primário (ver DEFAULT_PERIOD_FIELD_BY_SOURCE).
  fieldBySource?: Partial<Record<SourceKey, string>>;
  defaultPreset?: string; // preset inicial (chave de PERIOD_PRESETS) ou ""
  defaultDe?: string; // range personalizado inicial (ISO YYYY-MM-DD)
  defaultAte?: string;
}

// Config do widget de "Filtro por campo" (visual_type 'filtro_campo'): filtra
// widgets-alvo por campo/valor e/ou busca textual. Diferente do filtro de
// período, o alvo padrão são TODOS os widgets de dados cujas fontes se
// sobrepõem às deste filtro; `excludedTargets` guarda os desmarcados na edição.
export interface FieldFilterEntry {
  field: string; // campo exposto para filtrar ('stage' | 'custom:xxx' | ...)
  op?: FilterOp; // operador (default 'eq'); 'ilike' faz busca parcial
  label?: string; // rótulo opcional (fallback = rótulo do campo)
  // Blacklist de opções OCULTAS no dropdown da visualização (só exibição —
  // nunca muda a consulta; valor selecionado que ficou oculto segue aplicando
  // até o usuário trocar). Ausente/vazio = todas visíveis; opção nova entra
  // visível por padrão. Ver lib/widgets/hidden-options.ts.
  hiddenOptions?: string[];
}
export interface FieldFilterSettings {
  fields?: FieldFilterEntry[]; // campos que o widget expõe como controles
  searchFields?: string[]; // colunas de texto da busca livre (default ['title'])
  excludedTargets?: string[]; // ids de widgets desmarcados (padrão = todos p/ fonte)
  // Escopo do VALOR aplicado: "all" = seleção compartilhada entre todos os
  // usuários do dashboard (célula __ff__/sel de dashboard_table_cells, como os
  // filtros rápidos __qf__); ausente/"user" = por usuário
  // (user_preferences.lastFieldFilters). NÃO renomear para `scope`: colidiria
  // com KpiSettings.scope na interseção WidgetSettings.
  valueScope?: "all" | "user";
}

// Opções de dropdown dos controles do "Filtro por campo", por campo. O servidor
// resolve responsáveis/operações ativos (value = id) e as etapas da(s) fonte(s)
// (value = texto) e entrega ao controle, que troca o <Input> livre por um select.
export type FieldFilterOptions = Record<
  string,
  { value: string; label: string }[]
>;

// Filtro rápido de um widget (14/07/2026): dropdown exibido no próprio card
// (tabelas, gráficos, KPI e métrica calculada), configurado na seção "Filtros"
// do construtor. Os VALORES selecionados não ficam aqui — persistem em
// dashboard_table_cells (row_key '__qf__'), compartilhados entre usuários e
// reloads (ver lib/widgets/quick-filters.ts).
export interface QuickFilterEntry {
  id: string; // estável (qf_<rand>); chave do valor persistido
  field: string; // 'responsible_id' | 'operation_id' | campo de data
  // Só p/ datas: formato do dropdown. Ausente/'none' = padrão → dropdown de
  // período (presets/personalizado); demais = multi-seleção de buckets
  // (Janeiro…, T1/26…), com as mesmas chaves dos transforms de dimensão.
  transform?: Transform;
  weekMode?: "full" | "restricted"; // só p/ transform 'week_month'
  label?: string; // rótulo exibido no chip; ausente = rótulo do campo
  // Blacklist de opções OCULTAS no dropdown (só responsible_id/operation_id —
  // cleanQuickFilters descarta p/ outros campos). Só exibição, nunca consulta;
  // opção nova entra visível por padrão. Ver lib/widgets/hidden-options.ts.
  hiddenOptions?: string[];
}

// Config do widget de Tabela no modo "registros individuais" (Fase 1): a tabela
// lista 1 linha por registro (sem agregação) e colunas marcadas como editáveis
// gravam de volta no registro (via updateRecordField, respeitando permissões).
export interface RecordListColumn {
  field: string; // 'title' | 'stage' | 'custom:<key>' | ...
  // Nome exibido (estético) do cabeçalho desta coluna; ausente = rótulo do campo.
  label?: string;
  // Edição inline no dashboard (dono/admin decide por coluna). Ausente = padrão
  // legado (custom não calculado editável). Vale p/ custom E colunas do núcleo.
  editable?: boolean;
  // Ao editar esta coluna, também enfileira write-back p/ o Bitrix (campos com
  // origem Bitrix: custom com source_field_id ou coluna do núcleo mapeada).
  writeBack?: boolean;
  // Só p/ colunas de data: formato de exibição (nome do mês, ano, dia da semana…).
  transform?: Transform;
  weekMode?: "full" | "restricted"; // só p/ transform 'week_month'
  // Só p/ colunas de data: agrega o widget por período (ver DateAgg). Default
  // 'individual' (1 linha por registro). As demais colapsam por período.
  agg?: DateAgg;
  // Só p/ colunas 'unified:': hierarquia de fontes com fallback. Por registro,
  // o valor vem da 1ª fonte da lista com dado não-vazio — o próprio registro
  // quando ele é da fonte, senão o registro CASADO dela (__match). Ausente/
  // vazio = membro da fonte de cada registro (comportamento original).
  unifiedSources?: SourceKey[];
}
// Fonte das linhas do modo lista: registros (default), responsáveis ou operações.
// Campos personalizados não calculados editáveis gravam de volta na entidade
// listada (registro → records.custom_fields; responsável/operação →
// entity_custom_values).
export type RowSource = "records" | "responsibles" | "operations";
/**
 * O que o clique numa LINHA abre. Ausente/"none" = nada acontece — toda tabela
 * existente segue byte-idêntica. `atributo` abre a superfície de uma
 * funcionalidade pendurada no registro (lib/attributes/registry.ts).
 */
/**
 * Configuração do widget "Base do Dashboard" (0142): a grade editável dos
 * números DIGITADOS, dentro do próprio painel. Ele não consulta registro
 * nenhum — edita `manual_series`/`manual_entries` pelos mesmos choke points da
 * página Registros → Base manual, e é o refresh pós-save que faz os demais
 * widgets recalcularem.
 */
export interface BaseManualSettings {
  /** Chaves dos dados exibidos como COLUNA. Vazio/ausente = todos. */
  series?: string[];
  /** Mês semeado no formulário de "Nova linha" (vazio = o mês corrente). */
  defaultMonth?: string;
  /** Como os lançamentos criados por este widget contam no período. */
  defaultSpread?: ManualSpread;
}

/**
 * v1.18 (01/10/2026): Tabela de metas (visual_type 'metas', 0149). Linhas =
 * indicadores (ou um indicador repartido por responsável); colunas = meses do
 * período do dashboard (ou `months` fixos). A META sai de `goals` (resolveGoal,
 * explicit-first + roll-up) e o REALIZADO da fórmula do indicador
 * (runCalculatedWidget) — tudo em lib/indicators/values.ts.
 */
export interface GoalTableRow {
  /** Chave do indicador (= goals.metric). */
  indicator: string;
  /** Responsável por NOME (resolvido no servidor; id nunca no settings). */
  responsible?: string;
  /** Rótulo exibido (ausente = o do indicador). */
  label?: string;
  /** Linha em destaque (ex.: o N0 do painel). */
  bold?: boolean;
}

export interface GoalTableSettings {
  /** "indicadores": uma linha por indicador; "por_responsavel": um indicador repartido. */
  mode?: "indicadores" | "por_responsavel";
  rows?: GoalTableRow[];
  /** Modo por_responsavel: o indicador repartido. */
  indicator?: string;
  /** Modo por_responsavel: os responsáveis (nomes), na ordem de exibição. */
  responsibles?: string[];
  /** Meses fixos ("YYYY-MM"). Ausente = os meses do período do dashboard. */
  months?: string[];
  /** Mostrar o realizado abaixo da meta (padrão true). */
  showRealized?: boolean;
  /** Mostrar a pílula de atingimento (padrão true). */
  showAttainment?: boolean;
  /** Coluna de total pela regra do indicador (padrão true). */
  totalColumn?: boolean;
  /** Modo por_responsavel: linha de soma das metas ("Compromissos individuais"). */
  totalRowLabel?: string;
  /** Rótulo da primeira coluna (padrão "Indicador"/"Responsável"). */
  headerLabel?: string;
  /** Admin edita a META direto na célula (padrão false). */
  editable?: boolean;
  /** Rodapé (regra de cálculo, donos). */
  note?: string;
  // v1.20 (02/10/2026): EXIBIÇÃO (ausentes = padrão do estilo do dashboard;
  // no Clássico, o comportamento de sempre).
  /** "preencher" reparte a altura do card entre as linhas (Clássico);
   * "confortavel"/"compacta" usam altura de linha fixa. */
  density?: "preencher" | "confortavel" | "compacta";
  /** Atingimento como pílula colorida (Clássico), texto discreto ou barrinha
   * de progresso de 2px sob a meta. */
  attainmentStyle?: "pilula" | "texto" | "barra";
  /** Mês decorrido sem realizado (zero): "zero" mostra "R$ 0 · 0%" (Clássico);
   * "traco" mostra "—" neutro — falta de dado não é desvio de meta. */
  emptyRealized?: "zero" | "traco";
  /** Unidade em cada célula (Clássico) ou só no rótulo da linha. */
  unitPlacement?: "celula" | "rotulo";
  /** Prefixo de nível no rótulo ("N0 ", "N1 "…) vira etiqueta discreta. */
  levelTags?: boolean;
}

/** Configuração do widget Tree (0134). */
export interface TreeSettings {
  /**
   * De onde saem os nós:
   *  - `registro`: o histórico de UM registro (a série, as tarefas, anotações,
   *    alterações) — o modo do acompanhamento;
   *  - `livre`: nós digitados e campos de registros — o mapa mental, sem
   *    automação nenhuma.
   */
  source: "registro" | "livre";
  /** Como a árvore se organiza (as três formas; ver lib/tree/model.ts). */
  layout: "por_ocorrencia" | "por_tipo" | "livre";
  /**
   * Registro fixo do modo `registro`. Vazio = a árvore espera o clique de uma
   * tabela com "abrir Tree" (o widget vira o painel daquele dashboard).
   */
  recordId?: string;
  /** Chave do mapa no modo `livre` (o escopo das anotações). */
  mapKey?: string;
  /**
   * Tipos de fato exibidos; ausente = todos.
   * v1.1 (09/09/2026): o tipo vem de `TreeFilterableKind` (lib/tree/model.ts) —
   * a união literal aqui era uma segunda lista, livre para divergir da que o
   * construtor oferece.
   */
  showKinds?: TreeFilterableKind[];
  /**
   * v1.17 (30/09/2026): COMO a árvore é desenhada. Ausente = "lista" (galhos
   * recuados, o widget de sempre); "root" = canvas com galhos arrastáveis,
   * colapsáveis, que expandem para o lado ou para baixo.
   */
  view?: TreeView;
  /** v1.17: na Root, para onde os galhos abrem por padrão. Ausente = "h". */
  rootDirection?: TreeDirection;
  /**
   * v1.18 (01/10/2026): mostrar só o GALHO a partir deste nó (modo livre).
   * `preset:<chave>` (nó semeado por preset) ou o id lógico (`note:<uuid>`,
   * `indicator:<uuid>`…). Ausente = a árvore inteira. Nó que não existe mais
   * cai na árvore inteira (nunca um widget vazio sem explicação).
   */
  rootRef?: string;
  /**
   * v1.19 (01/10/2026): meses FIXOS (AAAA-MM) dos nós de indicador — o galho
   * mostra sempre a mesma janela, independente da barra de período (é o que
   * deixa um slide de apresentação "já no período certo"). Ausente = os meses
   * do período do dashboard.
   */
  months?: string[];
  /**
   * v1.20 (02/10/2026): fundo do canvas da Root. `pattern` = trama do fundo
   * (pontos = a de sempre; linhas = quadriculado; nenhum = liso) e `bg` = cor
   * (#RRGGBB). Ausentes = padrão do estilo do dashboard (Clássico: pontos
   * sobre o fundo do tema; estilos novos: liso, sobre a superfície).
   */
  canvas?: { bg?: string; pattern?: "pontos" | "linhas" | "nenhum" };
  /**
   * v1.22 (02/10/2026): o que os cartões mostram AO APRESENTAR (ausente =
   * oculto): rótulo de tipo, "+", "Agendar próxima", concluir etapa e avisos.
   * Cada cartão ainda força o rótulo de tipo (tree_nodes.display, 0150).
   * Resolvido em lib/tree/display.ts (`treeChrome`).
   */
  presentation?: {
    kindBadge?: boolean;
    addBranch?: boolean;
    ritualSchedule?: boolean;
    doneToggle?: boolean;
    warnings?: boolean;
  };
  /**
   * v1.25 (11/10/2026): fonte e tamanho de CADA tipo de texto dos cartões
   * (título, etiqueta, meses, valores…). É o PADRÃO do widget; cada cartão
   * sobrepõe em `tree_nodes.display.typography` (o cartão vence por
   * propriedade). Ausente = os tamanhos de sempre. Resolvido em
   * lib/tree/typography.ts.
   */
  typography?: TreeTypography;
  /**
   * v1.26 (11/10/2026): cor PADRÃO dos cartões (tom da paleta e/ou borda e
   * fundo #RRGGBB). Cada cartão sobrepõe (`tree_nodes.display`). Ausente = a
   * cor do tipo.
   */
  card?: TreeCardColors;
  /**
   * v1.26: quando o texto não cabe — o cartão cresce (padrão, com `padding`
   * px de respiro e teto `maxWidth`), o texto encolhe ou corta.
   */
  fit?: TreeCardFit;
  /** v1.26: abreviação de números grandes (padrão: só quando não couber, "125,4k"). */
  numbers?: TreeNumberFormat;
}

export interface RowActionSettings {
  kind: "none" | "detalhe" | "tarefas" | "atributo";
  /** Só em "atributo": a chave do registry (ex.: "tree"). */
  attributeKey?: string;
}

export interface RecordListSettings {
  rowMode?: "records"; // presença => modo lista no widget 'tabela'
  /** Clique na linha (opções avançadas do construtor). Ausente = não clica. */
  rowAction?: RowActionSettings;
  rowSource?: RowSource; // fonte das linhas (default 'records')
  columns?: RecordListColumn[]; // colunas ordenadas a exibir
  limit?: number; // teto de linhas explícito (sem isto = sem limite)
  // Barra de busca/filtro embutida na tabela (registros e agregada), aplicada
  // pelo servidor. Ausente/true = visível; false = oculta ("ocultável na config").
  showFilterBar?: boolean;
  // Botão "+" de criação manual no canto da tabela modo lista (12/08/2026).
  // Opt-in (ausente = desligado); só tem efeito quando o widget aponta para
  // exatamente UMA Base raiz com manual_entry (manualEntryRootSource,
  // lib/sources.ts) e o usuário tem edit_record_values — o card re-checa em
  // runtime e o servidor (createRecord) revalida.
  showAddRecord?: boolean;
}

// Config do widget "Métrica calculada" (Fase 3): uma fórmula avaliada com um
// contexto de dashboard. Os refs podem apontar para células/linhas/colunas de
// tabelas editáveis (table:*) e para agregações de registros (agg:*).
export interface CalcSettings {
  formula?: Formula;
  // Campo 'calculado_agg' salvo em /campos ('custom:<key>') usado no lugar da
  // fórmula local (14/07/2026). Presente → a fórmula/moeda vêm da definição.
  calcField?: string;
}

// --- Card (evolução do KPI, 17/07/2026) ---
// O card numérico ("value", comportamento original) ganha modos novos, todos
// resolvidos no servidor por lib/widgets/card.ts e exibidos pelo branch kpi do
// WidgetChart. `settings.mode` (meta/razão/data_atual) tem precedência sobre
// `card.mode` (presets antigos continuam intactos).
export type CardMode = "value" | "record" | "topn" | "list" | "formula";
export const CARD_MODE_LABELS: Record<CardMode, string> = {
  value: "Número (agregação)",
  record: "Valor de um registro (maior/menor)",
  topn: "Ranking (Top N)",
  list: "Lista de valores",
  formula: "Fórmula",
};
export interface CardConfig {
  mode?: CardMode; // ausente = "value"
  // record: exibe `showField` do registro com maior/menor `rankField` (número
  // ou data — cobre "cliente de maior valor" e "data mais recente").
  showField?: string;
  rankField?: string;
  rankDir?: "max" | "min"; // default "max"
  // topn/list: campo do rótulo (vira a dimensão da consulta agregada).
  labelField?: string;
  metric?: Metric; // topn: métrica do ranking
  limit?: number; // topn default 5; list default 10
  // formula: mesma engine do widget "calculado" (aceita SE/SOMASE/VARPCT…).
  formula?: Formula;
  // Extras de exibição (opcionais).
  prefix?: string;
  suffix?: string;
  secondaryText?: string;
}
export interface CardSettings {
  card?: CardConfig;
}

// --- Comparação com período anterior (17/07/2026) ---
// Config de DADOS por widget (settings.comparison): o engine roda uma segunda
// consulta com o range de comparação (lib/widgets/comparison.ts) e anexa o
// valor comparado por métrica em WidgetRow.__cmp + o metadado em
// WidgetData.comparison. Sem período ativo ("todo o período") não há base de
// comparação e a variação fica indisponível.
export type ComparisonBase =
  | "previous_period" // período imediatamente anterior de mesma duração
  // Período anterior recortado no MESMO dia útil (20/07/2026): o `to` do range
  // anterior é clampado no N-ésimo dia útil do seu último mês, com N = dia
  // útil corrente do período atual (feriados de non_working_days, 0081).
  // Sem contexto de feriados (chamador antigo), degrada p/ previous_period.
  | "previous_period_bd"
  | "previous_year" // mesmo período do ano anterior
  | "window_avg" // média por bucket de uma janela anterior maior
  | "window_median" // mediana por bucket de uma janela anterior maior
  // Meta cadastrada (08/12/2026): o valor comparado É a meta (goals) da
  // métrica escolhida — sem segunda consulta; resolvida no ENGINE por
  // lib/widgets/goal-comparison.ts (mês a mês pela dimensão de data mensal,
  // por responsável/operação pela dimensão correspondente). RPCs intocados.
  | "goal";
export type ComparisonWindow = "quarter" | "semester" | "ytd" | "last_12m";
export const COMPARISON_BASE_LABELS: Record<ComparisonBase, string> = {
  previous_period: "Período anterior",
  previous_period_bd: "Período anterior (mesmo dia útil)",
  previous_year: "Mesmo período do ano passado",
  window_avg: "Média de uma janela anterior",
  window_median: "Mediana de uma janela anterior",
  goal: "Meta",
};
export const COMPARISON_WINDOW_LABELS: Record<ComparisonWindow, string> = {
  quarter: "Último trimestre",
  semester: "Último semestre",
  ytd: "Ano até agora",
  last_12m: "Últimos 12 meses",
};

export interface ComparisonSettings {
  enabled?: boolean;
  base?: ComparisonBase; // default previous_period
  window?: ComparisonWindow; // só nas bases window_* (default last_12m)
  // Exibição (consumida pelos renderizadores; ver VariationBadge):
  showBaseValue?: boolean; // exibe o valor do período de comparação junto
  onlyVariation?: boolean; // Card: o número principal É a variação
  format?: "pct" | "abs" | "both"; // default "pct"
  style?: "color" | "arrow" | "both"; // default "both"
  invertColors?: boolean; // queda = verde (métricas tipo churn)
  tablePlacement?: "inline" | "column"; // tabela agregada; default "inline"
  ghostSeries?: boolean; // gráficos: série do período de comparação
  // Barras (08/12/2026): onde a série fantasma fica — "side" (padrão, ao lado
  // da barra) ou "behind" (ATRÁS dela, no mesmo lugar: a barra realizada
  // "preenche" a meta/o período comparado). Só barra/barra_horizontal.
  ghostPlacement?: "side" | "behind";
  chartLabels?: boolean; // gráficos: rótulo de variação nos pontos/barras
  // Texto do rótulo ("vs. período anterior…") no Card/KPI (26/07/2026):
  // ausente = herda DashboardSettings.hideComparisonLabels; true oculta SÓ o
  // texto (o badge de variação fica); false força exibir mesmo com o padrão
  // do dashboard ligado. Tooltips de gráfico não são afetadas.
  hideLabel?: boolean;
  // --- Base "goal" (Comparar com meta, 08/12/2026) ---
  // Chave do registry de metas (goals.metric; Configurações → Metas). Sem
  // chave a comparação com meta fica indisponível (badge "—").
  goalMetric?: string;
  // Índice (0-based) da métrica do widget comparada com a meta; default 0.
  goalMetricIndex?: number;
  // "full" (default) = meta cheia dos meses; "pace" = meta proporcional ao dia
  // útil corrente no mês em curso (meses futuros não contam).
  goalMode?: "full" | "pace";
  // Escopo da meta nas linhas SEM dimensão de responsável/operação: "auto"
  // (default) = meta total (global, com roll-up); "operation"/"responsible" =
  // a meta da entidade fixa abaixo (widget já filtrado por ela).
  goalScope?: "auto" | "operation" | "responsible";
  goalOperationId?: string | null;
  goalResponsibleId?: string | null;
  // Barra/Linha: desenha a meta como linha tracejada (série `__goal`, a mesma
  // da goalLine). Ausente/true = desenha; false = só variação/tooltip.
  goalLine?: boolean;
  goalLineLabel?: string; // default "Meta"
  goalLineColor?: string;
}
export interface ComparisonWidgetSettings {
  comparison?: ComparisonSettings;
}

// --- Alinhamento "mesmo dia útil" (20/07/2026) ---
// Para widgets com dimensão de data MENSAL e período ativo: cada mês do
// período é consultado só até o seu N-ésimo dia útil (N = dia útil corrente),
// permitindo comparar meses no mesmo estágio de progresso ("Mês x Mês" do
// acompanhamento diário). Resolvido no ENGINE como uma perna de consulta por
// mês (RPCs intocados; ver lib/widgets/engine.ts). Dia útil = seg–sex fora de
// non_working_days (0081; lib/date/business-days.ts). Mutuamente exclusivo
// com settings.comparison (com o align ativo, a comparação é ignorada — o
// próprio gráfico É a comparação). Sem período ativo, sem dimensão mensal ou
// com "Agrupar período" (dateAgg), o setting é ignorado em silêncio.
export interface BusinessDayAlignSettings {
  enabled?: boolean;
  // Data de referência do N: "today" (default) = hoje em Brasília, limitado ao
  // fim do período; "period_end" = sempre o fim do período selecionado.
  reference?: "today" | "period_end";
  // LEGADO (v2 do preset): janela fixa de N meses. Substituído por
  // settings.periodWindow (dropdown no card); o engine ainda lê como alias
  // (N meses rolling) quando periodWindow está ausente.
  windowMonths?: number;
}

// --- Janela de períodos equivalentes (20/07/2026) ---
// FILTRO RÁPIDO de período do PRÓPRIO widget (dropdown no card): replica o
// "período apurado" da barra nos meses anteriores. Chaves rolling (3m/6m/12m
// = N meses terminando no mês do `to` da barra) e de calendário (trimestre/
// semestre/ano do `to`). Cada mês recebe o recorte EQUIVALENTE: com
// businessDayAlign = corte no mesmo dia útil; sem = mesmo intervalo de DIAS
// (barra num único mês; senão meses cheios), com o mês final respeitando o
// `to`. Resolvido no ENGINE como pernas por mês (RPCs intocados). A seleção
// do card persiste COMPARTILHADA em dashboard_table_cells (row __pw__), como
// os filtros rápidos; o viewer público usa o default congelado.
export type PeriodWindowKey =
  | "3m"
  | "trimestre"
  | "6m"
  | "semestre"
  | "12m"
  | "ano";
export const PERIOD_WINDOW_LABELS: Record<PeriodWindowKey, string> = {
  "3m": "3 meses",
  trimestre: "Este trimestre",
  "6m": "6 meses",
  semestre: "Este semestre",
  "12m": "Últimos 12 meses",
  ano: "Este ano",
};
export interface PeriodWindowSettings {
  // Chaves expostas no dropdown do card, NA ORDEM. Vazio/ausente = sem
  // dropdown (janela fixa pelo default, se houver).
  options?: PeriodWindowKey[];
  // Janela inicial (sem seleção persistida). Ausente + sem seleção = sem
  // janela (range da barra).
  default?: PeriodWindowKey;
  // Expõe no card o seletor "dia útil × dia cheio" (sobrepõe o
  // businessDayAlign.enabled do widget para quem estiver vendo).
  showAlignToggle?: boolean;
  // RUNTIME-ONLY (nunca persistido no widget): janela efetiva desta
  // renderização — seleção persistida do card ?? default. Preenchido pela
  // page/widget-scope antes do engine (como WidgetFilter.record_types).
  active?: PeriodWindowKey;
}

// --- Linha de meta nos gráficos (20/07/2026) ---
// Série extra `__goal` anexada pelo engine a widgets de gráfico com dimensão
// de data MENSAL: a meta de cada mês vem de resolveGoal (lib/metas/resolve.ts,
// roll-up responsável → operação → global) pela chave do registry de métricas
// de meta (lib/metas/metrics.ts). Modo "monthly" = meta mensal cheia; "pace" =
// meta ideal acumulada até o dia útil corrente (meta ÷ dias úteis do mês × N —
// meses passados = cheia, futuros = null). Snapshots leem meta/feriados AO
// VIVO (passthrough), como o KPI modo meta.
export interface GoalLineSettings {
  enabled?: boolean;
  metric?: string; // chave do registry de metas (default 'mrr')
  scope?: "global" | "operation" | "responsible";
  operationId?: string | null;
  responsibleId?: string | null;
  mode?: "monthly" | "pace"; // default "monthly"
  label?: string; // default "Meta"
  color?: string; // cor da linha tracejada
}

// Endereço de um widget-alvo de atalho (formas e links de nota). dashboardId
// ausente = mesmo dashboard; tab é informativa (a navegação resolve a aba
// efetiva pelo settings.tab ATUAL do alvo — sobrevive a mover o widget de aba).
export interface WidgetLinkTarget {
  widgetId: string;
  tab?: string;
  dashboardId?: string;
}

// --- Calculadora ---
// Variável nomeada exposta na calculadora: fórmula sobre o catálogo agregado
// (agg:*, SOMASE, …), computada no servidor com filtros+período do widget. O
// id é estável (cv_…) — a expressão digitada referencia `var:<id>`, então
// renomear a variável não quebra expressões salvas.
export interface CalculatorVariable {
  id: string;
  name: string; // rótulo exibido/inserido como [Nome]
  formula?: Formula;
}
export interface CalculatorSettings {
  calculator?: { variables?: CalculatorVariable[] };
}

// --- Nota (post-it) ---
// text = fonte editável ({=expressão} e [rótulo](@destino)); exprs = tokens de
// cada {=…} NA ORDEM em que aparecem, gravados no salvamento pelo editor da
// nota (refs estáveis sobrevivem a renomear campos, como no widget calculado).
export interface NoteSettings {
  note?: { text?: string; exprs?: Formula[] };
}

// --- Tabela Livre (planilha editável, visual_type 'tabela_editavel') ---
// A ESTRUTURA (colunas/linhas/bloqueios) vive em widgets.settings.quickTable
// (editável por dono/admin, via RLS widgets_write); os VALORES das células
// vivem em dashboard_table_cells (row_key/col_key = ids abaixo), graváveis por
// qualquer visualizador do dashboard — exceto colunas restritas por papel,
// validadas na server action (saveQuickTableCells).
// v1.23 (02/10/2026): a Tabela Livre ABSORVE a Tabela de metas — colunas
// "rowLabel" (rótulo da linha), "goal" (um mês por coluna: meta, realizado,
// atingimento) e "goalTotal" (total dos meses pela regra do indicador).
export type QuickTableColKind =
  | "free"
  | "dimension"
  | "metric"
  | "rowLabel"
  | "goal"
  | "goalTotal";
/** O que a célula de meta mostra: o par meta + realizado · atingimento
 * (padrão, o visual da antiga Tabela de metas) ou um número só. */
export type QuickTableGoalFacet = "composto" | "meta" | "realizado" | "atingimento";
export interface QuickTableColumn {
  id: string; // estável ("qc_…") — é o col_key das células e da aparência
  kind: QuickTableColKind;
  // Texto do cabeçalho (coluna livre) ou override do rótulo (dimensão/métrica).
  header?: string;
  field?: string; // kind="dimension": ref de AvailableField ('stage', 'custom:…')
  // Só p/ dimensão de DATA: formato/bucket (Nome do mês, Trimestre…), mesmo
  // vocabulário das dimensões do builder.
  transform?: Transform;
  weekMode?: "full" | "restricted"; // só p/ transform 'week_month'
  metric?: Metric; // kind="metric": mesmo shape das métricas do builder
  // Só p/ dimensão: os valores distintos EXPANDEM COLUNAS (pivot clássico de
  // BI) em vez de linhas. No máximo uma coluna pivot por tabela.
  pivot?: boolean;
  // Só p/ coluna livre: papéis que podem digitar nela. Ausente = todos os
  // visualizadores; [] = ninguém (admin sempre pode). Validado na UI E na
  // server action (a RLS da tabela de células não distingue coluna).
  editableRoles?: RoleKey[];
  /** v1.23 — kind "goal": meses fixos (AAAA-MM). Ausente = os meses do
   * período do painel. */
  months?: string[];
  /** v1.23 — kind "goal"/"goalTotal": o que a célula mostra (padrão "composto"). */
  facet?: QuickTableGoalFacet;
  /** v1.23 — kind "goalTotal": id da coluna "goal" somada (padrão: a 1ª). */
  of?: string;
}
/** v1.23: a linha LIGADA a um indicador (ou a soma das ligadas acima). */
export type QuickTableRowBind =
  | {
      kind: "indicator";
      /** Chave do indicador/meta (registry de metas). */
      indicator: string;
      /** Responsável pelo NOME (regra "filtros por nome"); ausente = global. */
      responsible?: string;
      /** Fonte do realizado própria da linha (lib/indicators/realized-source). */
      realized?: unknown;
    }
  | { kind: "total" };
// Linha LIVRE (estática) da tabela. No modo BI as linhas de DADOS são
// derivadas dos valores da dimensão (row_key "d:…") e não ficam aqui.
export interface QuickTableRow {
  id: string; // estável ("qr_…") — é o row_key das células e da aparência
  /** v1.23: texto da coluna "Rótulo da linha". */
  label?: string;
  /** v1.23: linha em negrito (num board com estilo vira a CONCLUSÃO). */
  bold?: boolean;
  /** v1.23: etiqueta discreta antes do rótulo (ex.: "N1", "Estratégico"). */
  tag?: string;
  /** v1.23: unidade "(R$)" no rótulo — automática (pela regra de exibição),
   * sempre ou nunca. */
  unit?: "auto" | "show" | "hide";
  /** v1.23: ligada a indicador (metas por mês) ou linha de total. */
  bind?: QuickTableRowBind;
}
/** v1.23: exibição das células de META (ausentes = padrão do estilo). A
 * presença do objeto liga o visual de TABELA DE SLIDE (o da antiga Tabela de
 * metas) fora do "Editar layout". */
export interface QuickTableGoalDisplay {
  density?: "preencher" | "confortavel" | "compacta";
  attainmentStyle?: "pilula" | "texto" | "barra";
  emptyRealized?: "zero" | "traco";
  unitPlacement?: "celula" | "rotulo";
  /** Mostrar a etiqueta (`tag`) das linhas. */
  levelTags?: boolean;
  /** Rodapé (regra de cálculo, donos). */
  note?: string;
}
export interface QuickTableSettings {
  quickTable?: {
    columns: QuickTableColumn[];
    rows: QuickTableRow[];
    headerRow?: boolean; // exibe a linha de cabeçalho (default true)
    /** v1.23: comportamento das células de meta. */
    goals?: {
      /** Admin edita a META na célula (padrão false). */
      editable?: boolean;
      /** Realizado sob a meta (padrão true). */
      showRealized?: boolean;
      /** Atingimento (padrão true). */
      showAttainment?: boolean;
    };
    display?: QuickTableGoalDisplay;
  };
}

// --- Forma (figura geométrica) ---
// O kind "linha" segue no union como FORMATO INTERNO: desde a 0100 o divisor
// tem visual_type próprio ('linha_divisoria'), mas seus settings continuam
// { shape: { kind: "linha", line } } e linhas legadas (forma + kind linha —
// snapshots congelados, clipboard antigo) permanecem válidas. O picker de
// Forma NÃO oferece mais "linha" para formas novas (widget-builder filtra).
export type ShapeKind =
  | "retangulo"
  | "retangulo_arredondado"
  | "elipse"
  | "losango"
  | "triangulo"
  | "seta"
  | "hexagono"
  | "linha";
export const SHAPE_KIND_LABELS: Record<ShapeKind, string> = {
  retangulo: "Retângulo",
  retangulo_arredondado: "Retângulo arredondado",
  elipse: "Elipse",
  losango: "Losango",
  triangulo: "Triângulo",
  seta: "Seta",
  hexagono: "Hexágono",
  linha: "Linha",
};
// Traçado da forma "linha": extremidades em unidades de grid FRACIONÁRIAS
// (coordenadas do canvas — floats, não presas às células), sempre horizontal
// (y1 === y2) ou vertical (x1 === x2). Renderizada/manipulada fora do RGL numa
// camada livre (line-layer); o grid_position vira o bounding box inteiro
// derivado (lineGridBBox), mantido em sincronia a cada gravação. Geometria em
// lib/widgets/lines.ts.
export interface ShapeLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}
export interface ShapeSettings {
  shape?: {
    kind?: ShapeKind;
    text?: string;
    link?: WidgetLinkTarget;
    line?: ShapeLine;
  };
}

// --- Imagem (visual_type 'imagem', 0073) ---
// Imagem ENVIADA (upload, 28/11/2026 — substitui a URL externa) renderizada num
// <img> frameless (fundo transparente — PNG com alpha aparece sem card por
// trás). `assetId` é o id de `widget_images` (0157), servido pela própria
// origem; a validação vale na escrita (actions → sanitizeImageSettings) e a
// renderização só monta o src de um UUID (widgetImageSrc), pois o settings
// congelado viaja ao viewer público de snapshots. `url` é LEGADO (widgets
// antigos por link): não é mais renderizada nem gravada.
export type ImageFit = "contain" | "cover" | "fill" | "scale-down";
export const IMAGE_FIT_LABELS: Record<ImageFit, string> = {
  contain: "Conter (imagem inteira)",
  cover: "Cobrir (preenche, corta sobras)",
  fill: "Esticar (deforma p/ caber)",
  "scale-down": "Tamanho original (reduz se faltar espaço)",
};
// Clique fora do modo edição: nada, ampliar em lightbox, ou abrir um link
// personalizado (nunca a URL da própria imagem) em nova aba.
export type ImageClickAction = "none" | "lightbox" | "link";
export const IMAGE_CLICK_LABELS: Record<ImageClickAction, string> = {
  none: "Não faz nada",
  lightbox: "Amplia (lightbox)",
  link: "Abre um link (nova aba)",
};
export interface ImageSettings {
  image?: {
    assetId?: string;
    /** @deprecated legado (imagem por link) — descartada ao salvar. */
    url?: string;
    fit?: ImageFit;
    alt?: string; // texto alternativo (acessibilidade)
    click?: { action?: ImageClickAction; href?: string };
  };
}

// --- Conectores (linhas entre widgets, estilo n8n/Make) ---
// Persistidos em DashboardSettings.connectors (ganham undo/redo pelos
// snapshots). Desenhados por uma camada SVG sobre o grid; as pontas seguem o
// grid_position ao vivo durante drag/resize. side "auto" = escolhido pela
// posição relativa dos widgets.
export type ConnectorSide = "auto" | "top" | "right" | "bottom" | "left";
export interface ConnectorEndpoint {
  widgetId: string;
  side?: ConnectorSide;
}
export interface Connector {
  id: string; // cn_…
  tab?: string; // aba dona (ausente = primeira aba / tela única)
  from: ConnectorEndpoint;
  to: ConnectorEndpoint;
  shape?: "reta" | "curva"; // default "curva"
  color?: string;
  width?: number; // px (default 2)
  dash?: boolean;
  arrowEnd?: boolean; // default true
  label?: string;
}

// Aparência de um widget (Fase 10): camada opcional lida na renderização, com
// fallback total para o comportamento atual (paleta do design system) quando
// ausente. Aninhada em WidgetSettings.appearance p/ não colidir com as demais
// chaves (KPI/filtro/matriz/lista). Nada aqui altera a forma dos dados.
export type GridLines = "none" | "horizontal" | "vertical" | "both";
export type AxisSide = "left" | "right";
// Ordenação: crescente/decrescente (auto por tipo: texto=alfabético,
// número/data=numérico/cronológico) ou por cor (ordem definida em colorOrder).
export type TableSortDir = "asc" | "desc" | "color";

// Par de cores de um alvo (coluna/linha/célula/categoria): texto e preenchimento.
export interface ColorPair {
  text?: string;
  fill?: string;
}

// Alinhamento horizontal do texto de células/cabeçalhos de tabela (13/07/2026).
export type TableAlign = "left" | "center" | "right";

// --- Formatação condicional (17/07/2026) ---
// Regras valor→estilo e escalas de cor contínuas (heatmap), avaliadas nos
// renderizadores por lib/widgets/conditional.ts. Alvos (`target`):
//  - tabela agregada: colKey (`metric_1`, `dim_1`, `metric_1__var`);
//  - listas de registros/entidades: o field da coluna;
//  - Card/calculado: a chave especial "value";
//  - gráficos (barra série única / pizza): a chave da métrica plotada.
// Precedência com as cores manuais: ver conditional.ts.
export type CondOp =
  | "gt"
  | "gte"
  | "lt"
  | "lte"
  | "eq"
  | "neq"
  | "between"
  | "contains"
  | "empty"
  | "not_empty"
  | "var_up" // variação vs. período de comparação positiva
  | "var_down"; // variação negativa
export const COND_OP_LABELS: Record<CondOp, string> = {
  gt: "maior que",
  gte: "maior ou igual a",
  lt: "menor que",
  lte: "menor ou igual a",
  eq: "igual a",
  neq: "diferente de",
  between: "entre",
  contains: "contém",
  empty: "vazio",
  not_empty: "não vazio",
  var_up: "variação positiva",
  var_down: "variação negativa",
};
export interface ConditionalRule {
  id: string; // cr_<rand>, estável
  target: string;
  op: CondOp;
  value?: number | string;
  value2?: number | string; // "entre": limite superior
  // Escopo do estilo nas TABELAS (18/07/2026). A regra é sempre avaliada sobre
  // a coluna `target`, linha a linha; o escopo diz o que pintar quando casa:
  // "cell" (default) = a própria célula; "row" = a linha inteira que casou;
  // "col" = a coluna inteira, se ALGUMA linha casar. Card/gráficos ignoram
  // (sempre célula/valor). Ícone só no escopo célula.
  scope?: "cell" | "row" | "col";
  style: {
    text?: string;
    fill?: string;
    bold?: boolean;
    icon?: "up" | "down" | "dot" | "warn";
  };
}
export interface ColorScale {
  id: string; // cs_<rand>
  target: string; // coluna numérica
  min: string; // cor do menor valor
  mid?: string; // cor do ponto médio (opcional, escala de 3 pontos)
  max: string; // cor do maior valor
}
export interface ConditionalFormatting {
  rules?: ConditionalRule[];
  scales?: ColorScale[];
}

export interface AppearanceSettings {
  // --- gráficos (barra / barra_horizontal / linha) ---
  chartBackground?: string; // fundo do gráfico
  gridLines?: GridLines; // linhas de grade
  // Espessura das barras (25/07/2026): quanto do slot de cada categoria a
  // barra ocupa, em % (10–100). undefined = Auto (default do Recharts, ~90%).
  // Vira barCategoryGap = `${100 - pct}%` no container — barra/barra_horizontal.
  barFillPct?: number;
  // Margem interna do plot (25/07/2026), em px, somada aos 4 lados das margens
  // base do gráfico — barra/barra_horizontal/linha. undefined = Auto (margens
  // atuais). Não confundir com a reserva AUTOMÁTICA de margem p/ rótulos
  // externos em barra horizontal, que é sempre aplicada (ver widget-chart).
  chartInset?: number;
  fillMode?: "solid" | "gradient"; // sólido ou gradiente sutil entre colunas
  seriesColors?: Record<string, string>; // metricKey -> cor (toda a série)
  // Cor por categoria (barra, série única), chaveada pelo NOME da categoria
  // (sobrevive à reordenação): fill = barra, text = rótulo de dados.
  categoryColors?: Record<string, ColorPair>;
  // Colorir barras por categoria (21/07/2026, série única): cada barra pega a
  // cor do seu índice na paleta do widget (`palette`, mesmo vocabulário
  // PALETTES da pizza) — distingue barras de fontes/categorias diferentes.
  // OFF por padrão (gráficos existentes não repintam); categoryColors manual e
  // formatação condicional continuam vencendo.
  colorByCategory?: boolean;
  categoryOrder?: string[]; // ordem manual das categorias (eixo X)
  // Ordenação dinâmica das categorias (21/07/2026): `by` ausente = "label"
  // (compat com salvos — ordena pelo rótulo); "value" ordena pelo VALOR da
  // métrica (`metric` = chave metric_<n>; ausente = 1ª métrica), se ajustando
  // aos dados a cada consulta. Vale p/ barra/barra_horizontal/linha e pizza/
  // funil (fatias); dir "color" ignora `by`. Eixos cronológicos seguem
  // cronológicos por padrão (a UI não oferece "por valor" neles).
  categorySort?: {
    dir: TableSortDir;
    by?: "label" | "value";
    metric?: string;
    colorOrder?: string[];
  };
  // Top-N de categorias (20/07/2026): mantém as N maiores pela 1ª métrica e,
  // opcionalmente, agrega o resto numa categoria sintética "Outros" (barra,
  // barra horizontal, pizza e funil; pizza/funil sem config usam o teto padrão
  // de 5 com "Outros" — comportamento clássico). Ordem manual ignora "Outros"
  // (fica no fim); cor manual de "Outros" é permitida (chave pelo nome).
  categoryLimit?: { n?: number; others?: boolean };
  // Barras empilhadas (20/07/2026): as séries de MÉTRICAS do widget 'barra'
  // empilham num único stack (fantasmas da comparação empilham à parte).
  stacked?: boolean;
  // 2ª dimensão como SÉRIES (08/12/2026; barra/barra_horizontal/linha com
  // EXATAMENTE 2 dimensões): a 1ª dimensão fica no eixo (ex.: Mês) e cada
  // valor da 2ª vira uma série com cor e legenda próprias (ex.: um vendedor
  // por barra dentro de cada mês) — lado a lado, ou empilhadas com `stacked`.
  // Pivot client-side (`buildDimSeriesPivot`, lib/widgets/sub-series.ts);
  // engine/RPCs intocados. Ausente = clássico (uma barra por linha).
  splitSeries?: boolean;
  seriesAxis?: Record<string, AxisSide>; // metricKey -> eixo esq/dir (combo)
  // Legenda de dados (rótulos de valores) — barra/linha/pizza/funil. `position`
  // por tipo: barra "top"|"inside"; barra_horizontal "top"(=Fora, à direita da
  // barra)|"inside" (rótulo que não cabe na barra VIRA para fora sozinho — em
  // pilha, segmento intermediário sem espaço fica sem rótulo); linha
  // "top"|"bottom"; pizza "top"(=fora)|"inside"; funil ignora. Em barra
  // horizontal a área do gráfico reserva margem à direita para o rótulo
  // externo automaticamente (medição real do texto — widget-chart).
  // `format` ausente = "value"; percentual = participação no total da série
  // exibida.
  dataLabels?: {
    show?: boolean;
    position?: "inside" | "top" | "bottom";
    format?: "value" | "percent" | "both";
    color?: string;
    // Barras EMPILHADAS (24/07/2026): "detailed" (default; um rótulo por
    // segmento) | "total" (um único rótulo com a SOMA da barra no fim/topo do
    // stack; o detalhe por segmento fica na tooltip, que em barras empilhadas
    // sempre exibe também a linha "Total"). Sem stack, "total" = "detailed";
    // `position` é ignorada no modo total (rótulo sempre fora da pilha).
    mode?: "detailed" | "total";
  };
  legend?: { show?: boolean; color?: string }; // legenda do gráfico (séries)
  // --- pizza ---
  palette?: string; // chave de paleta nomeada (PALETTES)
  sliceColors?: Record<number, string>; // fatia -> cor (sobrepõe a paleta)
  // --- tabela ---
  table?: {
    gridLines?: GridLines;
    // Comportamento do texto que excede a largura/altura da célula (redimensionada):
    // "clip" (padrão) = corta com reticências em 1 linha; "wrap" = quebra em várias linhas.
    cellText?: "clip" | "wrap";
    headerBg?: string;
    headerColor?: string;
    bodyBg?: string;
    bodyColor?: string;
    borderColor?: string;
    colColors?: Record<string, ColorPair>; // colKey -> {texto, preenchimento}
    rowColors?: Record<string, ColorPair>; // rowKey -> {texto, preenchimento}
    cellColors?: Record<string, ColorPair>; // "rowKey:colKey" -> {texto, preench.}
    // Borda por célula (16/07/2026): "rowKey:colKey" -> cor. Desenhada como
    // contorno interno (overlay), por cima das linhas de grade globais.
    cellBorders?: Record<string, string>;
    // colKey -> {texto, preench.} aplicado SÓ às linhas de grupo (subtotais e
    // "Total geral") no "Agrupar por"; não afeta as linhas de dados.
    groupColColors?: Record<string, ColorPair>;
    columnOrder?: string[]; // ordem das colunas (reordenação)
    rowOrder?: string[]; // ordem manual das linhas (por rowKey)
    // Formato de data por coluna (override do padrão global do dashboard).
    // Chave = colKey (c.field no record-list; dim_<n> na tabela agregada).
    dateFormats?: Record<string, DateFormat>;
    // Redimensionamento in-loco (edição de layout): largura por coluna (px) e
    // altura por linha (px). Chaves = colKey / rowKey.
    colWidths?: Record<string, number>;
    rowHeights?: Record<string, number>;
    // Alinhamento (13/07/2026): global (todas as colunas) + overrides por
    // coluna/linha/célula. Precedência: célula > linha > coluna > global >
    // default do tipo (numérico à direita, texto à esquerda). Ver resolveAlign.
    align?: TableAlign;
    colAlign?: Record<string, TableAlign>; // colKey -> alinhamento
    rowAlign?: Record<string, TableAlign>; // rowKey -> alinhamento
    cellAlign?: Record<string, TableAlign>; // "rowKey:colKey" -> alinhamento
    // Casas decimais (18/07/2026): overrides por coluna/linha/célula sobre o
    // `decimals` global do widget. Precedência: célula > linha > coluna >
    // widget > default do ponto de render (ver resolveDecimals). Valor fixo
    // (min=max): 2 casas exibe "1,50". Só afeta números/percentual/moeda.
    colDecimals?: Record<string, number>; // colKey -> casas
    rowDecimals?: Record<string, number>; // rowKey -> casas
    cellDecimals?: Record<string, number>; // "rowKey:colKey" -> casas
    sort?: { column: string; dir: TableSortDir; colorOrder?: string[] };
    // Orientação da tabela agregada: "rows" (default) = dimensões/métricas como
    // colunas no topo, 1 linha por grupo; "columns" = transposta (rótulos descem
    // pela esquerda e cada grupo vira uma coluna).
    orientation?: "rows" | "columns";
    // Agrupamento estilo Excel: uma ou mais `keys` de dimensões/colunas pelas
    // quais as linhas são agrupadas em seções recolhíveis com subtotais (na
    // transposta os níveis agrupam o eixo esquerdo). Lista ordenada = hierarquia
    // (1º = grupo principal, demais aninhados). String = config antiga de 1
    // nível (ainda válida; ver groupByLevels em lib/widgets/appearance.ts).
    groupBy?: string | string[];
    // Formato de data do GRUPO por nível do "Agrupar por". Chave = field do
    // nível (listas) ou dim_<n> (tabela agregada); valor = transform (funde
    // por período: Mês/ano, Trimestre…) ou máscara (dd/mm/* funde por dia;
    // mm/aa por mês). Ausente = herda o formato da dimensão (comportamento
    // original). Ignorado quando o nível não está no groupBy, não é de data
    // ou (agregada) a dimensão tem transform "por nome" — o engine troca o
    // ISO da linha pelo rótulo e não sobra data crua p/ re-bucketizar.
    groupDateFormats?: Record<string, GroupDateFormat>;
    // Tabela Livre (06/09/2026): barra de fórmula "fx" + régua A/B/C ao redor
    // da grade (endereços das células, para o cálculo entre elas). Ausente/
    // true = visível para quem pode digitar; false = oculta (tabela usada só
    // como layout). Nunca aparece no viewer de snapshot (leitura pública).
    formulaBar?: boolean;
    // Transposta: qual dimensão vira as colunas do topo. Mesma convenção de
    // chaves do groupBy (agregada `dim_<n>`; registros `<field>`). Ausente ou
    // órfã (dimensões mudaram) = 1ª dimensão, comportamento original.
    colDim?: string;
  };
  // --- kpi ---
  kpi?: { bg?: string; border?: string; accent?: string }; // accent = abinha superior
  // --- filtros (filtro / filtro_campo, 25/07/2026) ---
  // Espelha o grupo kpi: fundo/borda do card e abinha superior. Título/fontes
  // vêm das chaves genéricas (title.*, fonts.title), como em todo widget com
  // cromo.
  filter?: { bg?: string; border?: string; accent?: string };
  // --- calculadora ---
  calculator?: {
    bg?: string; // fundo do card
    displayBg?: string; // fundo do visor
    displayText?: string; // texto do visor
    keyBg?: string; // fundo das teclas numéricas
    keyText?: string;
    opKeyBg?: string; // fundo das teclas de operação
    opKeyText?: string;
  };
  // --- nota (post-it) ---
  note?: {
    bg?: string; // fundo do papel (default amarelo post-it #fef9c3)
    color?: string; // cor do texto
    linkColor?: string; // cor dos hyperlinks
    fontSize?: number; // px (default 14)
    frameless?: boolean; // sem cromo do card (só o papel)
    // v1.20 (02/10/2026): papel do bloco de texto. Ausente = "postit" (o
    // papel amarelo de sempre). "texto" = sem superfície nem moldura (o texto
    // senta direto no slide); "comentario" = coluna de notas: sem fundo,
    // filete vertical à esquerda, texto secundário; "rodape" = pequeno,
    // secundário, com filete em cima (fontes e critérios).
    variant?: "postit" | "texto" | "comentario" | "rodape";
    align?: "left" | "center" | "right";
    valign?: "top" | "center" | "bottom";
    padding?: number; // px (default 12; 0–96)
  };
  // --- forma ---
  shape?: {
    fill?: string; // preenchimento
    stroke?: string; // contorno
    strokeWidth?: number; // px (default 2)
    textColor?: string;
    fontSize?: number; // px
  };
  // --- título / borda do card (todos os tipos estilizáveis) ---
  title?: {
    color?: string; // cor do texto do título
    bg?: string; // fundo da barra de título
    border?: string; // cor da borda/contorno externo do card
    // true = oculta a barra de título inteira (borda e corpo do card ficam);
    // em modo edição o card ganha grip flutuante + ⋮ em hover (padrão do
    // layout frameless do WidgetCard).
    hidden?: boolean;
    // v1.20 (02/10/2026): rótulo pequeno em caixa-alta acima do título
    // ("kicker" — o nome da seção). Só aparece nos estilos com título-
    // conclusão (lib/dashboards/style.ts).
    kicker?: string;
  };
  // Selo "Nº dia útil" (26/07/2026) — cards e gráficos mensais com
  // businessDayAlign/periodWindow: ausente = herda
  // DashboardSettings.hideBusinessDayBadges; true oculta o selo (o dropdown
  // da janela e o toggle dia útil × dia cheio ficam); false força exibir.
  hideBusinessDayBadge?: boolean;
  // v1.20 (02/10/2026): TÉCNICA DO DESTAQUE (gráficos de barra/linha): tudo
  // em cinza e só o que sustenta a conclusão na cor de destaque. `series` =
  // chave da série (metric_<n>) em destaque; `categories` = valores da
  // dimensão em destaque (série única). Cor manual/condicional seguem
  // vencendo. Ausente = cores de sempre.
  highlight?: { series?: string; categories?: string[] };
  // v1.21 (02/10/2026): ANOTAÇÕES (barra/linha) — texto curto com um filete
  // fino apontando para o ponto que explica a conclusão ("Greve de
  // transportes"). `x` = rótulo da categoria como aparece no eixo; `series` =
  // chave da série (metric_<n>; ausente = a primeira). Teto MAX_ANNOTATIONS.
  annotations?: { x: string; text: string; series?: string }[];
  // v1.21: "direto" = nome da série no fim de cada linha, sem legenda.
  // Ausente = padrão do estilo (estilos novos com 2–4 linhas: direto).
  legendMode?: "legenda" | "direto";
  // v1.21: linha com ÁREA de baixa opacidade sob o traço.
  area?: boolean;
  // v1.21: número do Card/KPI em ESCALA ("4,2 mi", "830 mil").
  kpiCompact?: boolean;
  // --- formatação condicional (tabelas, listas, Card, gráficos) ---
  conditional?: ConditionalFormatting;
  // Casas decimais do widget inteiro (18/07/2026): 0–4; undefined = "Auto"
  // (defaults atuais de cada ponto de render). Vale para tabelas, KPI/Card,
  // rótulos de dados e tooltip de gráficos; eixos e visor da calculadora ficam
  // fora. Overrides por coluna/linha/célula em table.colDecimals etc.
  decimals?: number;
  // Tamanhos de fonte por elemento (22/07/2026), em px; undefined = "Auto"
  // (default atual do elemento × DashboardSettings.fontScale). Px explícito é
  // ABSOLUTO — não multiplica pela escala global. Defaults e resolução em
  // lib/widgets/fonts.ts. Nota/forma/kanban seguem com seus fontSize próprios.
  fonts?: {
    title?: number; // título do card (default 14)
    value?: number; // número grande KPI/Card/calculado (default 30; multi 24)
    labels?: number; // sub-rótulos do KPI/Card (default 12)
    table?: number; // corpo das tabelas (default 14; th/td herdam)
    chart?: number; // textos do gráfico: eixos, legenda, rótulos (default 11)
  };
}

// settings de um widget é jsonb frouxo: KPI (meta/razão), filtro, o modo lista
// de tabela, a matriz editável, a métrica calculada e a aparência (Fase 10)
// convivem no mesmo objeto.
export type WidgetSettings = KpiSettings &
  FilterSettings &
  FieldFilterSettings &
  RecordListSettings &
  CalcSettings &
  CalculatorSettings &
  NoteSettings &
  ShapeSettings &
  ImageSettings &
  QuickTableSettings &
  CardSettings &
  ComparisonWidgetSettings & {
    // Alinhamento "mesmo dia útil" (gráficos mensais; ver acima).
    businessDayAlign?: BusinessDayAlignSettings;
    // Janela de períodos equivalentes (dropdown de meses no card; ver acima).
    periodWindow?: PeriodWindowSettings;
    // Linha de meta/ritmo nos gráficos (ver acima).
    goalLine?: GoalLineSettings;
    // Identidade de widget de PRESET (20/07/2026): chave estável dentro do
    // preset dono ("<presetKey>.<aba>.<nome>"), gravada pelo aplicador
    // (applyPreset). Widgets sem presetKey nunca são tocados por ele.
    presetKey?: string;
    // Config do widget kanban (visual_type 'kanban', 0064).
    kanban?: KanbanSettings;
    // v1.20 (02/10/2026): fora dos slides do modo Apresentar (interface de
    // trabalho: formulário de lançamento, tabela de conferência…). Só a
    // RENDERIZAÇÃO do slide o omite — a computação de dados segue igual.
    hideInPresentation?: boolean;
    // 28/11/2026 (auditoria UX, 8.3): CAMADA quando widgets se sobrepõem —
    // inteiro em [-WIDGET_LAYER_MAX, WIDGET_LAYER_MAX]; maior fica na frente;
    // ausente = 0. Só renderização (z-index no item do grid).
    layer?: number;
  /** Widget 'tree' — a árvore de acompanhamento ou o mapa mental. */
  tree?: TreeSettings;
  /** Widget "Base do Dashboard" (0142). */
  baseManual?: BaseManualSettings;
  /** v1.18 (01/10/2026): Widget "Tabela de metas" (0149). */
  goalTable?: GoalTableSettings;
    // Config do widget agenda (visual_type 'agenda', 0064).
    agenda?: AgendaSettings;
    appearance?: AppearanceSettings;
    // Filtros rápidos expostos no card (dropdowns). Valores persistidos em
    // dashboard_table_cells ('__qf__'), compartilhados entre usuários.
    quickFilters?: QuickFilterEntry[];
    // Id da aba (DashboardSettings.tabs) a que este widget pertence. Ausente = aba
    // padrão (a primeira). Ver components/dashboards/dashboard-client.tsx.
    tab?: string;
    // SUB-FONTES (0078): sub-fontes (keys) a tratar como perna INDEPENDENTE
    // ("conviver") em vez de absorvidas pela pai. Ausente/vazio = absorver todas
    // (padrão, sem duplicação). Ver planSourceLegs (lib/sources.ts) e
    // lib/widgets/engine.ts. O usuário assume conjuntos disjuntos ao marcar.
    coexistSubSources?: SourceKey[];
    // Exibição das sub-bases em pernas múltiplas (24/07/2026): como o branch
    // multi-perna do engine apresenta as pernas. "stacked" (ausente = default) e
    // "grouped" mantêm a Base como dimensão líder e o gráfico pivota as pernas
    // em séries (empilhadas/lado a lado); "total" funde as pernas por tupla no
    // ENGINE (soma; calculadas reavaliam sobre a basis fundida) e a dimensão
    // "Base" some. Sem pernas extras, ignorado. Pizza/funil com dimensão e
    // KPI/card sempre fundem ("total" forçado). Ver docs/arquitetura.md §4.8.
    subSeriesMode?: "stacked" | "total" | "grouped";
    // Dimensões dinâmicas: o widget cresce p/ caber o conteúdo, sem encolher
    // abaixo do tamanho configurado (mínimo). Independente por eixo. Ausente =
    // desligado. O tamanho inflado é só de renderização, nunca é persistido
    // (o grid_position gravado segue sendo o mínimo). Ver dashboard-grid.tsx.
    autoSize?: { width?: boolean; height?: boolean };
    // PÁGINAS de widget (25/07/2026): ids dos widgets-MEMBRO mesclados neste
    // espaço (este widget é a página 1; a ordem do array é 2..N). Membros são
    // linhas normais de `widgets` (grid_position preservado) OCULTADAS da
    // renderização do grid; as setinhas acima do card alternam a página
    // exibida (lib/widgets/pages.ts + widget-pages.tsx). NUNCA exportada para
    // JSON de IA/clipboard (ids não sobrevivem) e PRESERVADA pelo apply de
    // edição por IA (applyPresetDefinition). Ver docs/arquitetura.md.
    pages?: string[];
  };

// Config por dashboard, guardada em dashboards.settings. Kanbans dedicados
// (dashboards.kind 'kanban', 0062) usam a MESMA coluna com a chave disjunta
// `kanban` (lib/kanban/types.ts) — as demais chaves não se aplicam a eles.
export interface DashboardSettings {
  // Config do kanban dedicado (kind 'kanban'). Ausente em dashboards comuns.
  kanban?: KanbanSettings;
  // v1.18 (01/10/2026): modo Apresentar — abas (ids de `tabs`) que ficam FORA
  // dos slides (abas de trabalho). Ausente = todas as abas são slides.
  presentation?: {
    hiddenTabs?: string[];
    // v1.20 (02/10/2026): "palco" = slide 16:9 (1920×1080) escalado inteiro
    // à tela (letterbox, sem rolagem); "altura" = só a altura das linhas se
    // ajusta (o comportamento da 0149). Ausente = padrão do ESTILO.
    fit?: "palco" | "altura";
    // v1.20: entrada do slide. "suave" = fade + deslocamento curto escalonado
    // por widget (respeita prefers-reduced-motion). Ausente = padrão do estilo.
    transition?: "suave" | "nenhuma";
  };
  // v1.21 (02/10/2026): ESQUELETO DE SLIDE — o mesmo topo e rodapé em todas
  // as abas (é a repetição que faz o conjunto parecer projetado): filete com
  // o kicker à esquerda e a data à direita, a headline da aba
  // (`tabs[].headline`), e o rodapé com a fonte e o nº do slide. Ausente =
  // sem esqueleto. Só aparece nas abas que são slides (fora de hiddenTabs).
  slide?: {
    kicker?: string;
    footer?: string;
    showDate?: boolean;
    showNumber?: boolean;
    // v1.22: data FIXA do topo ("AAAA-MM-DD", a data da reunião); ausente =
    // o dia em que se apresenta.
    date?: string;
  };
  // v1.20 (02/10/2026): estilo visual do board (lib/dashboards/style.ts).
  // Ausente = herda o padrão da organização; sem ele, "classico" (visual
  // histórico, byte-idêntico). Só tokens — nunca reescreve os widgets.
  style?: {
    // v1.24 (10/10/2026): + "operacional" (segue o tema do sistema).
    key: "classico" | "editorial" | "editorial_escuro" | "executivo" | "operacional";
    overrides?: {
      accent?: string;
      page?: string;
      surface?: string;
      ink?: string;
      fontDisplay?: "newsreader" | "inter" | "serif_sistema" | "sistema";
      fontBody?: "newsreader" | "inter" | "serif_sistema" | "sistema";
    };
  };
  periodBar?: {
    enabled?: boolean; // default true (barra global visível)
    defaultPreset?: string; // preset inicial da barra global
    field?: string; // campo de data PRIMÁRIO (visível/selecionável na barra)
    // Override do campo de data por fonte (secundária/terciária/…): a mesma
    // seleção de calendário filtra cada fonte pela sua coluna de data (ex.:
    // negócios por `closed_at`/assinatura e Estudo por `source_created_at`).
    // Ausente para uma fonte = cai no campo primário (ver
    // DEFAULT_PERIOD_FIELD_BY_SOURCE em lib/sources.ts).
    fieldBySource?: Partial<Record<SourceKey, string>>;
    // Escopo do filtro de período: "global" (default) = um período para todo o
    // dashboard; "tab" = cada aba tem sua própria seleção (parâmetros de URL
    // namespados por id da aba). Ver components/dashboards/period-filter.tsx.
    scope?: "global" | "tab";
    // Overrides POR ABA (19/08/2026), válidos SÓ com scope === "tab" — no
    // escopo global são ignorados por inteiro. Chave = id de `tabs[]`; chave
    // (ou sub-chave) AUSENTE herda o valor global acima, nunca "vazio", então
    // board sem `byTab` se comporta exatamente como antes. A herança se resolve
    // num único lugar: `effectivePeriodBar` (lib/widgets/period.ts) — nenhum
    // outro módulo lê `byTab` direto.
    byTab?: Record<
      string,
      {
        // Barra visível NESTA aba. false = oculta, e então o período dos
        // widgets da aba é o PADRÃO dela (ignora URL e preferência do
        // usuário) — é assim que se fixa uma janela igual para todos.
        enabled?: boolean;
        defaultPreset?: string;
        field?: string;
        fieldBySource?: Partial<Record<SourceKey, string>>;
      }
    >;
  };
  // Formato padrão das datas exibidas nas tabelas deste dashboard (pode ser
  // sobrescrito por coluna em AppearanceSettings.table.dateFormats).
  dateFormat?: DateFormat;
  // Escala de fonte do dashboard (22/07/2026): 1 = 100% (ausente = 1).
  // Multiplica os DEFAULTS dos textos dos widgets (título, valores, rótulos,
  // tabelas, textos de gráfico); px explícito em AppearanceSettings.fonts NÃO
  // multiplica. Propagada via FontScaleProvider (dashboard-grid.tsx).
  fontScale?: number;
  // Cromo dos cards (26/07/2026), propagado via BoardChromeProvider
  // (dashboard-grid.tsx) — cada widget pode sobrescrever (tri-state):
  // oculta o texto "vs. período anterior…" de TODOS os Cards/KPIs (o badge de
  // variação fica; override por card em ComparisonSettings.hideLabel).
  hideComparisonLabels?: boolean;
  // Oculta o selo "Nº dia útil" de todos os widgets (override por widget em
  // AppearanceSettings.hideBusinessDayBadge).
  hideBusinessDayBadges?: boolean;
  // Fundo da área do dashboard (Fase 10): sólido ou gradiente sutil. É a
  // superfície INTERNA — a caixa que envolve o grid de widgets.
  background?: {
    mode: "solid" | "gradient";
    color?: string; // modo sólido
    from?: string; // modo gradiente
    to?: string;
    angle?: number; // graus (default 135)
  };
  // Superfície EXTERNA (12/09/2026): o entorno do grid — cabeçalho do board,
  // abas, barra de período e o <main> da página. AUSENTE = tema do sistema
  // (comportamento histórico). "same" herda a interna, e é o que permite
  // definir as duas em conjunto ou separadamente sem uma terceira config.
  // O CSS sai de outerBackgroundCss (lib/widgets/appearance.ts) e a cor de
  // texto legível de readableTextColor — sem ela o título e a barra de período
  // herdariam --foreground e sumiriam sobre uma cor escura escolhida à mão.
  outerBackground?: {
    mode: "same" | "solid" | "gradient";
    color?: string;
    from?: string;
    to?: string;
    angle?: number;
  };
  // Área de trabalho (grid): tamanho da área em unidades do grid (colunas/linhas)
  // e altura da linha. A alça de canto (modo edição) aumenta cols/rows; o canvas
  // ganha rolagem quando passa da tela, mantendo o tamanho de célula ancorado em
  // `baseCols` colunas. Ausente = padrão (grade fina, ver lib/widgets/grid-space).
  // `width`/`height` (px) são legados de uma versão anterior e ignorados.
  canvas?: {
    // 2 = espaço fino (base 120, sem margens). AUSENTE = espaço legado (base
    // 12, margens 12px) — toda leitura de grid_position cru passa por
    // normalizeGridSpace (lib/widgets/grid-space) antes de usar.
    gridVersion?: number;
    // Densidade: quantas colunas preenchem a largura VISÍVEL (controle
    // "Largura da coluna" do sheet Área de trabalho). Default BASE_COLS (120).
    baseCols?: number;
    cols?: number;
    rows?: number;
    // px por linha; AUSENTE no espaço fino = célula quadrada (rowHeight =
    // largura da célula). Aceita fração (a conversão legada grava 10.5).
    rowHeight?: number;
    width?: number;
    height?: number;
  };
  // Abas do dashboard: cada aba tem nome e cor de fundo do "chip" do nome. Os
  // widgets são associados por `WidgetSettings.tab` (id). Ausente/vazio = uma tela
  // única (todos os widgets numa aba padrão implícita).
  tabs?: {
    id: string;
    name: string;
    color?: string;
    // v1.21 (02/10/2026): título-CONCLUSÃO da aba (a frase que o slide
    // defende, no topo do esqueleto de slide) e o kicker próprio da aba
    // (substitui o `slide.kicker` do dashboard). Ausentes = sem título/kicker.
    headline?: string;
    kicker?: string;
    // v1.21: false = esta aba NÃO leva o esqueleto de slide (capa, divisória).
    frame?: boolean;
    // v1.20 (02/10/2026): fundo PRÓPRIO da aba (ex.: capa escura num deck
    // claro). Mesma forma de `background`; ausente = o do dashboard.
    background?: {
      mode: "solid" | "gradient";
      color?: string;
      from?: string;
      to?: string;
      angle?: number;
    };
  }[];
  // Conectores entre widgets (linhas retas/curvas estilo n8n). Ver Connector.
  connectors?: Connector[];
  // Marcador de PRESET (20/07/2026): identifica um dashboard gerado por preset
  // (lib/presets/definitions.ts) para o aplicador atualizar em vez de duplicar.
  // Gravado/gerido só por applyPreset (app/(app)/dashboards/actions.ts).
  preset?: { key: string; version: number };
  // Escopo de BASES do board (23/07/2026, menu ⋮ → "Bases"): keys de
  // fontes/sub-fontes que este dashboard/kanban usa. Ausente/vazio = todas.
  // É o catálogo EFETIVO do board: recorta as ofertas dos pickers E o universo
  // dos widgets em "todas as bases". Fontes já referenciadas por widgets
  // existentes nunca são removidas do catálogo efetivo
  // (lib/config/source-scope.ts — applySourceScope mantém referenciadas +
  // pais de subs mantidas), então config antiga não quebra.
  sourceScope?: { keys: SourceKey[] };
}

export interface WidgetConfig {
  source: "records";
  // Fase 8: fontes selecionadas (vazio/ausente = todas) e modo "quebrar por fonte".
  sources?: SourceKey[];
  splitBySource?: boolean;
  dimensions: Dimension[];
  metrics: Metric[];
  filters: WidgetFilter[];
  visual_type: VisualType;
  settings?: WidgetSettings;
}

// Resultado do widget "Métrica calculada" (RSC → client): valor + moeda do
// resultado quando aponta p/ um campo 'calculado_agg' com moeda — automática
// (preservada dos operandos; misturou → BRL) ou fixa (null = número puro).
export interface CalcWidgetResult {
  value: number | null;
  currency?: string | null;
  // Resultado textual (SE(...) que devolve string/booleano) — usado pela Nota
  // (v1.4). Presente só quando value é null e a fórmula produziu texto.
  text?: string;
}

export interface KpiResult {
  mode: "meta" | "ratio" | "data_atual";
  label: string;
  realizado?: number;
  meta?: number | null;
  pct?: number | null;
  falta?: number | null;
  value?: number | null;
  // Textos já formatados quando o KPI é monetário (honram a config de moeda do
  // KPI). Ausentes = número puro (fmt) no cliente. Meta/falta são sempre R$.
  realizadoText?: string;
  metaText?: string;
  faltaText?: string;
  valueText?: string;
  // Valor do período de comparação (modo ratio; settings.comparison ativa).
  // Meta não compara — a meta já é a referência do card.
  cmpValue?: number | null;
}

export interface GridPosition {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Widget {
  id: string;
  dashboard_id: string;
  title: string | null;
  visual_type: VisualType;
  source: string;
  sources?: SourceKey[];
  split_by_source?: boolean;
  dimensions: Dimension[];
  metrics: Metric[];
  filters: WidgetFilter[];
  settings?: WidgetSettings;
  grid_position: GridPosition | Record<string, never>;
  sort_order: number;
}

export interface Dashboard {
  id: string;
  name: string;
  owner_user_id: string | null;
  visible_to_roles: string[];
  is_shared: boolean;
}

// Uma linha de WidgetData: chaves dim_1.., metric_1.. + um mapa opcional de
// detalhamento monetário por métrica (`__money`), anexado pelo engine para as
// métricas monetárias. `metric_<n>` continua NUMÉRICO (valor a plotar); a moeda /
// modos de exibição saem de `__money[metricKey]`. JSON puro (server→client).
export interface WidgetRow {
  [key: string]: unknown;
  __money?: Record<string, MoneyBreakdown>;
  // Valor do período de comparação por métrica (`metric_<n>` → número a
  // comparar, na MESMA escala do valor plotado da métrica; monetárias usam a
  // decisão de moeda da série principal). null = grupo sem valor comparável.
  // Ausente = comparação desligada/indisponível. Ver lib/widgets/comparison.ts.
  __cmp?: Record<string, number | null>;
  // Basis das métricas calculadas de agregados desta linha (grupo): chave
  // 'sum:<field>'|'count:<field>'|'count:*' → valor (número, ou MoneyBreakdown
  // p/ operando monetário). Subtotais/Total geral fundem as basis das linhas e
  // reavaliam a fórmula (lib/widgets/calc-metrics).
  __calcOps?: Record<string, number | null | MoneyBreakdown>;
  // Basis POR MÉTRICA (18/07/2026): métricas calculadas com fontes próprias
  // (Metric.sources) gravam a basis aqui, chaveada por `metric_<n>` — o
  // universo delas difere do da linha e a basis compartilhada (__calcOps)
  // colidiria em operandos comuns (ex.: 'count:*'). Renderizadores leem
  // `__calcOpsBy?.[key] ?? __calcOps` (fallback = comportamento clássico).
  __calcOpsBy?: Record<
    string,
    Record<string, number | null | MoneyBreakdown>
  >;
  // Meta do bucket (linha de meta, settings.goalLine): valor da meta do mês
  // desta linha (modo pace = ideal acumulada até o dia útil de corte). null =
  // sem meta cadastrada p/ o mês; ausente = goalLine desligada/inaplicável.
  __goal?: number | null;
}

/** Resultado já pronto para os charts. */
export interface WidgetData {
  rows: WidgetRow[]; // chaves dim_1.., metric_1..
  dimensions: { key: string; label: string }[];
  // `isMoney` marca as métricas monetárias (têm `__money` nas linhas). `calc`
  // marca as métricas calculadas de agregados: a fórmula reavalia célula/
  // subtotal a partir de `__calcOps` (evalCalcMoney). `mode`/`fixedRate` regem a
  // moeda ('auto' preserva a dos operandos; 'fixed' converte p/ `currency`);
  // `currency` é a moeda fixa (null = automática/número).
  metrics: {
    key: string;
    label: string;
    isMoney?: boolean;
    // Exibição percentual (15/07/2026): carimbo do engine — a métrica exibe
    // ×100 + "%" (campo percentual agregado por sum/avg, ou calc percentual).
    // Contagens nunca recebem o carimbo. Poupa o chart de precisar de fieldDefs.
    percent?: boolean;
    calc?: {
      formula: Formula;
      currency?: string | null;
      allowNegative?: boolean;
      mode?: "none" | "auto" | "fixed";
      fixedRate?: number | null;
    };
  }[];
  kpi?: KpiResult; // preenchido só quando o KPI tem settings (meta/razão)
  // Modos novos do Card (lib/widgets/card.ts): "record"/"formula" trazem o
  // texto pronto; "topn"/"list" usam as próprias rows (rótulo + métrica) já
  // ordenadas/cortadas no servidor. No modo formula com comparação ativa,
  // value/cmpValue alimentam o VariationBadge (cmpValueText = valor comparado
  // formatado p/ showBaseValue; currency = moeda do resultado p/ o fmtAbs).
  card?: {
    mode: CardMode;
    valueText?: string;
    subText?: string;
    value?: number | null;
    cmpValue?: number | null;
    cmpValueText?: string;
    currency?: string | null;
  };
  // Comparação com período anterior ATIVA neste resultado: range consultado +
  // rótulo pronto ("vs. período anterior") + a config de exibição. Ausente =
  // sem comparação (desligada, "todo o período" ou base indisponível) — os
  // renderizadores ocultam a variação.
  comparison?: {
    base: ComparisonBase;
    from: string;
    to: string;
    label: string;
    settings: ComparisonSettings;
  };
  // Linha de meta ATIVA neste resultado (settings.goalLine): metadado de
  // exibição — os valores por bucket estão em WidgetRow.__goal. `money` marca
  // meta monetária (formata R$ no tooltip/legenda).
  goalLine?: {
    label: string;
    mode: "monthly" | "pace";
    color?: string;
    money?: boolean;
  };
  // Pernas de sub-base APRESENTADAS como séries (24/07/2026): presente só
  // quando o branch multi-perna emitiu a Base como dimensão líder (modos
  // "stacked"/"grouped" de WidgetSettings.subSeriesMode) — o gráfico pivota
  // dim_1 em séries (lib/widgets/sub-series.ts). Modo "total" nunca o emite
  // (as pernas já saem fundidas, sem dimensão "Base").
  subSeries?: { mode: "stacked" | "grouped" };
  // Alinhamento por dia útil ATIVO neste resultado (businessDayAlign): N é o
  // dia útil de CORTE das pernas mensais — único, compartilhado por todos os
  // meses comparados (o mesmo N da goalLine "pace"). `date` é o dia (ISO
  // YYYY-MM-DD) da referência que gerou o N. Metadado de exibição (badge
  // "Nº dia útil" no card); ausente = align inativo ou N < 1.
  businessDayRef?: {
    n: number;
    reference: "today" | "period_end";
    date: string;
  };
  // Erro ao computar o widget (RPC/consulta): rows/dimensions/metrics vêm
  // vazios e o card exibe o estado de erro em vez de ficar em branco.
  error?: string;
}
