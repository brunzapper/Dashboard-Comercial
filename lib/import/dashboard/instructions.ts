// Versão: 1.16 | Data: 11/10/2026
// v1.16 (11/10/2026): SPEC do "Tem tarefa" com vários estados (`task:<estado>+<estado>`).
// v1.15 (10/10/2026): filtro "Tem tarefa" (`task:`) na seção Filtros — estados
//   e teto derivados de lib/tasks/task-filter.ts.
// v1.14 (02/10/2026): (a) seção "mapas" — os NÓS da Tree (indicador,
//   Multi-fatores, ritual, anotação) entram no contrato, com as linhas do
//   cartão (payload.rows) derivadas de INDICATOR_ROW_LABELS e a cadência de
//   RITUAL_CADENCE_LABELS; (b) o SPEC ganha MARCADORES de tópico
//   (`@@topic:<chave>@@`, lib/ai/topics/split.ts) e os blocos de settings saem
//   AGRUPADOS por tópico (WIDGET_SETTINGS_TOPIC/DASHBOARD_SETTINGS_TOPIC de
//   topics.ts). O texto é o mesmo para a IA externa (marcadores removidos); a
//   interna recebe só os tópicos que o roteador escolher; (c) o modelo da Base
//   manual vira seção própria ("BASE MANUAL — …"), para poder ficar de fora
//   quando o pedido não a usa.
// Versão: 1.13 | Data: 18/09/2026
// v1.13 (18/09/2026): a seção de FAMÍLIAS ganha as duas frases que faltavam —
//   o valor de um filtro de coordenada é a CHAVE do membro (rótulo passa na
//   validação e não casa com nada), e conferir "reparte_por" ANTES de escolher
//   o eixo, porque um widget cujas métricas não se repartem por ele não fica só
//   com "—": fica VAZIO (num eixo de família nenhuma consulta de registros
//   roda). Prosa nova, sem enum novo: as contagens do §16.2 não mudam.
// Versão: 1.12 | Data: 17/09/2026
// v1.12 (17/09/2026): o SPEC passa a dizer que os VALORES da Base manual estão
//   no modelo (manual_lancamentos) e ganha a seção "Base manual e PERÍODO" — a
//   regra que mais confunde uma IA, porque toda Base tem campo de data e esta
//   não tem nenhum: ela casa com o INTERVALO do dashboard, não com uma coluna.
//   Prosa nova, sem enum novo: as contagens do §16.2 não mudam.
// Versão: 1.11 | Data: 17/09/2026
// v1.11 (17/09/2026): BASE MANUAL (0142) no SPEC — o operando de fórmula
//   [manual:<chave>] (com a semântica que o distingue da meta: soma no
//   subtotal, recorte DO GRUPO, onde degrada) e a métrica DIRETA
//   "field": "manual:<chave>". As chaves chegam no modelo (`manual_series`,
//   import-prompt-actions v1.3). Prosa nova, sem enum novo: as contagens
//   `**Label (N)**` do §16.2 não mudam.
// Versão: 1.10 | Data: 12/08/2026
// v1.10 (12/08/2026): Semana Fechada — regra do snap trocada da maioria
//   (4+ dias) pela EXPANSÃO: o período cobre toda semana que ele toca,
//   inteira (closed-week.ts v1.1); só o texto da seção Dimensões muda.
// v1.9 (07/08/2026): dimensão condicional — a seção Dimensões documenta
//   `dimensions[].case_formula_text` (expressão SE/E/OU que reclassifica os
//   valores em rótulos; multi-campo permitido; proibições e o preserva-cru
//   do SE sem "senão"). Ponto MANUAL como o closedWeek: chave de DIMENSÃO,
//   fora dos dicionários de settings-docs; validador aceita texto OU tokens
//   (round-trip do export) e remove incompatibilidades com aviso.
// v1.8 (03/08/2026): Semana Fechada — a seção Dimensões documenta
//   `dimensions[].closedWeek` ("seg_dom" | "sab_sex", só week_year/week_month;
//   regra da maioria, weekMode efetivo "full"). Ponto MANUAL: closedWeek é
//   chave de DIMENSÃO (fora dos dicionários de settings-docs); o validador a
//   aceita/remove com aviso desde a mesma entrega (validate.ts v1.5).
// v1.7 (31/07/2026): filtros sobre relações por NOME — a seção Filtros e a
//   regra 6 documentam que responsible_id/operation_id aceitam o nome exato do
//   cadastro como "value" (o engine resolve nome→id em runtime); nunca
//   inventar UUID.
// v1.6 (25/07/2026): grade fina (espaço de grid v2) — regra 8 documenta as
//   DUAS escalas: JSON sem canvas.gridVersion segue na clássica de 12 colunas
//   (convertida ao aplicar); ESTADO ATUAL carimbado (gridVersion 2) usa a
//   grade fina de 120 colunas e o delta deve manter a MESMA escala.
// v1.5 (25/07/2026): SPEC DERIVADO do código — enums interpolados das
//   constantes de runtime (VISUAL_TYPE_LABELS, AGG_LABELS, DATE_TRANSFORMS,
//   FILTER_OPS, PERIOD_PRESETS, PALETTES, DATA_TYPE_LABELS, DATE_TOKENS,
//   FormulaFuncName) e settings/appearance renderizados dos dicionários
//   EXAUSTIVOS de settings-docs.ts (chave nova no tipo sem entrada lá quebra o
//   typecheck). Fim da sincronia manual: feature nova do construtor se
//   documenta no DICIONÁRIO, nunca em prosa duplicada aqui. Guarda:
//   instructions.test.ts (enums presentes + dicionários renderizados + exemplo
//   validado pelo validador real). Corrige de quebra as mentiras acumuladas:
//   coexistSubSources é ARRAY de keys (não booleano), "table.groupBy" vive em
//   appearance.table (a chave raiz "table" não existe e era inerte) e as
//   chaves antes ausentes (gridLines, categoryOrder/Sort, seriesAxis,
//   table.*, fonts, background, fontScale…) agora são geráveis. As novidades
//   da v1.4 (linha_divisoria, barFillPct/chartInset/filter, dataLabels da
//   barra horizontal) entram DERIVADAS: enum via interpolação e chaves novas
//   nos dicionários.
// v1.4 (25/07/2026): novo tipo linha_divisoria (a Forma "linha" virou widget
//   próprio); appearance ganha barFillPct/chartInset (gráficos) e filter
//   (fundo/borda/abinha dos widgets de filtro); comentário de dataLabels
//   documenta a semântica da barra horizontal ("top" = Fora + auto-flip do
//   "inside").
// v1.3 (24/07/2026): bloco "appearance" corrigido/alinhado a AppearanceSettings
//   (removido o sub-objeto "chart"; enabled→show; chaves de COR documentadas —
//   a IA não sabia editar cores porque as chaves nunca eram mencionadas).
// v1.2 (23/07/2026): regras 12-14 (eixo de tempo sem dateAgg; resultCurrency
//   só p/ converter; reuso de Sub-bases existentes + escopo @sub ↔ sources).
// v1.1 (23/07/2026): multi-Base — envelope com `bases: []`, seções "MODELO
//   DAS BASES"/"AMOSTRAS (por Base)" e regra semântica de dashboards
//   multi-Base.
// Manual de instruções COPIADO para o clipboard no modo "Importar dashboard
// via JSON (IA)": especificação completa do formato + regras semânticas
// condensadas + exemplo. O chamador (import-prompt-actions) injeta o MODELO DA
// BASE selecionada e a AMOSTRA de registros; a variante "completo" anexa o
// manual de construção de dashboards inteiro (docs/) para IAs menos capazes.
import { DATA_TYPE_LABELS } from "@/lib/records/types";
import { DATE_TRANSFORMS } from "@/lib/widgets/fields";
import { FILTER_OPS } from "@/lib/widgets/filter-ops";
import { PALETTES } from "@/lib/widgets/palettes";
import { DATE_TOKENS } from "@/lib/widgets/period";
import { MAX_OR_ALTERNATIVES } from "@/lib/widgets/or-filter";
import {
  AGG_LABELS,
  TRANSFORM_LABELS,
  VISUAL_TYPE_LABELS,
  type VisualType,
} from "@/lib/widgets/types";
import {
  DASHBOARD_SETTINGS_DOC,
  WIDGET_SETTINGS_DOC,
  enumKeys,
  enumKeysLabeled,
  formulaFuncsIn,
  renderDocBlock,
} from "./settings-docs";
import {
  DASHBOARD_SETTINGS_TOPIC,
  DASHBOARD_TOPICS,
  WIDGET_SETTINGS_TOPIC,
} from "./topics";
import { topicMarker } from "@/lib/ai/topics/split";
import {
  INDICATOR_ROW_LABELS,
  PLAN_FIELDS,
} from "@/lib/tree/payload";
import { CHILDREN_OPS } from "@/lib/indicators/model";
import { RITUAL_CADENCE_LABELS } from "@/lib/rituals/cadence";
import {
  MAX_TASK_FILTER_DAYS,
  TASK_FILTER_STATUS_LABELS,
  TASK_FILTER_STATUSES,
} from "@/lib/tasks/task-filter";
import {
  MAX_NEW_MAP_NODES,
  TREE_MAP_NODE_KINDS,
  TREE_NOTE_STATUSES,
} from "./tree-maps";

export interface ImportPromptParts {
  basesLabel: string; // ex.: 'Leads do Bitrix ("leads"), Deals do Bitrix ("deals")'
  baseModelJson: string; // JSON do modelo das Bases (campos/tipos/opções/subs/conexões)
  // v1.14: Base manual (dados, famílias, lançamentos) em seção PRÓPRIA — vazio
  // = org sem Base manual (sem seção).
  manualModelJson?: string;
  sampleJson: string; // JSON das amostras (por Base; ~20 linhas com cobertura cada)
  sampleNote: string; // observações das amostras (colunas sem dado etc.)
  manual?: string; // variante "completo": manual de construção inteiro
}

// Tipos de widget que consultam DADOS (dimensions/metrics/filters). O
// `satisfies` garante que só contém tipos existentes (remoção no union quebra
// aqui); tipo NOVO de dados precisa ser acrescentado à mão.
const DATA_VISUAL_TYPES = [
  "tabela",
  "barra",
  "barra_horizontal",
  "linha",
  "pizza",
  "funil",
  "kpi",
  "calculado",
] as const satisfies readonly VisualType[];

const transformList = DATE_TRANSFORMS.filter((t) => t !== "none")
  .map((t) => `${t} (${TRANSFORM_LABELS[t].toLowerCase()})`)
  .join(", ");

const filterOpList = FILTER_OPS.map((o) => `${o.op} (${o.label})`).join(" | ");

const paletteList = Object.entries(PALETTES)
  .map(([k, v]) => `${k} (${v.label})`)
  .join(" | ");

/**
 * v1.14 (02/10/2026): renderiza um dicionário de settings AGRUPADO por tópico
 * — cada grupo precedido do marcador dele (lib/ai/topics/split.ts). A IA
 * externa vê as mesmas linhas (marcadores removidos); a interna, só os grupos
 * dos tópicos escolhidos. Termina devolvendo o texto ao tópico `returnTo`.
 */
function renderDocBlockByTopic<K extends string>(
  doc: Record<K, string | null>,
  topicOf: Record<K, string>,
  returnTo = "nucleo"
): string {
  const order = ["core", ...DASHBOARD_TOPICS.map((t) => t.key)];
  const groups = new Map<string, Record<string, string | null>>();
  for (const k of Object.keys(doc) as K[]) {
    const t = topicOf[k];
    if (!groups.has(t)) groups.set(t, {});
    (groups.get(t) as Record<string, string | null>)[k] = doc[k];
  }
  const out: string[] = [];
  for (const t of order) {
    const g = groups.get(t);
    if (!g || !Object.values(g).some((v) => v != null)) continue;
    out.push(topicMarker(t === "core" ? returnTo : t));
    out.push(renderDocBlock(g));
  }
  out.push(topicMarker(returnTo));
  return out.join("\n");
}

const indicatorRowList = Object.entries(INDICATOR_ROW_LABELS)
  .map(([k, l]) => `"${k}" (${l})`)
  .join(", ");

// v1.14: os NÓS da Tree. Derivado dos enums reais (lib/tree/payload.ts,
// lib/rituals/cadence.ts, lib/indicators/model.ts, tree-maps.ts).
const TREE_MAPS_SPEC = String.raw`### "mapas" — nós da Tree (indicadores, Multi-fatores, rituais, anotações)

Um widget "tree" no modo "livre" DESENHA um mapa ("settings.tree.mapKey"); os
NÓS moram no MAPA, não no widget — tudo que aparece DENTRO dos cartões (as
linhas Meta/Realizado/Projetado, a fonte do realizado, os fatores de um plano,
a cadência de um ritual) é do nó. No ESTADO ATUAL eles vêm em "mapas":

"mapas": [ { "mapKey": "metas_4t26", "nodes": [
  { "key": "mrr_inbound", "parentKey": "mrr_total", "kind": "indicator", "label": "MRR novo inbound",
    "payload": { "indicator": "mrr_inbound", "tag": "N1", "childrenOp": "×",
      "rows": [ { "kind": "composicao" }, { "kind": "meta" }, { "kind": "realizado" },
                { "kind": "projetado" }, { "kind": "atingimento", "hidden": true } ] } }
] } ]

- "kind": ${TREE_MAP_NODE_KINDS.join(" | ")} (anotação | indicador | Multi-fatores | ritual).
- EDITAR um nó: "mapKey" + a "key" do nó + SÓ o que muda (delta, como nos
  widgets) — o resto do nó é preservado pelo servidor.
- LINHAS DO CARTÃO de um indicador: "payload.rows", kinds ${indicatorRowList}.
  "hidden": true OCULTA a linha, "hidden": false a mostra, "label" troca o
  rótulo curto. Mande só as linhas que mudam — ex.: ocultar o Realizado de um
  nó = { "key": "<key>", "payload": { "rows": [ { "kind": "realizado", "hidden": true } ] } }.
  Para "todos os cartões", repita o delta para CADA nó "indicator" de cada mapa.
  Mandar as ${String(Object.keys(INDICATOR_ROW_LABELS).length)} linhas define também a ORDEM.
- payload de "indicator": "indicator" (chave de goal_metrics), "tag" (etiqueta
  livre, ex. "N1"), "responsible" (nome — meta/realizado de UMA pessoa),
  "childrenOp" (${CHILDREN_OPS.join(" ")} — como os filhos compõem o projetado),
  "projectFrom" ("meta" | "realizado"), "hint" (frase sob o rótulo),
  "unitInCell" (false omite a unidade), "realized" (fonte própria do realizado
  — COPIE do estado se precisar mantê-la; não invente tokens).
- payload de "plan" (Multi-fatores): "factors": [ { "title": "…", "text": "…" } ]
  (molde clássico: ${PLAN_FIELDS.map(([, l]) => l).join(", ")}), "responsible",
  "indicators": [chaves], "hideSteps".
- payload de "ritual": "schedule": { "cadence": ${Object.keys(RITUAL_CADENCE_LABELS).join(" | ")},
  "anchor": "AAAA-MM-DD", "weekday"/"weekdays" (0=dom … 6=sáb), "monthDay"
  (1–31 | "ultimo_util"), "everyDays", "until" }, "responsible", "reading",
  "auto", "lookahead" (1–5).
- anotação ("note"): "label", "body", "status" (${TREE_NOTE_STATUSES.join(" | ")}),
  "goal" (true = Resultado esperado), "dueDate" (AAAA-MM-DD).
- CRIAR: "key" nova + "kind" + "label" + "parentKey" (key de nó existente ou
  novo desta resposta; ausente = raiz) + o "payload" completo. Até
  ${String(MAX_NEW_MAP_NODES)} nós novos por resposta.
- Re-pendurar: troque "parentKey". Trocar o "kind" não é possível. Você NÃO
  exclui nós (omitir não apaga).
- Pedido só sobre nós: responda com "mapas" e "widgets": [] — é válido.`;

// Exemplo mínimo do SPEC — exportado para o teste de paridade VALIDÁ-LO com o
// validador real (instructions.test.ts): se o validador evoluir e o exemplo
// ficar inválido, o CI acusa.
export const SPEC_EXAMPLE = String.raw`{
  "formato": "dashboard-import", "versao": 1,
  "chave": "comercial_mes", "bases": ["deals", "leads"],
  "dashboard": {
    "name": "Comercial — Mês",
    "visible_to_roles": ["admin", "gestor"],
    "settings": {
      "tabs": [{ "id": "geral", "name": "Visão geral" }],
      "periodBar": { "enabled": true, "defaultPreset": "este_mes", "field": "closed_at",
                     "fieldBySource": { "deals": "closed_at", "leads": "source_created_at" } },
      "canvas": { "cols": 12, "rowHeight": 30 }
    }
  },
  "widgets": [
    { "key": "kpi_mrr", "title": "MRR do mês", "visual_type": "kpi",
      "sources": ["deals"], "dimensions": [],
      "metrics": [{ "field": "mrr", "agg": "sum", "label": "MRR" }],
      "filters": [{ "field": "closed", "op": "eq", "value": true }],
      "grid_position": { "x": 0, "y": 0, "w": 4, "h": 4 },
      "settings": { "tab": "geral",
        "comparison": { "enabled": true, "base": "previous_period", "format": "pct" } } },
    { "key": "conv", "title": "Conversão lead → negócio", "visual_type": "calculado",
      "dimensions": [], "metrics": [
        { "formula_text": "[agg:count:*@deals] / [agg:count:*@leads]",
          "resultPercent": true, "label": "Conversão" } ],
      "filters": [], "grid_position": { "x": 4, "y": 0, "w": 4, "h": 4 },
      "settings": { "tab": "geral" } },
    { "key": "mrr_mensal", "title": "MRR por mês", "visual_type": "barra",
      "sources": ["deals"],
      "dimensions": [{ "field": "closed_at", "transform": "month_year" }],
      "metrics": [{ "field": "mrr", "agg": "sum" }], "filters": [],
      "grid_position": { "x": 0, "y": 4, "w": 8, "h": 8 },
      "settings": { "tab": "geral",
        "periodWindow": { "options": ["3m","6m","12m"], "default": "6m" },
        "goalLine": { "enabled": true, "metric": "mrr", "mode": "pace" },
        "appearance": { "seriesColors": { "metric_1": "#16a34a" },
                        "dataLabels": { "show": true, "format": "value" } } } }
  ]
}`;

const SPEC = String.raw`
# Tarefa

Você vai GERAR UM JSON que, importado no sistema "Dashboard Comercial", vira um
dashboard completo: abas, widgets (gráficos, tabelas, cards, fórmulas), campos
calculados e Sub-bases necessárias. O usuário vai te descrever o dashboard que
quer; você responde com O JSON e nada mais.

## Contrato de saída (obrigatório)

- Responda com UM ÚNICO bloco de código JSON válido (sem comentários, sem
  vírgulas sobrando, sem texto fora do bloco).
- Use EXATAMENTE as chaves e enums desta especificação. Chaves/valores fora
  dela são rejeitados pelo validador com mensagens de erro — se o usuário te
  trouxer erros, corrija o JSON e devolva-o inteiro de novo.
- Strings de rótulo/título em português.

## Envelope

{
  "formato": "dashboard-import",
  "versao": 1,
  "chave": "meu_dashboard",            // slug estável; REIMPORTAR a mesma chave ATUALIZA o dashboard
  "bases": ["<keys das Bases>"],       // as Bases usadas (do MODELO DAS BASES abaixo; "base" singular também é aceito)
  "dashboard": {
    "name": "Nome do dashboard",
    "visible_to_roles": ["admin","gestor","vendedor"],   // vazio/ausente = pessoal
    "settings": { ... }                                   // ver "Settings do dashboard"
  },
  "fields": [ ... ],                   // opcional: campos personalizados a criar
  "subSources": [ ... ],               // opcional: Sub-bases a criar
  "correspondences": [ ... ],          // opcional: campos unificados a criar
  "widgets": [ ... ]                   // obrigatório: pelo menos 1
}

## Referências de campo (refs) — usadas em dimensões, métricas, filtros

- Coluna do núcleo: o nome cru (ex.: "stage", "value", "mrr", "closed_at",
  "responsible_id", "pipeline", "channel", "sale_type", "title", "closed",
  "opened_at", "source_created_at", "lead_time_days", "currency").
- Campo personalizado: "custom:<field_key>" (existente no MODELO DA BASE ou
  declarado em "fields").
- Campo unificado: "unified:<key>" (existente ou declarado em "correspondences").
- Campo do registro casado de outra Base: "match:<base>:<ref>".
- Datas em FILTROS aceitam tokens dinâmicos: ${DATE_TOKENS.map(
  (t) => `"${t}"`
).join(", ")}.

## Settings do dashboard

"settings": {
${renderDocBlockByTopic(DASHBOARD_SETTINGS_DOC, DASHBOARD_SETTINGS_TOPIC)}
}
${topicMarker("dashboard_geral")}

REGRA IMPORTANTE: em dashboard multi-Base, configure "fieldBySource" para cada
Base filtrar pela SUA coluna de data (ex.: negócios por "closed_at", leads por
"source_created_at") — sem isso, registros sem a data primária somem.
${topicMarker("core")}

## "fields" — campos personalizados a criar

{
  "field_key": "ticket_medio",         // slug único (minúsculas/underscore)
  "label": "Ticket médio",
  "data_type": "${Object.keys(DATA_TYPE_LABELS).join("|")}",
  "options": ["A","B"],                // só p/ selecao
  "applies_to": ["<record_type>"],     // ausente = todas as Bases
  "is_local": true,
  "formula_text": "..."                // OBRIGATÓRIA p/ calculado/calculado_agg
}

- "calculado" = fórmula POR REGISTRO (enxerga um registro só): operandos são os
  campos do registro ([Valor], [custom:desconto], [match:leads:source_created_at],
  [Data atual]); SEM agregações/SOMASE. Datas: [data] - [data] = dias.
- "calculado_agg" = fórmula de TOTAIS (avaliada por grupo/subtotal/total do
  widget): operandos são agregados — [Contagem de registros], [Σ Valor],
  [Média Valor], [Contagem de <Campo>] (= registros com o campo preenchido) —
  cada um aceitando escopo de Base com "@": [agg:count:*@leads]. Aceita
  ${formulaFuncsIn("cond_agg").join("/")},
  ${formulaFuncsIn("logica").join("/")},
  ${formulaFuncsIn("pura").join("/")},
  ${formulaFuncsIn("comparacao").join("/")} (comparação com período anterior;
  VARPCT já sai ×100). Campo cru SÓ dentro de SOMASE/CONT.SE/MÉDIASE.
  Aceita também o VALOR DA META cadastrada: [Meta: <rótulo>] ou
  [meta:<chave>] (chaves em goal_metrics do modelo) — meta GLOBAL do período
  da consulta (mensal quando o período cabe num mês; senão anual do ano
  inicial; "todo período" = mês corrente); meta não cadastrada exibe "—".
  Ex.: [agg:sum:value] / [meta:mrr] = fração da meta atingida.
  E os NÚMEROS DIGITADOS da Base manual: [manual:<chave>] (chaves em
  manual_series do modelo) — soma dos lançamentos que caem no recorte DO
  GRUPO (numa tabela por mês, cada linha usa o número do seu mês) e que SOMA
  em subtotais e no Total geral, ao contrário da meta. Grupo sem lançamento
  vale 0. Exibe "—" quando a dimensão não é data/responsável/operação, no modo
  "lista de registros" e em "Agrupar período"; como a meta, não entra em
  SOMASE/CONT.SE/MÉDIASE. Ex.: [agg:count:*] / [manual:emails_replied].
  Os VALORES estão no modelo, em "manual_lancamentos" — use-os para decidir se
  a conta faz sentido (ordem de grandeza, meses cobertos), nunca para gravar
  número nenhum no JSON: o widget lê a Base manual em tempo real.
- Sintaxe: operandos entre colchetes [Rótulo] ou [ref] (ex.: [custom:forecast],
  [agg:sum:value], [agg:count:*@leads]); argumentos separados por ";" (vírgula
  é decimal: 1,5); texto "entre aspas"; comparadores = <> < > <= >=.
- Se em dúvida entre rótulo e ref, USE A REF CRUA entre colchetes — sempre
  resolve. Refs agregadas: agg:sum:<campo>, agg:avg:<campo>, agg:count:<campo>,
  agg:count:* (contagem de registros), com sufixo @<baseKey> opcional; meta:
  meta:<chave>.

## "subSources" — Sub-bases a criar

Uma Sub-base = as linhas da Base-mãe recortadas por um filtro fixo, com campo
de data próprio (essencial p/ métricas tipo "reuniões"):

{
  "key": "reunioes",
  "parent_key": "<key de Base raiz>",
  "label": "Reuniões",
  "default_period_field": "custom:data_reuniao",  // coluna core de data OU custom:<key> tipo data
  "filter": [ { "field": "custom:data_reuniao", "op": "not_null" } ],
  "ignore_period": true                // opcional: a Sub-base NÃO respeita o filtro de período do dashboard (linhas sempre em "todo período" — ex.: "todos os ativos hoje")
}

As condições de "filter" valem TODAS juntas (E). Para "uma OU outra", use um
grupo "@or" — a linha passa quando casa PELO MENOS UMA alternativa, e o grupo
continua em E com as demais condições (um nível só; até ${MAX_OR_ALTERNATIVES} alternativas):

  "filter": [
    { "field": "custom:fonte", "op": "in", "value": ["Site", "Indicação"] },
    { "field": "@or", "op": "or", "value": [
      { "field": "custom:aceito_vendas", "op": "eq", "value": "Sim" },
      { "field": "stage", "op": "eq", "value": "Lead Qualificado" }
    ] }
  ]

## "correspondences" — campos unificados a criar

Ligam colunas equivalentes de Bases diferentes numa coluna só ("unified:<key>"):

{ "key": "fonte_unificada", "label": "Fonte", "data_type": "texto",
  "members": [ { "source_key": "leads", "field_ref": "custom:fonte" },
               { "source_key": "deals", "field_ref": "custom:fonte" } ] }

## "widgets"

{
  "key": "mrr_mes",                    // slug ESTÁVEL (identidade no reimporte)
  "title": "MRR do mês",
  "visual_type": "barra",              // ver lista completa abaixo
  "sources": ["deals"],                // ausente/vazio = TODAS as Bases
  "split_by_source": false,            // true = uma série por Base
  "dimensions": [ { "field": "closed_at", "transform": "month_year", "label": "Mês" } ],
  "metrics":    [ { "field": "mrr", "agg": "sum", "label": "MRR" } ],
  "filters":    [ { "field": "stage", "op": "eq", "value": "Ganhou" } ],
  "grid_position": { "x": 0, "y": 0, "w": 6, "h": 8 },
  "settings": { ... }                  // ver "Settings do widget"
}

### visual_type (todos): ${enumKeysLabeled(VISUAL_TYPE_LABELS)}.
Tipos de DADOS (usam dimensions/metrics/filters): ${DATA_VISUAL_TYPES.join(
  ", "
)}.
"linha_divisoria" é uma linha livre de separação (a antiga Forma "linha",
promovida a tipo próprio).

### Dimensões
- "transform" (só campo de data): ${transformList}.
  Só p/ week_month: "weekMode": "restricted" (recorta na virada do mês) |
  "full" (semana cheia seg→dom).
- Só p/ week_year/week_month: "closedWeek": "seg_dom" | "sab_sex" — Semana
  Fechada: o período da consulta expande p/ semanas COMPLETAS nas bordas
  (TODA semana que o período toca entra inteira — o início abre p/ trás e o
  fim p/ frente; semanas de borda aparecem nos dois períodos vizinhos); com
  week_month o weekMode passa a valer como "full". Omitir = desligada.
- NÃO inclua "dateAgg" aqui (ver regra semântica 12 — só em lista de registros).
- "case_formula_text" (opcional, só widget AGREGADO): expressão SE/E/OU que
  RECLASSIFICA os valores da dimensão em rótulos e agrupa por eles — ex.:
  'SE([Fruta] = "Mamão"; "Doce"; SE(OU([Fruta] = "Pera"; [Fruta] = "Maçã");
  "Dura"; "Outros"))'. SE sem "senão" preserva o valor original do "field".
  Pode combinar OUTROS campos do registro (E/OU entre campos); "field" segue
  sendo o campo PRINCIPAL da dimensão. Proibido com "transform"/"dateAgg",
  em campo de data/relação e com refs de data/relação na expressão
  (removida com aviso).
- Gráficos usam a 1ª dimensão como eixo; tabela agregada aceita várias.

### Métricas
- "agg": ${enumKeys(AGG_LABELS)}. "field": "*" = contagem de registros
  (agg count). count de um campo = registros com o campo PREENCHIDO.
- Métrica da BASE MANUAL: "field": "manual:<chave>" (chaves em manual_series do
  modelo), SEM "agg" — o valor já é a soma dos lançamentos do recorte. O prefixo
  "manual:" vale SÓ como métrica: nunca como dimensão, filtro ou coluna. (Quem
  é dimensão e filtro é "manualdim:" — outro prefixo, ver abaixo.)
- Métrica de FÓRMULA própria: use "formula_text" (contexto de totais — mesmas
  regras do calculado_agg) + opcionais "resultPercent": true (exibe ×100 + "%")
  ou "resultCurrency": "BRL". Ex.: taxa de conversão entre Bases:
  { "formula_text": "[agg:count:*@deals] / [agg:count:*@leads]", "resultPercent": true }
- "sources" NA MÉTRICA = a métrica agrega sobre essas Bases (pode ser diferente
  das Bases do widget; os grupos/linhas continuam vindo das Bases do widget).
- "percent": true só ANEXA "%" (não multiplica ×100).

### Famílias da Base manual: repartir o MESMO número
- Uma FAMÍLIA é uma maneira de dividir um número digitado. "Total de interações:
  1000", "dessas, 500 por ligação e 500 por e-mail" e "200 do Paulo, 400 da
  Gabriella, 350 da Daniela e 50 sem responsável direto" são TRÊS LEITURAS DAS
  MESMAS mil interações. As leituras NUNCA se somam entre si.
- "manualdim:<chave da família>" (chaves em manual_familias do modelo) vale como
  DIMENSÃO e como campo de FILTRO — e nunca como métrica, coluna do modo lista,
  campo de kanban ou campo da barra de período.
- Um widget com dimensão "manualdim:…" é SÓ da Base manual: nenhuma consulta de
  registros roda nele, e uma métrica de registro ao lado exibe "—" (nenhum
  registro é atribuível a "Ligação"). Não misture contagem de registros no mesmo
  widget.
- Num eixo de família o "transform", o "dateAgg" e a expressão condicional não
  se aplicam (ela não é data nem campo de registro) — são ignorados.
- Filtro de família só aceita os operadores eq, neq e in, e ele recorta SÓ as
  métricas da Base manual (a métrica de registro do mesmo widget não é afetada).
  É assim que se faz um card de UM membro: métrica "manual:<chave>" + filtro
  "manualdim:canal" eq "ligacao". O valor é a CHAVE do membro
  (manual_familias[].membros[].chave), nunca o rótulo — rótulo passa na
  validação e não casa com nada.
- CONFIRA ANTES DE USAR UM EIXO: cada dado se reparte só pelas famílias listadas
  em "reparte_por" dele (manual_series do modelo, por CHAVE). Pedir outra
  família faz aquele número virar "—" — e se NENHUMA métrica do widget se
  repartir pelo eixo escolhido, o widget inteiro aparece VAZIO, porque num eixo
  de família nenhuma consulta de registros roda. Escolha as métricas OLHANDO o
  "reparte_por"; se o dado que você quer não tem a família, use o dado que tem
  (costuma existir um equivalente repartido) ou monte o widget sem a dimensão.
- Para cruzar duas famílias (uma tabela "Canal × Vendedor"), use as DUAS como
  dimensões. Se o cruzamento não estiver lançado por inteiro, a tabela mostra o
  que existe — não é para inventar o resto.

### Base manual e PERÍODO (leia antes de misturar os dois)
- A Base manual NÃO é uma Base e NÃO tem campo de data. Nunca a coloque em
  "bases", em "sources" de widget nem em "periodBar.fieldBySource". Pedir um
  campo de período para ela é erro de modelagem, não uma opção. (Como dimensão
  e filtro existe o "manualdim:" das FAMÍLIAS, acima — o que não existe é a
  Base manual como Base.)
- Ela responde ao PERÍODO DO DASHBOARD seja ele qual for — preset, intervalo
  personalizado ou a barra por Base. Cada Base de registros compara a SUA
  coluna de data (fechamento, criação…), mas o intervalo é UM só, e é com ele
  que o número digitado casa. Por isso um mesmo card pode cruzar Negócios por
  "closed_at", Leads por "source_created_at" e um número manual: os três
  obedecem ao mesmo intervalo.
- Em "todo o período" o número CONTA TUDO (sem limite não há recorte) — pode
  propor KPI assim sem medo de o valor sumir.
- Quanto de cada lançamento entra na janela é a "distribuicao" DELE (vem em
  manual_lancamentos): "Valor cheio em todo período que encostar" repete em
  cada bucket tocado de propósito, e "Distribuir por igual entre os dias" é a
  única em que a soma dos dias devolve o total. Leve isso em conta ao escolher
  o formato de data da dimensão.

### Filtros
- "op": ${filterOpList}.
  Para "in", "value" é uma lista (["A","B"]); is_null/not_null vão sem "value".
- Vários filtros = E (AND). "sources" no filtro = restringe SÓ essas Bases
  (as outras passam livres).
- responsible_id/operation_id aceitam o NOME exato do cadastro como "value"
  ("in" = lista de nomes) — NUNCA invente UUID; nome inexistente é erro.
- "Tem tarefa": { "field": "task:<estado>[+<estado>…]", "op": "eq", "value": "<dias atrás>,<dias à frente>" }
  — só passa o registro com ao menos uma TAREFA em QUALQUER um dos estados
  pedidos (ex.: "task:pendentes+concluidas") e PRAZO entre hoje − atrás e
  hoje + à frente. Estados: ${TASK_FILTER_STATUSES.map(
    (st) => `"${st}" (${TASK_FILTER_STATUS_LABELS[st]})`
  ).join(", ")}; "atrasadas" = pendente com prazo antes de hoje. Dias: inteiros
  de 0 a ${String(MAX_TASK_FILTER_DAYS)}; lado vazio = sem limite (ex.: "30,60",
  "15,15", ",7", ""). Com janela, tarefa sem prazo não conta. Não aceita "sources".

### Settings do widget (todos opcionais; omitir = padrão)

"settings": {
${renderDocBlockByTopic(WIDGET_SETTINGS_DOC, WIDGET_SETTINGS_TOPIC)}
}
${topicMarker("aparencia")}
Paletas: ${paletteList}.
${topicMarker("tree")}

${TREE_MAPS_SPEC}
${topicMarker("nucleo")}

### REGRAS SEMÂNTICAS (não viole)

${topicMarker("comparacao_metas")}
1. Comparação e businessDayAlign são MUTUAMENTE EXCLUSIVOS (align vence).
${topicMarker("comparacao_metas")}
2. businessDayAlign / periodWindow / goalLine exigem dimensão de data MENSAL
   ("month_name" ou "month_year") e período ativo (defaultPreset ≠ "all").
${topicMarker("comparacao_metas")}
3. Comparação não funciona com período "all" (não há base de comparação).
${topicMarker("formulas")}
4. Fórmula de totais NUNCA usa [Data atual]; fórmula por registro NUNCA usa
   agregados/SOMASE nem [Meta: …]; [Meta: …] nunca dentro de SOMASE/CONT.SE/
   MÉDIASE (é um valor por consulta, não uma coluna).
${topicMarker("metricas")}
5. Widget kpi/calculado: use UMA métrica (a primeira é a exibida).
${topicMarker("filtros")}
6. Filtro por operação/responsável em widget: filtro FIXO usa o NOME exato do
   cadastro como "value" (ex.: { "field": "responsible_id", "op": "eq",
   "value": "Maria Silva" }); quando o LEITOR deve escolher, prefira
   quickFilters. Nunca invente UUID.
${topicMarker("filtros")}
7. Condições de SOMASE/CONT.SE sobre responsible_id/operation_id comparam por
   NOME exato do cadastro (ex.: [responsible_id] = "Maria Silva").
${topicMarker("nucleo")}
8. Grid: SEM "settings.canvas.gridVersion" o JSON usa a escala CLÁSSICA de 12
   colunas — w×h típicos: cards 4×4, gráficos/tabelas 6×8; organize por linhas
   (y crescente), sem sobreposição (o sistema converte para a grade fina ao
   aplicar). Se o ESTADO ATUAL trouxer "settings.canvas.gridVersion": 2, as
   posições dele estão na grade FINA (120 colunas; cards ~39×15, gráficos/
   tabelas ~59×31) — use a MESMA escala do estado e não misture as duas.
${topicMarker("subbases")}
9. Se a análise precisa de um recorte fixo reutilizável com data própria
   (ex.: reuniões), crie uma Sub-base em "subSources" e use a key dela em
   "sources" — não replique o filtro em cada widget.
${topicMarker("nucleo")}
10. Campos que os widgets referenciam DEVEM existir no MODELO DAS BASES
    abaixo ou ser declarados em "fields"/"correspondences".
${topicMarker("subbases")}
11. Dashboard com 2+ Bases: configure SEMPRE "periodBar.fieldBySource" com o
    campo de data de CADA Base (sem isso, registros sem a data primária
    somem); para agrupar/filtrar um conceito que existe nas duas Bases, use
    um campo unificado ("unified:<key>" — existente no modelo ou declarado em
    "correspondences"), nunca o campo de uma Base só; refs "match:<base>:<ref>"
    só funcionam entre Bases com Conexão listada no modelo ("conexoes").
${topicMarker("dimensoes")}
12. EIXO DE TEMPO: para "por mês/trimestre/semana", basta a dimensão com um
    campo de DATA + "transform" — o agrupamento pelo bucket é automático.
    NUNCA use "dateAgg" em gráficos ou tabelas agregadas (ele é EXCLUSIVO de
    tabela com "rowMode": "records", e nunca com métrica de fórmula) — o
    validador o remove com aviso.
${topicMarker("metricas")}
13. MOEDA DO RESULTADO: use "resultCurrency" SOMENTE quando precisar
    CONVERTER moedas (exige taxas cadastradas em Campos → Moedas; sem
    taxa o widget exibe "—"). Para razões e valores já em R$, OMITA
    (resultado numérico é o seguro); percentual = "resultPercent": true.
${topicMarker("subbases")}
14. SUB-BASES: REUTILIZE as Sub-bases existentes do MODELO quando o recorte
    desejado for o mesmo — use a key EXISTENTE em "sources"/escopos "@" e NÃO
    declare de novo (nunca crie variantes tipo "_v2"). O escopo "@sub" das
    fórmulas deve apontar para as MESMAS keys usadas em "sources" da métrica.
    (O validador descarta Sub-bases de recorte idêntico e remapeia as
    referências, com aviso.)
${topicMarker("core")}

## Exemplo mínimo completo

${SPEC_EXAMPLE}
`;

function section(title: string, body: string): string {
  return `\n\n============================================================\n# ${title}\n============================================================\n\n${body.trim()}\n`;
}

/** Monta o prompt final copiado para o clipboard. */
export function buildImportPromptText(parts: ImportPromptParts): string {
  const head = [
    "INSTRUÇÕES PARA GERAR UM DASHBOARD IMPORTÁVEL (JSON)",
    "",
    `Base(s) selecionada(s): ${parts.basesLabel}`,
    "Leia a especificação, estude o MODELO DAS BASES e as AMOSTRAS DE DADOS",
    "ao final, e aguarde a descrição do dashboard desejado pelo usuário.",
    "Então responda com UM único bloco de código JSON no formato especificado.",
  ].join("\n");
  const out = [
    head,
    SPEC.trim(),
    section(
      "MODELO DAS BASES (campos disponíveis — use estas refs)",
      parts.baseModelJson
    ),
    ...(parts.manualModelJson
      ? [
          section(
            "BASE MANUAL — DADOS, FAMÍLIAS E LANÇAMENTOS (números digitados; ver a seção da Base manual)",
            parts.manualModelJson
          ),
        ]
      : []),
    section(
      "AMOSTRAS DE DADOS (por Base; ~20 registros reais cada, escolhidos para cobrir todas as colunas)",
      `${parts.sampleNote}\n\n${parts.sampleJson}`
    ),
  ];
  if (parts.manual) {
    out.push(
      section(
        "ANEXO — Manual de construção de dashboards (referência completa da semântica)",
        parts.manual
      )
    );
  }
  return out.join("\n");
}
