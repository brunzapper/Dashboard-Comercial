// Versão: 1.16 | Data: 11/10/2026
// v1.16 (11/10/2026): filtro "Tem tarefa" com vários estados (`task:a+b`) — a régua segue sendo `parseTaskFilter`.
// v1.15 (10/10/2026): filtro "Tem tarefa" (`task:<estado>`, value
//   "<atrás>,<à frente>") — ramo próprio antes do checkRef, com a MESMA régua
//   do runtime (parseTaskFilter, lib/tasks/task-filter.ts).
// v1.14 (02/10/2026): (a) `settings.tree` deixa de ser passthrough — saneado
//   por lib/import/dashboard/tree-settings.ts (chave inventada = aviso +
//   descarte; foi uma `settings.tree.rows` gravada em silêncio que fez a IA
//   dizer "8 atualizados" sem mudar nada); (b) resposta só com `mapas` (nós da
//   Tree, tree-maps.ts) dispensa widgets.
// v1.13 (02/10/2026): a Tabela de metas foi absorvida pela Tabela Livre —
//   `"visual_type": "metas"` + `goalTable` segue ACEITO como atalho e é
//   convertido aqui (aviso) pelo MESMO conversor da leitura
//   (`goalTableSettingsToQuickTable`): o widget sai 'tabela_editavel' com
//   colunas de meta e linhas ligadas aos indicadores.
// v1.12 (02/10/2026): `slide.date` (data fixa AAAA-MM-DD do topo do slide).
// v1.11 (02/10/2026): `dashboard.settings.slide` (esqueleto de slide) saneado —
//   textos curtos aparados e os dois flags; o resto é descartado.
// Versão: 1.10 | Data: 02/10/2026
// v1.10 (02/10/2026): `dashboard.settings.style` (estilo do board) saneado pelo
//   parse único de lib/dashboards/style.ts — inválido vira AVISO + descarte
//   (o board herda o padrão da organização), nunca erro duro. Fundo por aba
//   (`tabs[].background`) e `presentation.fit/transition` passam com whitelist.
// Versão: 1.9 | Data: 01/10/2026
// v1.9 (01/10/2026): `settings.goalTable` (Tabela de metas, 0149) saneado pela
//   régua única de lib/widgets/goal-table.ts.
// Versão: 1.8 | Data: 18/09/2026
// v1.8 (18/09/2026): cruzamento DADO × FAMÍLIA da Base manual (0143). Os ramos
//   da 1.7 e da 0143 conferiam, cada um por si, que a família existe (dimensão/
//   filtro) e que o dado existe (métrica) — e nunca que ESTE dado se reparte
//   por AQUELA família, que é o que decide se o número aparece. Um board real
//   pediu `manualdim:canal` sobre cinco dados de nível ∅: cada métrica degrada
//   para "—" e, como o eixo de família curto-circuita a consulta de registros,
//   o widget saiu VAZIO, sem nenhuma pista na prévia. Agora sai AVISO por
//   métrica (nomeando os dados que TÊM aquele eixo) e um aviso próprio para o
//   widget que vai ficar mudo. Nunca erro: o board segue aplicável.
// v1.7 (17/09/2026): métrica da BASE MANUAL — `"field": "manual:<chave>"`
//   passa a ser aceita no ramo de métrica NÃO-calculada. O prefixo NÃO entra
//   no `checkRef`, que também valida dimensão/filtro/coluna: a Base manual não
//   é projetável como dimensão nem filtrável (§4.26), e afrouxar ali abriria
//   as três. Chave desconhecida é ERRO, não aviso — mesmo critério do contrato
//   `base-manual-edit`, onde nome que não existe é recusa e não o FK_NO_MATCH
//   silencioso do runtime.
// Versão: 1.6 | Data: 07/09/2026
// v1.6 (07/09/2026): `settings.kanban`/`settings.agenda` deixam de ser
//   PASSTHROUGH — passam por sanitizeKanbanSettings/sanitizeAgendaSettings
//   (lib/import/dashboard/kanban-settings.ts, régua ÚNICA compartilhada com
//   o assistente de IA do quadro): STRIP dos vínculos locais
//   (allocationFieldKey/taskBoardId — invariante 24), enums contra os mapas
//   de rótulo, refs por checkRef, keys de Base e os tetos de colunas/badges/
//   extraFields. Além disso, `sources` de um widget kanban/agenda é ALINHADO
//   com a Base da config (é de lá que a page resolve o período). Doutrina:
//   aviso + descarte, nunca erro duro.
// v1.5 (03/08/2026): Semana Fechada — `dimensions[].closedWeek` ("seg_dom" |
//   "sab_sex") aceito nos transforms de semana (week_year/week_month; "week"
//   legado idem); transform incompatível REMOVE com aviso (padrão do dateAgg),
//   valor fora do enum é descartado em silêncio.
// v1.4 (31/07/2026): filtros de widget sobre relações aceitam NOMES (o engine
//   resolve nome→id→grupo canônico em runtime — resolveFkFilterNames): valor
//   string ou elementos de array não-UUID em responsible_id/operation_id devem
//   existir em responsibleNames/operationNames (erro amigável; UUID legado
//   passa). Recorte de SUB-BASE segue comparando a coluna crua — nome em campo
//   de relação lá é erro dedicado (use UUID ou filtre no widget).
// v1.3 (25/07/2026): espaço de grid v2 — JSON com canvas.gridVersion 2 valida
//   em unidades FINAS (default 120 colunas); JSON sem o carimbo segue validado
//   nas unidades LEGADAS (12 colunas, defaults 6×8) e o preset sai CONVERTIDO
//   no final (normalizePresetGridSpace) — JSONs antigos continuam válidos.
// v1.2 (23/07/2026): guardas de qualidade contra os erros observados na IA —
//   (a) Sub-base declarada com o MESMO recorte de uma existente é descartada
//   e as referências REMAPEADAS p/ a key existente (fim das variantes _v2);
//   Sub-bases processadas ANTES dos fields (fórmulas enxergam @sub declarado;
//   pré-scan de campos declarados cobre refs adiantados); (b) "dateAgg" fora
//   de tabela de registros (ou com métrica de fórmula) é REMOVIDO com aviso;
//   (c) aviso quando o escopo @sub da fórmula diverge do sources da métrica;
//   (d) aviso sobre "resultCurrency" (exige taxas; sem taxa vira "—").
// v1.1 (23/07/2026): envelope multi-Base — aceita `bases: string[]` além do
//   `base` singular (união não-vazia de keys existentes no catálogo).
// Validador/materializador PURO do import de dashboard via JSON (modo IA):
// recebe o texto colado + um contexto carregado pelo chamador (catálogo de
// fontes, field_definitions, correspondências, nomes de responsáveis/
// operações) e devolve erros/avisos legíveis em pt-BR OU um PresetDashboard
// pronto para o motor idempotente dos presets (applyPresetDefinition).
// Reusa OS MESMOS módulos dos editores para fórmulas — tokenizeFormulaText +
// validateFormulaForContext + findFormulaCycle sobre catálogos únicos
// (perRecordCalcOperands / buildAggOperandCatalog) — para que uma fórmula
// aceita aqui seja exatamente a que os editores aceitariam. Nenhum I/O aqui:
// client-safe e testável (npx tsx) sem banco.
import {
  isTaskFilterField,
  MAX_TASK_FILTER_DAYS,
  parseTaskFilter,
  serializeTaskFilter,
  TASK_FILTER_PREFIX,
  TASK_FILTER_STATUSES,
} from "@/lib/tasks/task-filter";
import { goalTableSettingsToQuickTable } from "@/lib/widgets/quick-table/goal-convert";
import {
  DASHBOARD_STYLE_KEYS,
  normalizeDashboardStyleSetting,
} from "@/lib/dashboards/style";
import type {
  PresetCorrespondence,
  PresetDashboard,
  PresetField,
  PresetSubSource,
  PresetWidget,
} from "@/lib/presets/definitions";
import type { SourceDef } from "@/lib/sources";
import type {
  DashboardSettings,
  Dimension,
  GridPosition,
  Metric,
  VisualType,
  WidgetFilter,
  WidgetSettings,
} from "@/lib/widgets/types";
import {
  AGG_LABELS,
  DATE_AGG_LABELS,
  TRANSFORM_LABELS,
  VISUAL_TYPE_LABELS,
} from "@/lib/widgets/types";
import { PERIOD_PRESETS, PERIOD_ALL } from "@/lib/widgets/period";
import { FILTER_OPS } from "@/lib/widgets/filter-ops";
import { CORE_FIELDS } from "@/lib/widgets/fields";
import { parseManualOperand, parseManualRef } from "@/lib/manual-base/types";
import {
  familyLabelOfKey,
  parseManualAxisRef,
} from "@/lib/manual-base/families";
import { MANUAL_COORD_OPS } from "@/lib/manual-base/coord-filters";
import {
  CALC_METRIC_FIELD,
  manualOperandKeys,
} from "@/lib/widgets/calc-metrics";
import { isClosedWeekTransform } from "@/lib/widgets/closed-week";
import { DEFAULT_WIDGET_SIZE } from "@/lib/widgets/widget-defaults";
import {
  BASE_COLS,
  GRID_VERSION,
  X_SCALE,
  Y_SCALE,
  normalizePresetGridSpace,
} from "@/lib/widgets/grid-space";
import { sanitizeImageSettings } from "@/lib/widgets/image-url";
import {
  sanitizeAgendaSettings,
  sanitizeBaseManualSettings,
  sanitizeKanbanSettings,
} from "@/lib/import/dashboard/kanban-settings";
import { slugify } from "@/lib/records/slug";
import { sanitizeGoalTableSettings } from "@/lib/widgets/goal-table";
import { sanitizeTreeSettings } from "@/lib/import/dashboard/tree-settings";
import { isCoreDef } from "@/lib/records/core-defs";
import { ROLE_LABELS } from "@/lib/auth/roles";
import {
  formulaCondAggInfo,
  formulaRefs,
  type Formula,
} from "@/lib/records/formulas";
import { findFormulaCycle, refCustomKey } from "@/lib/records/formula-deps";
import { perRecordCalcOperands } from "@/lib/records/calc-operands";
import { tokenizeFormulaText } from "@/lib/records/formula-text";
import { validateFormulaForContext } from "@/lib/records/formula-validate";
import {
  buildAggOperandCatalog,
  defsAggCatalogInput,
} from "@/lib/widgets/agg-catalog";
import { DATA_TYPE_LABELS, type DataType } from "@/lib/records/types";
import {
  isOrFilter,
  makeOrFilter,
  MAX_OR_ALTERNATIVES,
  OR_FILTER_FIELD,
  orAlternatives,
} from "@/lib/widgets/or-filter";
import {
  DASHBOARD_IMPORT_FORMAT,
  DASHBOARD_IMPORT_VERSION,
  IMPORT_PRESET_PREFIX,
  type DashboardImportContext,
  type DashboardImportValidation,
  type ImportDefRow,
} from "./types";

// ---------- Conjuntos fechados (mesmas fontes de verdade da UI) ----------

const VISUAL_TYPES = new Set(Object.keys(VISUAL_TYPE_LABELS));
const AGGS = new Set(Object.keys(AGG_LABELS));
const TRANSFORMS = new Set(Object.keys(TRANSFORM_LABELS));
const DATE_AGGS = new Set(Object.keys(DATE_AGG_LABELS));
const UI_FILTER_OPS = new Set<string>(FILTER_OPS.map((o) => o.op));
const PERIOD_PRESET_KEYS = new Set<string>([
  ...Object.keys(PERIOD_PRESETS),
  PERIOD_ALL,
  "",
]);
const ROLE_KEYS = new Set(Object.keys(ROLE_LABELS));
const DATA_TYPES = new Set<string>(Object.keys(DATA_TYPE_LABELS));
// Colunas core aceitas como campo de período (CHECK da 0060 + sub-fontes 0082).
const PERIOD_FIELDS = new Set([
  "closed_at",
  "opened_at",
  "source_created_at",
  "source_modified_at",
  "created_at",
  "updated_at",
]);
// Refs de coluna do núcleo aceitos em dimensões/métricas/filtros: o catálogo
// do construtor (CORE_FIELDS) + colunas de data/flags fora dele.
const CORE_REFS = new Set<string>([
  ...CORE_FIELDS.map((f) => f.field),
  ...PERIOD_FIELDS,
  "closed",
]);
// Ops aceitos no recorte de sub-base (mesmo conjunto do parseSubFilter de
// registros/bases/actions.ts — os 10 da UI; nunca sources/record_types).
const SUB_FILTER_OPS = UI_FILTER_OPS;
const RESERVED_SOURCE_KEYS = new Set(["geral", "gerais", "records", "todas"]);
const SOURCE_KEY_RE = /^[a-z][a-z0-9_]{1,39}$/;
const FIELD_KEY_RE = /^[a-z][a-z0-9_]{0,59}$/;
const FK_UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// ---------- Helpers ----------

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function asString(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

function asArray(v: unknown): unknown[] {
  return Array.isArray(v) ? v : [];
}

// A IA costuma devolver o JSON dentro de cerca ```json … ``` — tolerar.
export function stripCodeFence(raw: string): string {
  const t = raw.trim();
  const m = /^```[a-zA-Z]*\s*\n([\s\S]*?)\n?```$/.exec(t);
  return m ? m[1] : t;
}

function cleanRoles(v: unknown, warnings: string[], where: string): string[] {
  const roles = asArray(v).map(String);
  const ok = roles.filter((r) => ROLE_KEYS.has(r));
  const bad = roles.filter((r) => !ROLE_KEYS.has(r));
  if (bad.length > 0) {
    warnings.push(
      `${where}: papéis desconhecidos ignorados: ${bad.join(", ")} (válidos: ${[...ROLE_KEYS].join(", ")}).`
    );
  }
  return ok;
}

// ---------- Validação principal ----------

export function validateDashboardImport(
  raw: string,
  ctx: DashboardImportContext
): DashboardImportValidation {
  const errors: string[] = [];
  const warnings: string[] = [];
  const fail = (): DashboardImportValidation => ({
    ok: false,
    errors,
    warnings,
    declares: { fields: false, subSources: false, correspondences: false },
  });

  let parsed: unknown;
  try {
    parsed = JSON.parse(stripCodeFence(raw));
  } catch (e) {
    errors.push(
      `O texto colado não é um JSON válido: ${e instanceof Error ? e.message : String(e)}`
    );
    return fail();
  }
  if (!isRecord(parsed)) {
    errors.push("O JSON precisa ser um objeto ({...}) no formato do manual.");
    return fail();
  }

  // --- Envelope ---
  if (asString(parsed.formato) !== DASHBOARD_IMPORT_FORMAT) {
    errors.push(`"formato" deve ser "${DASHBOARD_IMPORT_FORMAT}".`);
  }
  if (Number(parsed.versao) !== DASHBOARD_IMPORT_VERSION) {
    errors.push(`"versao" deve ser ${DASHBOARD_IMPORT_VERSION}.`);
  }
  const chave = slugify(asString(parsed.chave));
  if (!chave) {
    errors.push(
      '"chave" é obrigatória (slug do import — reimportar a mesma chave atualiza o dashboard).'
    );
  }
  const rootSources = ctx.sources.filter((s) => !s.parentKey);
  const baseKeys = [
    ...asArray(parsed.bases).map(String),
    ...(asString(parsed.base) ? [asString(parsed.base)] : []),
  ].filter(Boolean);
  if (
    baseKeys.length === 0 ||
    baseKeys.some((k) => !ctx.sources.some((s) => s.key === k))
  ) {
    errors.push(
      `"bases" (ou "base") precisa listar keys de Bases existentes. Disponíveis: ${rootSources.map((s) => s.key).join(", ")}.`
    );
  }
  const dash = isRecord(parsed.dashboard) ? parsed.dashboard : null;
  const dashName = dash ? asString(dash.name) : "";
  if (!dashName) errors.push('"dashboard.name" é obrigatório.');
  if (errors.length > 0) return fail();

  // --- Estado de trabalho (existentes + declarados) ---
  // defs de trabalho: field_definitions existentes + campos declarados no JSON
  // (adicionados NA ORDEM, para fórmulas posteriores enxergarem os anteriores).
  const workingDefs: ImportDefRow[] = [...ctx.defs];
  const existingFieldKeys = new Set(
    ctx.defs.filter((d) => !isCoreDef(d)).map((d) => d.field_key)
  );
  const coreColNames = new Set(CORE_REFS);
  const workingCorrKeys = new Set(ctx.correspondenceKeys);
  const workingSources: SourceDef[] = [...ctx.sources];
  const sourceKeySet = () => new Set(workingSources.map((s) => s.key));
  // Chaves válidas de `manual:<chave>` (v1.7). A Base manual é da ORG e não é
  // declarável no JSON — quem a alimenta é o assistente dela, com prévia e
  // apply próprios; aqui só se confere se a chave existe.
  const manualKeys = new Set(ctx.manualSeries.map((m) => m.key));
  // 0143: as famílias, para o ramo de dimensão/filtro `manualdim:<chave>`.
  const manualFamilyKeys = new Set(ctx.manualAxes.families.map((f) => f.key));
  // v1.8: `series_id` → famílias declaradas. É o que permite cruzar o dado de
  // uma métrica com o eixo pedido pelo widget (ver o bloco no fim do laço).
  const manualDeclarations = ctx.manualAxes.declarations;
  // Refs `match:` só aceitam Bases RAIZ: sub-base compartilha o record_type da
  // pai e nunca casa (buildMatchFields/helpers 0104 seguem a mesma regra).
  const rootSourceKeySet = () =>
    new Set(workingSources.filter((s) => !s.parentKey).map((s) => s.key));
  const respNames = new Set(
    ctx.responsibleNames.map((n) => n.trim().toLocaleLowerCase("pt-BR"))
  );
  const opNames = new Set(
    ctx.operationNames.map((n) => n.trim().toLocaleLowerCase("pt-BR"))
  );

  // Pré-scan dos campos DECLARADOS no JSON (key → data_type): as Sub-bases
  // são processadas ANTES do bloco de fields (para as fórmulas dos campos
  // enxergarem escopos @sub declarados), então refs a campos declarados
  // precisam resolver por aqui antes de entrarem em workingDefs.
  const declaredFieldTypes = new Map<string, string>();
  for (const f of asArray(parsed.fields)) {
    if (!isRecord(f)) continue;
    const k = asString(f.field_key);
    if (k) declaredFieldTypes.set(k, asString(f.data_type));
  }
  const defKeyExists = (key: string) =>
    declaredFieldTypes.has(key) ||
    workingDefs.some((d) => !isCoreDef(d) && d.field_key === key);

  // Remap de Sub-bases duplicadas (mesma pai + mesmo recorte + mesmo campo de
  // período que uma existente): a declarada é DESCARTADA e todas as
  // referências (sources de widget/métrica, escopos @key de fórmula,
  // periodBar.fieldBySource) apontam para a key existente — evita a
  // proliferação de variantes (_v2, _v3) entre iterações da IA.
  const subRemap = new Map<string, string>();
  const remapSourceKey = (k: string): string => subRemap.get(k) ?? k;
  const remapFormulaText = (text: string): string => {
    let out = text;
    for (const [from, to] of subRemap) {
      out = out.split(`@${from}]`).join(`@${to}]`);
    }
    return out;
  };
  const remapFormulaSpec = <T extends { formula_text?: unknown }>(
    spec: T
  ): T => {
    if (subRemap.size === 0) return spec;
    const text = asString(spec.formula_text);
    if (!text) return spec;
    return { ...spec, formula_text: remapFormulaText(text) };
  };

  // Valida um ref de campo usado em dimensão/filtro/coluna. `where` entra na
  // mensagem. Retorna false quando inválido (erro já registrado).
  const checkRef = (ref: string, where: string): boolean => {
    if (!ref) {
      errors.push(`${where}: campo vazio.`);
      return false;
    }
    if (ref === "today") return true; // "Data atual" (modo lista)
    if (ref.startsWith("@")) {
      errors.push(
        `${where}: "${ref}" é um sentinela interno — não pode ser usado como campo.`
      );
      return false;
    }
    if (ref.startsWith("custom:")) {
      const key = ref.slice("custom:".length);
      if (!defKeyExists(key)) {
        errors.push(
          `${where}: o campo "${ref}" não existe e não está declarado em "fields".`
        );
        return false;
      }
      return true;
    }
    if (ref.startsWith("unified:")) {
      const key = ref.slice("unified:".length);
      if (!workingCorrKeys.has(key)) {
        errors.push(
          `${where}: o campo unificado "${ref}" não existe e não está declarado em "correspondences".`
        );
        return false;
      }
      return true;
    }
    if (ref.startsWith("match:")) {
      const rest = ref.slice("match:".length);
      const i = rest.indexOf(":");
      const src = i > 0 ? rest.slice(0, i) : "";
      const inner = i > 0 ? rest.slice(i + 1) : "";
      if (!src || !rootSourceKeySet().has(src)) {
        errors.push(
          `${where}: "${ref}" referencia uma Base desconhecida ou uma Sub-base ("${src}") — "match:" aceita só Bases raiz.`
        );
        return false;
      }
      return checkRef(inner, where);
    }
    if (!coreColNames.has(ref)) {
      errors.push(
        `${where}: campo desconhecido "${ref}". Use uma coluna do núcleo (${[...coreColNames].slice(0, 8).join(", ")}…), "custom:<key>", "unified:<key>" ou "match:<base>:<ref>".`
      );
      return false;
    }
    return true;
  };

  // Catálogos de operandos SOB DEMANDA (recriados quando workingDefs cresce).
  const recordCatalog = (excludeKey?: string) =>
    perRecordCalcOperands(workingDefs, workingSources).allRefs.filter((o) => {
      const key = refCustomKey(o.ref);
      return excludeKey == null || key !== excludeKey;
    });
  const aggCatalog = (excludeKey?: string) =>
    buildAggOperandCatalog(
      defsAggCatalogInput(
        workingDefs,
        workingSources,
        ctx.goalMetrics,
        ctx.manualSeries,
        ctx.manualAxes,
        excludeKey ? new Set([excludeKey]) : new Set()
      )
    );

  // Valida condições de SOMASE/CONT.SE sobre relações (comparadas por NOME em
  // runtime — nome inexistente viraria contagem 0 silenciosa).
  const checkFkCondNames = (formula: Formula, where: string) => {
    for (const spec of formulaCondAggInfo(formula).specs) {
      for (const c of spec.conds) {
        if (
          (c.ref === "responsible_id" || c.ref === "operation_id") &&
          typeof c.value === "string" &&
          !FK_UUID_RE.test(c.value)
        ) {
          const pool = c.ref === "responsible_id" ? respNames : opNames;
          if (!pool.has(c.value.trim().toLocaleLowerCase("pt-BR"))) {
            const kind =
              c.ref === "responsible_id" ? "o responsável" : "a operação";
            errors.push(
              `${where}: não encontrei ${kind} "${c.value}" — use o nome exatamente como cadastrado.`
            );
          }
        }
      }
    }
  };

  // Valida VALORES de filtro de widget sobre relações (31/07/2026): nomes são
  // aceitos — o engine resolve nome→id→grupo canônico em runtime
  // (resolveFkFilterNames) — mas nome inexistente viraria resultado vazio
  // silencioso; UUIDs passam (valor legado). Arrays (`in`) validam por
  // ELEMENTO.
  const checkFkFilterValue = (field: string, value: unknown, where: string) => {
    if (field !== "responsible_id" && field !== "operation_id") return;
    const pool = field === "responsible_id" ? respNames : opNames;
    const kind = field === "responsible_id" ? "o responsável" : "a operação";
    for (const v of Array.isArray(value) ? value : [value]) {
      if (typeof v !== "string") continue;
      const s = v.trim();
      if (!s || FK_UUID_RE.test(s)) continue;
      if (!pool.has(s.toLocaleLowerCase("pt-BR"))) {
        errors.push(
          `${where}: não encontrei ${kind} "${s}" — use o nome exatamente como cadastrado.`
        );
      }
    }
  };

  // Resolve a fórmula de um campo/métrica: texto → tokens + validação de
  // contexto + (agregado) nomes de FK. Retorna null quando inválida.
  const resolveFormula = (
    spec: { formula_text?: unknown; formula?: unknown },
    kind: "record" | "aggregate",
    where: string,
    excludeKey?: string
  ): Formula | null => {
    const catalog =
      kind === "aggregate" ? aggCatalog(excludeKey) : recordCatalog(excludeKey);
    let formula: Formula | null = null;
    const text = asString(spec.formula_text);
    if (text) {
      const tok = tokenizeFormulaText(text, catalog);
      if (!tok.ok) {
        errors.push(`${where}: ${tok.error}`);
        return null;
      }
      formula = tok.formula;
    } else if (isRecord(spec.formula) && Array.isArray(spec.formula.tokens)) {
      formula = spec.formula as unknown as Formula;
    }
    if (!formula) {
      errors.push(
        `${where}: informe a fórmula em "formula_text" (estilo planilha, ex.: [Σ Valor] / [Contagem de registros]).`
      );
      return null;
    }
    const v = validateFormulaForContext(formula, {
      kind,
      catalog,
      sources: workingSources,
    });
    if (!v.ok) {
      errors.push(`${where}: ${v.error ?? "Fórmula inválida."}`);
      return null;
    }
    for (const w of v.warnings) warnings.push(`${where}: ${w}`);
    if (kind === "aggregate") checkFkCondNames(formula, where);
    return formula;
  };

  // --- subSources (sub-bases declaradas) ---
  // Processadas ANTES dos fields: fórmulas de campos calculados podem usar
  // escopo @sub declarado neste mesmo JSON.
  const subSpecs = asArray(parsed.subSources);
  const presetSubs: PresetSubSource[] = [];
  // Grupo OU (0158): as alternativas entram na assinatura como tuplas também
  // (ordem de chaves do jsonb gravado ≠ ordem do JSON da IA).
  const subFilterTuple = (c: WidgetFilter): unknown[] =>
    isOrFilter(c)
      ? [c.field, c.op, orAlternatives(c).map(subFilterTuple)]
      : [c.field, c.op, c.value ?? null];
  const normSubFilter = (f: WidgetFilter[]) =>
    JSON.stringify(f.map(subFilterTuple));
  subSpecs.forEach((s, i) => {
    const where = `subSources[${i}]`;
    if (!isRecord(s)) {
      errors.push(`${where}: precisa ser um objeto.`);
      return;
    }
    const key = slugify(asString(s.key)).slice(0, 40);
    const parent = asString(s.parent_key);
    const label = asString(s.label) || key;
    if (!SOURCE_KEY_RE.test(key) || RESERVED_SOURCE_KEYS.has(key)) {
      errors.push(`${where}: "key" inválida ("${key}").`);
      return;
    }
    const parentDef = workingSources.find(
      (p) => p.key === parent && !p.parentKey
    );
    if (!parentDef) {
      errors.push(
        `${where}: "parent_key" precisa ser uma Base raiz existente ("${parent}" não é). Raízes: ${rootSources.map((r) => r.key).join(", ")}.`
      );
      return;
    }
    if (sourceKeySet().has(key)) {
      warnings.push(
        `${where}: a Sub-base "${key}" já existe — será mantida como está (o filtro do JSON é ignorado).`
      );
      return;
    }
    // Uma condição do recorte (ou alternativa de um grupo OU — 0158).
    const parseSubCond = (c: unknown, at: string): WidgetFilter | null => {
      if (!isRecord(c)) return null;
      const field = asString(c.field);
      const op = asString(c.op);
      if (!field || !SUB_FILTER_OPS.has(op)) {
        errors.push(
          `${at}: operador inválido ("${op}"). Válidos: ${[...SUB_FILTER_OPS].join(", ")}.`
        );
        return null;
      }
      if (!checkRef(field, at)) return null;
      // Recorte de Sub-base compara a COLUNA CRUA no RPC (fora do resolver de
      // nomes do engine — resolveFkFilterNames NÃO passa aqui): nome de
      // responsável/operação não funciona neste predicado.
      if (
        (field === "responsible_id" || field === "operation_id") &&
        (Array.isArray(c.value) ? c.value : [c.value]).some(
          (v) =>
            typeof v === "string" && v.trim() && !FK_UUID_RE.test(v.trim())
        )
      ) {
        errors.push(
          `${at}: o recorte de Sub-base compara o id interno (UUID) de "${field}" — nomes não são resolvidos aqui. Use o UUID ou filtre pelo nome no próprio widget.`
        );
        return null;
      }
      return { field, op: op as WidgetFilter["op"], value: c.value };
    };
    const filter: WidgetFilter[] = [];
    for (const [j, c] of asArray(s.filter).entries()) {
      const at = `${where}.filter[${j}]`;
      if (isRecord(c) && c.field === OR_FILTER_FIELD) {
        const alts: WidgetFilter[] = [];
        for (const [k, a] of asArray(c.value).entries()) {
          if (isRecord(a) && a.field === OR_FILTER_FIELD) {
            errors.push(
              `${at}.value[${k}]: grupo "@or" dentro de outro grupo não é aceito (um nível só).`
            );
            continue;
          }
          const leaf = parseSubCond(a, `${at}.value[${k}]`);
          if (leaf) alts.push(leaf);
        }
        if (alts.length > MAX_OR_ALTERNATIVES) {
          errors.push(
            `${at}: o grupo "@or" aceita no máximo ${MAX_OR_ALTERNATIVES} alternativas.`
          );
          continue;
        }
        if (alts.length === 0) {
          errors.push(`${at}: o grupo "@or" precisa de pelo menos uma alternativa válida.`);
          continue;
        }
        filter.push(alts.length === 1 ? alts[0] : makeOrFilter(alts));
        continue;
      }
      const leaf = parseSubCond(c, at);
      if (leaf) filter.push(leaf);
    }
    if (filter.length === 0) {
      errors.push(
        `${where}: o recorte ("filter") precisa de pelo menos uma condição válida.`
      );
      return;
    }
    const period = asString(s.default_period_field);
    const periodOk =
      PERIOD_FIELDS.has(period) ||
      (period.startsWith("custom:") &&
        (workingDefs.some(
          (d) =>
            d.field_key === period.slice("custom:".length) &&
            d.data_type === "data"
        ) ||
          declaredFieldTypes.get(period.slice("custom:".length)) === "data"));
    if (!periodOk) {
      errors.push(
        `${where}: "default_period_field" inválido ("${period}") — use uma coluna core de data (${[...PERIOD_FIELDS].join(", ")}) ou "custom:<key>" de um campo tipo data.`
      );
      return;
    }
    // ignore_period (0116): a Sub-base não respeita o filtro de período.
    const ignorePeriod = s.ignore_period === true;
    // Recorte IGUAL ao de uma Sub-base existente (ou declarada acima)?
    // Reutiliza a existente e remapeia as referências — nunca duplicar.
    // A flag ignore_period entra no critério: comportamento de período
    // diferente NÃO é o mesmo recorte (reusar mudaria a semântica).
    const dup = workingSources.find(
      (x) =>
        x.parentKey === parent &&
        x.defaultPeriodField === period &&
        Boolean(x.ignorePeriod) === ignorePeriod &&
        normSubFilter(x.filter ?? []) === normSubFilter(filter)
    );
    if (dup) {
      subRemap.set(key, dup.key);
      warnings.push(
        `${where}: a Sub-base "${key}" tem o MESMO recorte de "${dup.key}" — a existente foi reutilizada (todas as referências do JSON apontam para "${dup.key}").`
      );
      return;
    }
    presetSubs.push({
      key,
      parent_key: parent,
      label,
      short_label: asString(s.short_label) || undefined,
      default_period_field: period,
      filter,
      ignore_period: ignorePeriod || undefined,
    });
    workingSources.push({
      key,
      recordType: parentDef.recordType,
      label,
      shortLabel: asString(s.short_label) || label,
      defaultPeriodField: period,
      builtin: false,
      manualEntry: false,
      parentKey: parent,
      filter,
      ignorePeriod,
    });
  });

  // --- fields (campos declarados) ---
  const fieldSpecs = asArray(parsed.fields);
  const declaredFieldKeys = new Set<string>();
  const presetFields: PresetField[] = [];
  fieldSpecs.forEach((f, i) => {
    const where = `fields[${i}]`;
    if (!isRecord(f)) {
      errors.push(`${where}: precisa ser um objeto.`);
      return;
    }
    const key = asString(f.field_key);
    const label = asString(f.label) || key;
    const dataType = asString(f.data_type);
    if (!FIELD_KEY_RE.test(key)) {
      errors.push(
        `${where}: "field_key" inválido ("${key}") — use minúsculas/números/underscore, começando por letra.`
      );
      return;
    }
    if (coreColNames.has(key)) {
      errors.push(
        `${where}: "${key}" colide com uma coluna do núcleo — escolha outra key.`
      );
      return;
    }
    if (declaredFieldKeys.has(key)) {
      errors.push(`${where}: field_key duplicado no JSON ("${key}").`);
      return;
    }
    if (!DATA_TYPES.has(dataType)) {
      errors.push(
        `${where}: "data_type" inválido ("${dataType}"). Válidos: ${[...DATA_TYPES].join(", ")}.`
      );
      return;
    }
    declaredFieldKeys.add(key);
    if (existingFieldKeys.has(key)) {
      const existing = ctx.defs.find(
        (d) => !isCoreDef(d) && d.field_key === key
      );
      warnings.push(
        existing && existing.data_type !== dataType
          ? `${where}: o campo "${key}" JÁ EXISTE com tipo "${existing.data_type}" (o JSON pede "${dataType}") — será reutilizado como está, sem alteração.`
          : `${where}: o campo "${key}" já existe — será reutilizado como está.`
      );
      return; // não recria nem valida fórmula de campo que não será criado
    }
    let formula: Formula | undefined;
    if (dataType === "calculado" || dataType === "calculado_agg") {
      const resolved = resolveFormula(
        remapFormulaSpec(f),
        dataType === "calculado_agg" ? "aggregate" : "record",
        where,
        key
      );
      if (!resolved) return;
      const cycle = findFormulaCycle(key, resolved, workingDefs);
      if (cycle) {
        errors.push(
          `${where}: dependência circular na fórmula (${cycle.join(" → ")}).`
        );
        return;
      }
      formula = resolved;
    }
    if (dataType === "moeda" && asString(f.currency_mode) === "fixed") {
      warnings.push(
        `${where}: moeda fixa não é suportada no import — o campo será criado com moeda herdada do registro.`
      );
    }
    const applies = asArray(f.applies_to).map(String).filter(Boolean);
    presetFields.push({
      field_key: key,
      label,
      data_type: dataType as DataType,
      options: asArray(f.options).map(String).filter(Boolean),
      visible_to_roles:
        asArray(f.visible_to_roles).length > 0
          ? cleanRoles(f.visible_to_roles, warnings, where)
          : [...ROLE_KEYS],
      editable_by_roles: cleanRoles(f.editable_by_roles, warnings, where),
      is_local: f.is_local !== false,
      currency_mode: dataType === "moeda" ? "inherit" : undefined,
      formula,
      applies_to: applies.length > 0 ? applies : undefined,
    });
    workingDefs.push({
      id: `import:${key}`,
      field_key: key,
      label,
      data_type: dataType as DataType,
      formula: formula ?? null,
      applies_to: applies.length > 0 ? applies : null,
      source_system: null,
    });
  });

  // --- correspondences (campos unificados declarados) ---
  const corrSpecs = asArray(parsed.correspondences);
  const presetCorrs: PresetCorrespondence[] = [];
  corrSpecs.forEach((c, i) => {
    const where = `correspondences[${i}]`;
    if (!isRecord(c)) {
      errors.push(`${where}: precisa ser um objeto.`);
      return;
    }
    const key = slugify(asString(c.key));
    if (!key) {
      errors.push(`${where}: "key" é obrigatória.`);
      return;
    }
    if (workingCorrKeys.has(key)) {
      warnings.push(
        `${where}: o campo unificado "${key}" já existe — será mantido como está.`
      );
      return;
    }
    const members: { source_key: string; field_ref: string }[] = [];
    for (const [j, m] of asArray(c.members).entries()) {
      if (!isRecord(m)) continue;
      const sk = asString(m.source_key);
      const fr = asString(m.field_ref);
      if (!sourceKeySet().has(sk)) {
        errors.push(`${where}.members[${j}]: Base desconhecida ("${sk}").`);
        continue;
      }
      if (!checkRef(fr, `${where}.members[${j}]`)) continue;
      members.push({ source_key: sk, field_ref: fr });
    }
    if (members.length < 2) {
      errors.push(`${where}: precisa de pelo menos 2 membros válidos.`);
      return;
    }
    const dataType = asString(c.data_type) || "texto";
    if (!DATA_TYPES.has(dataType)) {
      errors.push(`${where}: "data_type" inválido ("${dataType}").`);
      return;
    }
    presetCorrs.push({
      key,
      label: asString(c.label) || key,
      data_type: dataType as DataType,
      members,
    });
    workingCorrKeys.add(key);
  });

  // --- dashboard.settings (abas, barra de período, canvas) ---
  const settings: DashboardSettings = isRecord(dash?.settings)
    ? ({ ...(dash!.settings as DashboardSettings) } as DashboardSettings)
    : {};
  delete (settings as Record<string, unknown>).preset; // identidade é nossa
  const tabs = Array.isArray(settings.tabs) ? settings.tabs : [];
  const tabIds = new Set<string>();
  tabs.forEach((t, i) => {
    const id = asString((t as { id?: unknown }).id);
    const name = asString((t as { name?: unknown }).name);
    if (!id || !name) {
      errors.push(
        `dashboard.settings.tabs[${i}]: cada aba precisa de "id" (slug estável) e "name".`
      );
      return;
    }
    if (tabIds.has(id)) {
      errors.push(`dashboard.settings.tabs[${i}]: id de aba duplicado ("${id}").`);
      return;
    }
    tabIds.add(id);
  });
  // v1.10 (02/10/2026): estilo do board — parse ÚNICO (whitelist de chave,
  // cores #RRGGBB, fonte do catálogo). Inválido = aviso + herda o da org.
  if (settings.style !== undefined) {
    const style = normalizeDashboardStyleSetting(settings.style);
    if (style) settings.style = style;
    else {
      warnings.push(
        `dashboard.settings.style inválido — descartado (o dashboard usa o estilo padrão da organização). Válidos: ${DASHBOARD_STYLE_KEYS.join(", ")}.`
      );
      delete settings.style;
    }
  }
  // v1.11 (02/10/2026): esqueleto de slide — só textos curtos e dois flags.
  if (settings.slide !== undefined) {
    const raw = isRecord(settings.slide)
      ? (settings.slide as Record<string, unknown>)
      : {};
    const text = (v: unknown, max: number) =>
      typeof v === "string" && v.trim() ? v.trim().slice(0, max) : undefined;
    const next: NonNullable<DashboardSettings["slide"]> = {};
    const kicker = text(raw.kicker, 60);
    const footer = text(raw.footer, 160);
    if (kicker) next.kicker = kicker;
    if (footer) next.footer = footer;
    if (raw.showDate === true) next.showDate = true;
    if (raw.showNumber === true) next.showNumber = true;
    // v1.12: data fixa do topo (AAAA-MM-DD); outro formato é descartado.
    if (typeof raw.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.date)) {
      next.date = raw.date;
    }
    if (Object.keys(next).length > 0) settings.slide = next;
    else delete settings.slide;
  }
  if (settings.presentation !== undefined) {
    const pres = isRecord(settings.presentation)
      ? (settings.presentation as NonNullable<DashboardSettings["presentation"]>)
      : {};
    const next: NonNullable<DashboardSettings["presentation"]> = {};
    if (Array.isArray(pres.hiddenTabs)) {
      next.hiddenTabs = pres.hiddenTabs.filter(
        (t): t is string => typeof t === "string"
      );
    }
    if (pres.fit === "palco" || pres.fit === "altura") next.fit = pres.fit;
    if (pres.transition === "suave" || pres.transition === "nenhuma") {
      next.transition = pres.transition;
    }
    settings.presentation = next;
  }
  const pb = settings.periodBar;
  if (pb?.fieldBySource && subRemap.size > 0) {
    // Keys de Sub-bases remapeadas também no campo de data por Base.
    pb.fieldBySource = Object.fromEntries(
      Object.entries(pb.fieldBySource).map(([sk, f]) => [
        remapSourceKey(sk),
        f,
      ])
    );
  }
  if (pb) {
    if (pb.field) checkRef(pb.field, "dashboard.settings.periodBar.field");
    if (pb.defaultPreset != null && !PERIOD_PRESET_KEYS.has(pb.defaultPreset)) {
      errors.push(
        `dashboard.settings.periodBar.defaultPreset inválido ("${pb.defaultPreset}"). Válidos: ${Object.keys(PERIOD_PRESETS).join(", ")}, "${PERIOD_ALL}".`
      );
    }
    for (const [sk, f] of Object.entries(pb.fieldBySource ?? {})) {
      if (!sourceKeySet().has(sk)) {
        errors.push(
          `dashboard.settings.periodBar.fieldBySource: Base desconhecida ("${sk}").`
        );
      } else if (typeof f === "string") {
        checkRef(f, `dashboard.settings.periodBar.fieldBySource.${sk}`);
      }
    }
    // Overrides por aba: mesmas checagens do global, chave = id de uma aba
    // declarada. Aba desconhecida some com AVISO (padrão do closedWeek) — um id
    // errado não pode derrubar o import inteiro.
    if (isRecord(pb.byTab)) {
      const byTab: NonNullable<typeof pb.byTab> = {};
      for (const [tabId, raw] of Object.entries(pb.byTab)) {
        const where = `dashboard.settings.periodBar.byTab.${tabId}`;
        if (!isRecord(raw)) continue;
        if (!tabIds.has(tabId)) {
          warnings.push(`${where}: aba desconhecida — override removido.`);
          continue;
        }
        const over = { ...raw } as NonNullable<typeof pb.byTab>[string];
        if (over.field) checkRef(over.field, `${where}.field`);
        if (over.defaultPreset != null && !PERIOD_PRESET_KEYS.has(over.defaultPreset)) {
          errors.push(
            `${where}.defaultPreset inválido ("${over.defaultPreset}"). Válidos: ${Object.keys(PERIOD_PRESETS).join(", ")}, "${PERIOD_ALL}".`
          );
        }
        if (over.fieldBySource && subRemap.size > 0) {
          over.fieldBySource = Object.fromEntries(
            Object.entries(over.fieldBySource).map(([sk, f]) => [
              remapSourceKey(sk),
              f,
            ])
          );
        }
        for (const [sk, f] of Object.entries(over.fieldBySource ?? {})) {
          if (!sourceKeySet().has(sk)) {
            errors.push(`${where}.fieldBySource: Base desconhecida ("${sk}").`);
          } else if (typeof f === "string") {
            checkRef(f, `${where}.fieldBySource.${sk}`);
          }
        }
        byTab[tabId] = over;
      }
      if (Object.keys(byTab).length > 0) pb.byTab = byTab;
      else delete pb.byTab;
    } else if (pb.byTab != null) {
      delete pb.byTab;
    }
  }
  // Espaço de grid do JSON: canvas.gridVersion 2 = unidades FINAS (export de
  // board pós-grade-fina; deltas da IA herdam o carimbo via currentCanvas do
  // rewrite). SEM o carimbo = JSON LEGADO (base 12) — validado nas unidades
  // dele e CONVERTIDO no final (normalizePresetGridSpace), então JSONs antigos
  // salvos continuam válidos byte a byte.
  const fineJson = settings.canvas?.gridVersion === GRID_VERSION;
  const canvasCols =
    typeof settings.canvas?.cols === "number"
      ? settings.canvas.cols
      : fineJson
        ? (settings.canvas?.baseCols ?? BASE_COLS)
        : 12;
  // Tamanho default por tipo NAS UNIDADES DO JSON: DEFAULT_WIDGET_SIZE é fino;
  // a inversa (ceil((v+1)/escala)) devolve exatamente os antigos 6×8/4×4/….
  const defaultSize = (t: VisualType): { w: number; h: number } => {
    const fine = DEFAULT_WIDGET_SIZE[t] ?? { w: 59, h: 31 };
    return fineJson
      ? fine
      : {
          w: Math.ceil((fine.w + 1) / X_SCALE),
          h: Math.ceil((fine.h + 1) / Y_SCALE),
        };
  };

  // --- widgets ---
  const widgetSpecs = asArray(parsed.widgets);
  // v1.14 (02/10/2026): uma resposta que só mexe nos NÓS da Tree (`mapas`)
  // não precisa de widget — "ocultar o Realizado dos cartões" não toca widget
  // nenhum. A seção é validada por lib/import/dashboard/tree-maps.ts.
  const hasMapas = asArray(parsed.mapas).length > 0;
  if (widgetSpecs.length === 0 && !hasMapas) {
    errors.push('"widgets" precisa de pelo menos 1 widget.');
  }
  const presetWidgets: PresetWidget[] = [];
  const usedWidgetKeys = new Set<string>();
  // Cursor de auto-posicionamento por aba (widgets sem grid_position empilham).
  const autoY = new Map<string, number>();
  widgetSpecs.forEach((w, i) => {
    const where = `widgets[${i}]`;
    if (!isRecord(w)) {
      errors.push(`${where}: precisa ser um objeto.`);
      return;
    }
    const title = asString(w.title);
    const visual = asString(w.visual_type);
    if (!VISUAL_TYPES.has(visual)) {
      errors.push(
        `${where}: "visual_type" inválido ("${visual}"). Válidos: ${[...VISUAL_TYPES].join(", ")}.`
      );
      return;
    }
    let visualType = visual as VisualType;
    const wKeySlug = slugify(asString(w.key)) || `w${i + 1}`;
    if (usedWidgetKeys.has(wKeySlug)) {
      errors.push(`${where}: "key" duplicada ("${wKeySlug}").`);
      return;
    }
    usedWidgetKeys.add(wKeySlug);

    // Bases do widget: todas precisam existir (ou terem sido declaradas).
    const sources = asArray(w.sources)
      .map(String)
      .filter(Boolean)
      .map(remapSourceKey);
    for (const sk of sources) {
      if (!sourceKeySet().has(sk)) {
        errors.push(
          `${where}: Base desconhecida em "sources" ("${sk}"). Disponíveis: ${[...sourceKeySet()].join(", ")}.`
        );
      }
    }

    // "dateAgg" (Agrupar período) só faz sentido em tabela de registros
    // individuais SEM métrica de fórmula — em widget agregado o agrupamento
    // por período já é automático (RPC/merge por bucket) e com fórmula o
    // caminho client-side degrada. Removido com aviso.
    const wSettingsRaw = isRecord(w.settings)
      ? (w.settings as Record<string, unknown>)
      : {};
    const isListTable =
      visualType === "tabela" && wSettingsRaw.rowMode === "records";
    const hasCalcMetric = asArray(w.metrics).some(
      (m) =>
        isRecord(m) &&
        (m.calc === true ||
          asString(m.field) === CALC_METRIC_FIELD ||
          asString(m.formula_text) !== "" ||
          isRecord(m.formula))
    );

    // Dimensões
    const dimensions: Dimension[] = [];
    asArray(w.dimensions).forEach((d, j) => {
      if (!isRecord(d)) return;
      const field = asString(d.field);
      const dw = `${where}.dimensions[${j}]`;
      // 0143: eixo de FAMÍLIA da Base manual. Ramo PRÓPRIO, fora do `checkRef`:
      // ele é compartilhado com coluna do modo lista, campo de kanban e barra de
      // período, e afrouxá-lo abriria os três — onde a família não é alvo
      // válido. Precedente literal da métrica `manual:` (abaixo).
      const axisKey = parseManualAxisRef(field);
      if (axisKey != null) {
        if (!manualFamilyKeys.has(axisKey)) {
          errors.push(
            `${dw}: não existe a família "${axisKey}" na Base manual. As famílias são: ${
              manualFamilyKeys.size > 0
                ? [...manualFamilyKeys].join(", ")
                : "(nenhuma cadastrada)"
            }.`
          );
          return;
        }
        // Transform/dateAgg/expressão não significam nada num eixo de família
        // (ele não é data nem campo de registro): removidos com AVISO, padrão
        // do `closedWeek` incompatível.
        for (const k of ["transform", "dateAgg", "case_formula_text", "caseFormula"]) {
          if (d[k] !== undefined && d[k] !== null && d[k] !== "" && d[k] !== "none") {
            warnings.push(
              `${dw}: "${k}" não se aplica a uma família da Base manual — ignorado.`
            );
          }
        }
        dimensions.push({
          field,
          ...(asString(d.label) ? { label: asString(d.label) } : {}),
        });
        return;
      }
      if (!checkRef(field, dw)) return;
      const transform = asString(d.transform);
      if (transform && !TRANSFORMS.has(transform)) {
        errors.push(
          `${dw}: "transform" inválido ("${transform}"). Válidos: ${[...TRANSFORMS].join(", ")}.`
        );
        return;
      }
      let dateAgg = asString(d.dateAgg);
      if (dateAgg && !DATE_AGGS.has(dateAgg)) {
        errors.push(
          `${dw}: "dateAgg" inválido ("${dateAgg}"). Válidos: ${[...DATE_AGGS].join(", ")}.`
        );
        return;
      }
      if (dateAgg && (!isListTable || hasCalcMetric)) {
        warnings.push(
          `${dw}: "dateAgg" removido — só é suportado em tabela de registros individuais (rowMode "records") sem métricas de fórmula; em widget agregado o agrupamento por período já é automático.`
        );
        dateAgg = "";
      }
      // Semana fechada (03/08/2026): só nos transforms de semana; valor fora
      // do enum é descartado em silêncio, transform incompatível remove com
      // aviso (padrão do dateAgg acima).
      const cwRaw = d.closedWeek;
      let closedWeek: Dimension["closedWeek"] =
        cwRaw === "seg_dom" || cwRaw === "sab_sex" ? cwRaw : undefined;
      if (
        closedWeek &&
        !isClosedWeekTransform(
          (transform || undefined) as Dimension["transform"]
        )
      ) {
        warnings.push(
          `${dw}: "closedWeek" removido — só é suportado com transform de semana (week_year/week_month).`
        );
        closedWeek = undefined;
      }
      // Expressão condicional (07/08/2026): "case_formula_text" (texto estilo
      // planilha, preferido) OU "caseFormula" {tokens} (round-trip do
      // export). Reclassifica os valores da dim em rótulos (SE/E/OU) — 100%
      // engine. Incompatibilidades removem com AVISO (padrão closedWeek):
      // modo lista, transform/dateAgg presentes, campo de data ou relação —
      // e refs de data/relação/today dentro da expressão.
      let caseFormula: Dimension["caseFormula"];
      const caseText = asString(
        (d as Record<string, unknown>).case_formula_text
      );
      const caseTokens =
        isRecord(d.caseFormula) && Array.isArray(d.caseFormula.tokens)
          ? (d.caseFormula as unknown as Formula)
          : null;
      if (caseText || caseTokens) {
        const isDateRef = (ref: string): boolean =>
          ref === "today" ||
          PERIOD_FIELDS.has(ref) ||
          (ref.startsWith("custom:") &&
            (workingDefs.some(
              (df) =>
                df.field_key === ref.slice("custom:".length) &&
                df.data_type === "data"
            ) ||
              declaredFieldTypes.get(ref.slice("custom:".length)) === "data"));
        const isFkRef = (ref: string): boolean =>
          ref === "responsible_id" || ref === "operation_id";
        if (
          isListTable ||
          (transform && transform !== "none") ||
          dateAgg ||
          isDateRef(field) ||
          isFkRef(field)
        ) {
          warnings.push(
            `${dw}: expressão condicional removida — não é suportada em modo lista, com "transform"/"dateAgg", nem em campo de data/relação.`
          );
        } else {
          let f: Formula | null = null;
          if (caseText) {
            const tok = tokenizeFormulaText(caseText, recordCatalog());
            if (tok.ok) f = tok.formula;
            else errors.push(`${dw}: ${tok.error}`);
          } else {
            f = caseTokens;
          }
          if (f) {
            const v = validateFormulaForContext(f, {
              kind: "record",
              catalog: recordCatalog(),
              sources: workingSources,
            });
            if (!v.ok) {
              errors.push(`${dw}: ${v.error ?? "Expressão inválida."}`);
              f = null;
            }
          }
          if (f) {
            const badRef = [...new Set(formulaRefs(f))].find(
              (ref) => isDateRef(ref) || isFkRef(ref)
            );
            if (badRef) {
              warnings.push(
                `${dw}: expressão condicional removida — a ref "${badRef}" é de data/relação (não agrupável por rótulo).`
              );
              f = null;
            }
          }
          if (f) caseFormula = f;
        }
      }
      dimensions.push({
        field,
        label: asString(d.label) || undefined,
        transform: (transform || undefined) as Dimension["transform"],
        weekMode:
          d.weekMode === "full" || d.weekMode === "restricted"
            ? d.weekMode
            : undefined,
        closedWeek,
        dateAgg: (dateAgg || undefined) as Dimension["dateAgg"],
        caseFormula,
      });
    });

    // Métricas
    const metrics: Metric[] = [];
    asArray(w.metrics).forEach((m, j) => {
      if (!isRecord(m)) return;
      const mw = `${where}.metrics[${j}]`;
      const field = asString(m.field);
      const isCalc =
        m.calc === true ||
        field === CALC_METRIC_FIELD ||
        asString(m.formula_text) !== "" ||
        isRecord(m.formula);
      if (isCalc && field.startsWith("custom:")) {
        // Reuso de campo calculado_agg salvo: métrica normal (sem fórmula própria).
        if (!checkRef(field, mw)) return;
        metrics.push({ field, agg: "sum", label: asString(m.label) || undefined });
        return;
      }
      if (isCalc) {
        const formula = resolveFormula(remapFormulaSpec(m), "aggregate", mw);
        if (!formula) return;
        const mSources = asArray(m.sources)
          .map(String)
          .filter(Boolean)
          .map(remapSourceKey);
        // Escopos @base usados na fórmula devem casar com o "sources" da
        // métrica — divergência costuma ser key inventada em outra iteração.
        if (mSources.length > 0) {
          const scopes = new Set<string>();
          for (const t of formula.tokens) {
            if (t.kind !== "field" || !t.ref.startsWith("agg:")) continue;
            const at = t.ref.lastIndexOf("@");
            if (at > 0) scopes.add(t.ref.slice(at + 1));
          }
          for (const sc of scopes) {
            if (!mSources.includes(sc)) {
              warnings.push(
                `${mw}: o escopo "@${sc}" da fórmula não está em "sources" (${mSources.join(", ")}) — confira se as duas listas apontam para as mesmas Sub-bases.`
              );
            }
          }
        }
        if (typeof m.resultCurrency === "string" && m.resultCurrency) {
          warnings.push(
            `${mw}: "resultCurrency" converte o resultado para ${m.resultCurrency} e exige taxas cadastradas (Campos → Moedas) — sem taxa o widget exibe "—". Para valores já em R$, prefira omitir.`
          );
        }
        metrics.push({
          field: CALC_METRIC_FIELD,
          agg: "sum",
          calc: true,
          formula,
          label: asString(m.label) || undefined,
          resultPercent: m.resultPercent === true || undefined,
          resultCurrency:
            typeof m.resultCurrency === "string" ? m.resultCurrency : undefined,
          percent: m.percent === true || undefined,
          sources: mSources.length > 0 ? mSources : undefined,
        });
        return;
      }
      // BASE MANUAL (v1.7): métrica DIRETA de um número digitado. Não passa
      // pelo checkRef (que vale para dimensão/filtro/coluna também) nem aceita
      // "agg": o valor da linha É a soma dos lançamentos que caem no recorte
      // — quem resolve é o engine (applyManualBase), nunca o RPC.
      const manualKey = parseManualRef(field);
      if (manualKey) {
        if (!manualKeys.has(manualKey)) {
          errors.push(
            `${mw}: o dado da Base manual "${field}" não existe. Chaves válidas: ${
              manualKeys.size > 0 ? [...manualKeys].join(", ") : "(nenhuma cadastrada)"
            }.`
          );
          return;
        }
        if (asString(m.agg) && asString(m.agg) !== "sum") {
          warnings.push(
            `${mw}: "agg" é ignorada numa métrica da Base manual (o valor já é a soma dos lançamentos do recorte).`
          );
        }
        metrics.push({
          field,
          agg: "sum",
          label: asString(m.label) || undefined,
        });
        return;
      }
      const agg = asString(m.agg) || (field === "*" ? "count" : "sum");
      if (!AGGS.has(agg)) {
        errors.push(
          `${mw}: "agg" inválida ("${agg}"). Válidas: ${[...AGGS].join(", ")}.`
        );
        return;
      }
      if (field !== "*" && !checkRef(field, mw)) return;
      const mSources = asArray(m.sources)
        .map(String)
        .filter(Boolean)
        .map(remapSourceKey);
      for (const sk of mSources) {
        if (!sourceKeySet().has(sk)) {
          errors.push(`${mw}: Base desconhecida em "sources" ("${sk}").`);
        }
      }
      metrics.push({
        field: field || "*",
        agg: (field === "*" ? "count" : agg) as Metric["agg"],
        label: asString(m.label) || undefined,
        percent: m.percent === true || undefined,
        sources: mSources.length > 0 ? mSources : undefined,
        conversionBasis: m.conversionBasis as Metric["conversionBasis"],
        currencyDisplay: m.currencyDisplay as Metric["currencyDisplay"],
        currencyMultiMode: m.currencyMultiMode as Metric["currencyMultiMode"],
        grandTotalMode: m.grandTotalMode as Metric["grandTotalMode"],
      });
    });

    // Filtros
    const filters: WidgetFilter[] = [];
    asArray(w.filters).forEach((f, j) => {
      if (!isRecord(f)) return;
      const fw = `${where}.filters[${j}]`;
      const field = asString(f.field);
      const op = asString(f.op);
      if (!UI_FILTER_OPS.has(op)) {
        errors.push(
          `${fw}: operador inválido ("${op}"). Válidos: ${[...UI_FILTER_OPS].join(", ")}.`
        );
        return;
      }
      // 0143: filtro de COORDENADA. Mesmo ramo próprio da dimensão, e com os
      // operadores restritos: só `=`/`≠`/`em (lista)`. `is_null` fica FORA de
      // propósito — ele confundiria "não declarou a família" (outro nível) com
      // "declarou o residual" (este nível), que é a distinção inteira.
      // v1.15: filtro "Tem tarefa". Não é coluna — régua do runtime.
      if (isTaskFilterField(field)) {
        const spec = parseTaskFilter({ field, op, value: f.value });
        if (!spec) {
          errors.push(
            `${fw}: filtro "Tem tarefa" inválido. Use field "task:<estado>[+<estado>]" (estados: ${TASK_FILTER_STATUSES.join(", ")}), op "eq" e value "<dias atrás>,<dias à frente>" (inteiros de 0 a ${MAX_TASK_FILTER_DAYS}; lado vazio = sem limite).`
          );
          return;
        }
        filters.push(serializeTaskFilter(spec));
        return;
      }
      const filterAxis = parseManualAxisRef(field);
      if (filterAxis != null) {
        if (!manualFamilyKeys.has(filterAxis)) {
          errors.push(
            `${fw}: não existe a família "${filterAxis}" na Base manual.`
          );
          return;
        }
        if (!MANUAL_COORD_OPS.includes(op as WidgetFilter["op"])) {
          errors.push(
            `${fw}: num filtro de família da Base manual só valem os operadores ${MANUAL_COORD_OPS.join(", ")}.`
          );
          return;
        }
        filters.push({ field, op: op as WidgetFilter["op"], value: f.value });
        return;
      }
      if (!checkRef(field, fw)) return;
      checkFkFilterValue(field, f.value, fw);
      const fSources = asArray(f.sources)
        .map(String)
        .filter(Boolean)
        .map(remapSourceKey);
      for (const sk of fSources) {
        if (!sourceKeySet().has(sk)) {
          errors.push(`${fw}: Base desconhecida em "sources" ("${sk}").`);
        }
      }
      filters.push({
        field,
        op: op as WidgetFilter["op"],
        value: f.value,
        sources: fSources.length > 0 ? fSources : undefined,
      });
    });

    // BASE MANUAL × FAMÍLIAS (v1.8): o dado REALMENTE se reparte pelo eixo
    // pedido? O validador já conferia, em ramos separados, que a família existe
    // (dimensão/filtro) e que o dado existe (métrica) — mas nunca cruzava os
    // dois, e é o cruzamento que decide se o número aparece. Pedir uma família
    // que o dado não declara faz `resolveManualLevel` devolver null e a métrica
    // virar "—"; e quando TODO dado do widget degrada num eixo de família o
    // curto-circuito de computeRows (nenhuma consulta de registros roda) não
    // deixa linha nenhuma, então o widget sai MUDO — sem "—", sem pista.
    // AVISO, nunca erro: o board segue válido e quem decide é quem lê.
    //
    // O sinal é a DECLARAÇÃO (`manual_series_families`), não as `coords` dos
    // lançamentos — que o contexto nem carrega. As duas concordam por
    // construção: o validador do `base-manual-edit` recusa coordenada de
    // família que o dado não declara, e o SPEC daqui já dizia que o dado se
    // reparte só pelo que está em `reparte_por`. Onde elas poderiam divergir é
    // num dado com ZERO declarações e coordenadas gravadas antes da regra — e
    // aí o aviso erra para o lado seguro (aparece sem precisar), nunca cala.
    {
      const axesAsked = new Set<string>();
      for (const d of dimensions) {
        const a = parseManualAxisRef(d.field);
        if (a != null) axesAsked.add(a);
      }
      const axesFromDims = new Set(axesAsked);
      for (const f of filters) {
        const a = parseManualAxisRef(f.field);
        if (a != null) axesAsked.add(a);
      }
      // Dados que se repartem por um eixo — é a metade ACIONÁVEL do aviso: sem
      // ela o usuário sabe que errou, não por onde sair.
      const seriesSharingAxis = (axis: string): string[] =>
        ctx.manualSeries
          .filter((s) => (manualDeclarations[s.id] ?? []).includes(axis))
          .map((s) => s.label);
      let manualMetrics = 0;
      let degradedMetrics = 0;
      metrics.forEach((m, j) => {
        // Uma métrica cita a Base manual como campo DIRETO ou como operando de
        // fórmula (inclusive com ESCOPO DE MEMBRO, que é um eixo pedido a mais).
        const refs = m.formula
          ? manualOperandKeys(m.formula)
          : parseManualRef(m.field)
            ? [m.field]
            : [];
        if (refs.length === 0) return;
        manualMetrics += 1;
        const mw = `${where}.metrics[${j}]`;
        let degraded = false;
        for (const ref of refs) {
          const operand = parseManualOperand(ref);
          if (!operand) continue;
          const serie = ctx.manualSeries.find((s) => s.key === operand.key);
          if (!serie) continue; // chave inexistente já é ERRO no ramo da métrica
          const declared = new Set(manualDeclarations[serie.id] ?? []);
          const asked = new Set(axesAsked);
          if (operand.axis != null) asked.add(operand.axis);
          const missing = [...asked].filter((a) => !declared.has(a));
          if (missing.length === 0) continue;
          degraded = true;
          for (const axis of missing) {
            const famLabel = familyLabelOfKey(axis, ctx.manualAxes.families);
            const alt = seriesSharingAxis(axis);
            warnings.push(
              `${mw}: o dado "${serie.label}" (${ref}) não se reparte por "${famLabel}" — esta métrica vai exibir "—". ${
                alt.length > 0
                  ? `Dados que se repartem por "${famLabel}": ${alt.join(", ")}.`
                  : `Nenhum dado se reparte por "${famLabel}" ainda.`
              }`
            );
          }
        }
        if (degraded) degradedMetrics += 1;
      });
      // O caso que deixa a tela em branco: eixo de família na DIMENSÃO e todas
      // as métricas manuais degradadas. Vale uma linha própria — os avisos por
      // métrica explicam cada "—", este explica o widget vazio.
      if (
        axesFromDims.size > 0 &&
        manualMetrics > 0 &&
        degradedMetrics === manualMetrics
      ) {
        warnings.push(
          `${where}: nenhuma métrica deste widget se reparte pelo eixo de família escolhido — ele vai aparecer VAZIO (num eixo de família nenhuma consulta de registros roda). Troque as métricas pelos dados que se repartem por esse eixo, ou tire a dimensão.`
        );
      }
    }

    // Settings do widget: aba válida + saneamento de imagem; identidade é nossa.
    const wSettings: WidgetSettings = isRecord(w.settings)
      ? ({ ...(w.settings as WidgetSettings) } as WidgetSettings)
      : {};
    delete (wSettings as Record<string, unknown>).presetKey;
    // Páginas de widget: `pages` referencia widget ids do BANCO — nunca entra
    // por JSON (o export a remove; o apply de edição a preserva do settings
    // existente). Um id vindo da IA seria lixo (ou pior, um id de outro board).
    if ((wSettings as Record<string, unknown>).pages !== undefined) {
      delete (wSettings as Record<string, unknown>).pages;
      warnings.push(
        `${where}: "settings.pages" é gerida pelo sistema (mescla de widgets) e foi removida do JSON.`
      );
    }

    // Kanban/Agenda: config própria com refs, keys de Base e enums — passavam
    // como PASSTHROUGH até 07/09/2026 (quadro nascia vazio, e um
    // `allocationFieldKey` do JSON escrevia no campo-espelho do quadro de
    // ORIGEM — invariante 24). A régua é única: lib/import/dashboard/
    // kanban-settings.ts, compartilhada com o assistente de IA do quadro.
    const sanitizeDeps = {
      checkRef,
      knownSources: sourceKeySet(),
      rootSources: rootSourceKeySet(),
      where,
      warnings,
    };
    if ((wSettings as Record<string, unknown>).kanban !== undefined) {
      const kanban = sanitizeKanbanSettings(wSettings.kanban, sanitizeDeps);
      if (kanban) wSettings.kanban = kanban;
      else delete (wSettings as Record<string, unknown>).kanban;
    }
    if ((wSettings as Record<string, unknown>).agenda !== undefined) {
      const agenda = sanitizeAgendaSettings(wSettings.agenda, sanitizeDeps);
      if (agenda) wSettings.agenda = agenda;
      else delete (wSettings as Record<string, unknown>).agenda;
    }
    // "Base do Dashboard" (0142): a IA escolhe quais DADOS viram coluna, mas
    // nunca lança número por aqui — quem escreve na Base manual é o assistente
    // dela, com prévia e apply próprios.
    if ((wSettings as Record<string, unknown>).baseManual !== undefined) {
      const bm = sanitizeBaseManualSettings(wSettings.baseManual, {
        knownSeriesKeys: new Set(ctx.manualSeries.map((m) => m.key)),
        where,
        warnings,
      });
      if (bm) wSettings.baseManual = bm;
      else delete (wSettings as Record<string, unknown>).baseManual;
    }

    // v1.14 (02/10/2026): Tree — régua própria (tree-settings.ts). As linhas
    // do cartão NÃO moram aqui (são do nó — seção `mapas`).
    if ((wSettings as Record<string, unknown>).tree !== undefined) {
      const tree = sanitizeTreeSettings(wSettings.tree, { where, warnings });
      if (tree) wSettings.tree = tree;
      else delete (wSettings as Record<string, unknown>).tree;
    }

    // v1.9 (01/10/2026): Tabela de metas (0149) — régua ÚNICA
    // (lib/widgets/goal-table.ts): indicador desconhecido = aviso + descarte.
    if ((wSettings as Record<string, unknown>).goalTable !== undefined) {
      const gt = sanitizeGoalTableSettings(wSettings.goalTable, {
        knownKeys: new Set(ctx.goalMetrics.map((m) => m.key)),
        where,
        warnings,
      });
      if (gt) wSettings.goalTable = gt;
      else delete (wSettings as Record<string, unknown>).goalTable;
    }
    // v1.13: "metas" → Tabela Livre com colunas de meta (conversor único).
    if (visualType === "metas") {
      const converted = goalTableSettingsToQuickTable(wSettings);
      for (const k of Object.keys(wSettings)) delete (wSettings as Record<string, unknown>)[k];
      Object.assign(wSettings, converted);
      visualType = "tabela_editavel";
      warnings.push(
        `${where}: "metas" virou Tabela Livre com colunas de meta (a Tabela de metas foi absorvida por ela).`
      );
    } else {
      delete (wSettings as Record<string, unknown>).goalTable;
    }

    // Coerência kanban/agenda × `sources`: é de `widgets.sources` que a page
    // resolve o período do quadro/calendário, e o widget-builder grava
    // exatamente [config.source]. JSON que divirja deixaria o período sem
    // âncora — alinhamos com aviso em vez de recusar o widget.
    const ownSource =
      visualType === "kanban"
        ? asString(wSettings.kanban?.source)
        : visualType === "agenda"
          ? asString(wSettings.agenda?.source)
          : "";
    if (ownSource && (sources.length !== 1 || sources[0] !== ownSource)) {
      if (sources.length > 0) {
        warnings.push(
          `${where}: "sources" (${sources.join(", ")}) não bate com a Base do ${visualType} ("${ownSource}") — alinhado com a config.`
        );
      }
      sources.length = 0;
      sources.push(ownSource);
    }
    if (tabIds.size > 0) {
      const tab = asString(wSettings.tab);
      if (!tab || !tabIds.has(tab)) {
        const first = [...tabIds][0];
        if (tab) {
          warnings.push(
            `${where}: aba desconhecida ("${tab}") — movido para a primeira aba ("${first}").`
          );
        }
        wSettings.tab = first;
      }
    } else {
      delete (wSettings as Record<string, unknown>).tab;
    }
    // Filtros rápidos: campos restritos (responsável/operação/data).
    if (Array.isArray(wSettings.quickFilters)) {
      wSettings.quickFilters = wSettings.quickFilters.filter((q, j) => {
        if (!isRecord(q) || !asString(q.field)) return false;
        const qf = asString(q.field);
        // v1.15: "task:" = filtro rápido "Tem tarefa" (estado no VALOR).
        const okField =
          qf === "responsible_id" ||
          qf === "operation_id" ||
          qf === TASK_FILTER_PREFIX ||
          checkRef(qf, `${where}.settings.quickFilters[${j}]`);
        if (!q.id) (q as { id?: string }).id = `qf_${wKeySlug}_${j}`;
        return okField;
      });
    }

    // grid_position: fornecida (validada) ou auto-empilhada por aba.
    const tabKey = asString(wSettings.tab) || "__single__";
    let grid: GridPosition;
    const gp = w.grid_position;
    if (
      isRecord(gp) &&
      [gp.x, gp.y, gp.w, gp.h].every((n) => typeof n === "number" && n >= 0) &&
      (gp.w as number) >= 1 &&
      (gp.h as number) >= 1
    ) {
      grid = {
        x: Math.floor(gp.x as number),
        y: Math.floor(gp.y as number),
        w: Math.floor(gp.w as number),
        h: Math.floor(gp.h as number),
      };
      if (grid.x + grid.w > canvasCols) {
        warnings.push(
          `${where}: grid_position excede as ${canvasCols} colunas do grid (x+w=${grid.x + grid.w}) — o widget pode ficar fora da área visível.`
        );
      }
    } else {
      const size = defaultSize(visualType);
      const y = autoY.get(tabKey) ?? 0;
      grid = { x: 0, y, w: size.w, h: size.h };
      if (gp !== undefined) {
        warnings.push(
          `${where}: grid_position inválida — o widget foi posicionado automaticamente.`
        );
      }
    }
    autoY.set(tabKey, Math.max(autoY.get(tabKey) ?? 0, grid.y + grid.h));

    presetWidgets.push({
      presetKey: `${IMPORT_PRESET_PREFIX}${chave}.${wKeySlug}`,
      title: title || VISUAL_TYPE_LABELS[visualType],
      visual_type: visualType,
      sources: sources.length > 0 ? sources : undefined,
      split_by_source: w.split_by_source === true || undefined,
      dimensions,
      metrics,
      filters,
      settings: sanitizeImageSettings(wSettings),
      grid_position: grid,
    });
  });

  const declares = {
    fields: presetFields.length > 0,
    subSources: presetSubs.length > 0,
    correspondences: presetCorrs.length > 0,
  };
  if (errors.length > 0) return { ok: false, errors, warnings, declares };

  const preset: PresetDashboard = {
    presetKey: `${IMPORT_PRESET_PREFIX}${chave}`,
    version: 1,
    name: dashName,
    visible_to_roles: cleanRoles(
      dash?.visible_to_roles,
      warnings,
      "dashboard.visible_to_roles"
    ),
    settings,
    fields: presetFields.length > 0 ? presetFields : undefined,
    subSources: presetSubs.length > 0 ? presetSubs : undefined,
    correspondences: presetCorrs.length > 0 ? presetCorrs : undefined,
    widgets: presetWidgets,
  };
  // JSON legado sai convertido para o espaço fino (posições + canvas
  // carimbado) — o aplicador nunca vê unidades antigas. No-op quando fineJson.
  return {
    ok: true,
    errors,
    warnings,
    preset: normalizePresetGridSpace(preset),
    declares,
  };
}
