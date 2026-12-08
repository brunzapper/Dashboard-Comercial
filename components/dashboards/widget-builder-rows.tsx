// Versão: 2.9 | Data: 08/12/2026
// v2.9 (08/12/2026): BuilderSection aceita `toggle` — interruptor liga/
//   desliga no cabeçalho (seção "Comparação e meta").
// Versão: 2.8 | Data: 19/11/2026
// v2.8 (19/11/2026): campo de dimensão/métrica/filtro pelo FieldPicker
//   (seções por Base e tipo, Recentes, busca por código — esquema por Base).
// v2.7 (10/10/2026): FilterRow reconhece o filtro "Tem tarefa" (`task:`) — sem
//   operador; estado e janela de dias no editor próprio
//   (components/dashboards/task-filter-options.tsx).
// v2.6 (02/10/2026): tamanhos de fonte fixos (10px/11px em classe) trocados
//   pela escala nomeada text-2xs/text-micro (globals.css); guarda em
//   tests/no-arbitrary-font-size.test.ts.
// Versão: 2.5 | Data: 17/09/2026
// v2.5 (17/09/2026): MetricRow ganha `isManual` (métrica da Base manual,
//   0142). O valor da linha É a soma dos lançamentos que caem no recorte
//   (applyManualBase), então a AGREGAÇÃO não tem efeito — fica desabilitada,
//   como já acontece na contagem de registros. Somem também o menu
//   "Configurar campo" (não há field_definitions para uma série) e o bloco de
//   Bases da métrica (a Base manual não tem record_type).
// Versão: 2.4 | Data: 07/08/2026
// v2.4 (07/08/2026): DimensionRow ganha a seção recolhível "Expressão
//   condicional" (Dimension.caseFormula) — FormulaEditor (contexto record,
//   catálogo dos campos agrupáveis do widget) que reclassifica os valores da
//   dimensão em rótulos via SE/E/OU; fórmula inválida nunca persiste (o
//   onChange só grava com validação ok). Trocar campo/formato limpa a
//   expressão (nunca fica órfã); dim com expressão órfã (JSON antigo) exibe
//   aviso com "Limpar" — nada some em silêncio.
// v2.3 (03/08/2026): DimensionRow ganha o select "Semana fechada" (Desligada |
//   Seg–Dom | Sáb–Sex) nos transforms de semana (Dimension.closedWeek); ativo,
//   o select "Semana" trava exibindo "Cheia" (weekMode efetivo do engine).
// v2.2 (22/07/2026): VisibleOptionsPicker — popover com checklist das opções
//   do dropdown (blacklist hiddenOptions do filtro_campo/filtros rápidos),
//   carregadas lazy no primeiro open; valores antigos da blacklist aparecem
//   como "(valor antigo)" para limpeza.
// v2.1 (20/07/2026): métrica ad-hoc ganha receita "Taxa de conversão", prévia
//   agregada (previewAdapter) e "Salvar como campo reutilizável…"
//   (onSaveAsField).
// v2.0 (20/07/2026): métrica ad-hoc usa o FormulaEditor unificado (visual com
//   cursor + paleta de funções + validação viva no card) no lugar do toggle
//   Construtor/Texto; MetricRow ganha sourceDefs (warnings de escopo @fonte).
// v1.9 (20/07/2026): UX de fórmulas — ajuda da moeda do calc ad-hoc corrigida
//   (moeda CONVERTE via resolveCalcMetric, não é só exibição) e hint "?" dos
//   três escopos de fonte (SourceConceptsHint) no bloco "Fontes da métrica".
// v1.8 (18/07/2026): DimensionRow ganha a lista "Fonte do dado" (colunas
//   unificadas no modo registros, 2+ fontes candidatas): hierarquia ordenada
//   de fontes com fallback (RecordListColumn.unifiedSources).
// v1.7 (18/07/2026): MetricRow ganha o bloco recolhível "Fontes da métrica"
//   (Metric.sources): a métrica é calculada sobre as fontes marcadas — pode
//   AMPLIAR ou restringir em relação às fontes do widget (as linhas/registros
//   continuam seguindo widgets.sources). Nenhuma marcada = fontes do widget.
// v1.6 (17/07/2026): cards de dimensão/métrica/filtro com bg-card — o painel
//   do editor ficou bg-muted e os cards se destacam em branco.
// v1.5 (17/07/2026): título da BuilderSection vira faixa destacada (fundo
//   preto/texto branco) para separar visualmente as seções do editor.
// v1.4 (15/07/2026): "Nome exibido" também para a métrica "Contagem de
//   registros" (field "*") — o pipeline (save/engine/chart) já honrava o
//   apelido; só o input era ocultado.
// v1.3 (15/07/2026): FilterRow ganha seletor de fontes-alvo (pass-through):
//   nenhum marcado = todas as fontes; o filtro só restringe as fontes marcadas
//   e as demais fontes do widget passam sem restrição.
// v1.2 (15/07/2026): toggle "%" por métrica (sufixo, oculto p/ monetárias) e
//   opção Percentual no Formato do resultado do calc ad-hoc (resultPercent).
// v1.1 (14/07/2026): MetricRow suporta métricas calculadas de agregados
//   (chip "Fórmula" no lugar da agregação, editor de fórmula + formato do
//   resultado para o sentinela 'calc:formula') — lógica de troca de campo
//   fica no pai via onFieldChange.
// Peças APRESENTACIONAIS do construtor de widget (widget-builder.tsx):
// - BuilderSection: seção recolhível (Accordion) com badge de resumo no título.
// - DimensionRow / MetricRow / FilterRow: cards de linha, extraídos 1:1 do
//   builder (mesmas opções/handlers/aria-labels), só com layout mais respirado.
// Todo o estado continua no WidgetBuilder; aqui só props + callbacks.
"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, Plus, Trash2 } from "lucide-react";

import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Combobox,
  type ComboboxChip,
  type ComboboxOption,
} from "@/components/ui/combobox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { HelpHint } from "@/components/ui/help-hint";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { RefOption } from "@/lib/records/date-operands";
import {
  FilterValuePicker,
  type FilterValueSource,
} from "@/components/filters/filter-value-picker";
import { FormulaEditor } from "@/components/formula/formula-editor";
import { FieldPicker } from "@/components/fields/field-picker";
import type { FormulaPreviewAdapter } from "@/components/formula/formula-preview";
import { RecipeStrip } from "@/components/formula/recipe-strip";
import { SourceConceptsHint } from "@/components/formula/source-concepts-hint";
import type { SourceDef, SourceKey } from "@/lib/sources";
import { cn } from "@/lib/utils";
import { isClosedWeekTransform } from "@/lib/widgets/closed-week";
import { isTaskFilterField } from "@/lib/tasks/task-filter";
import {
  filterFieldDisplayValue,
  filterFieldPatch,
  TaskFilterRowValue,
} from "./task-filter-options";
import type {
  Aggregation,
  DateAgg,
  Dimension,
  FilterOp,
  Metric,
  Transform,
  WidgetFilter,
} from "@/lib/widgets/types";
import type {
  ConversionBasis,
  CurrencyDisplay,
  CurrencyMultiMode,
  GrandTotalMode,
} from "@/lib/widgets/currency";

// --- Opções de moeda das métricas monetárias (Parte C) ---
export const CONVERSION_BASIS_OPTIONS: ComboboxOption[] = [
  { value: "record_year", label: "Ano do registro" },
  { value: "record_quarter", label: "Trimestre do registro" },
  { value: "period_year", label: "Ano do período" },
  { value: "period_quarter", label: "Trimestre do período" },
];
export const CURRENCY_DISPLAY_OPTIONS: ComboboxOption[] = [
  { value: "original", label: "Só a moeda original" },
  { value: "converted", label: "Só convertido (R$)" },
  { value: "reference", label: "US$ original → R$ convertido" },
];
export const CURRENCY_MULTI_OPTIONS: ComboboxOption[] = [
  { value: "convert", label: "Converter tudo (R$)" },
  { value: "separate", label: "Totais por moeda (separados)" },
  { value: "reference", label: "US$ total → R$ convertido" },
];
export const GRAND_TOTAL_OPTIONS: ComboboxOption[] = [
  { value: "converted", label: "Total convertido (R$)" },
  { value: "dollar", label: "Total em US$" },
];

export function basisValue(b?: ConversionBasis): string {
  return b ? `${b.source}_${b.granularity}` : "record_year";
}
export function parseBasis(v: string): ConversionBasis {
  const [source, granularity] = v.split("_");
  return {
    source: source === "period" ? "period" : "record",
    granularity: granularity === "quarter" ? "quarter" : "year",
  };
}

// Seção recolhível do construtor: título + badge de resumo (visível mesmo
// fechada, para nada "sumir em silêncio") e corpo com espaçamento padrão.
export function BuilderSection({
  value,
  title,
  badge,
  toggle,
  children,
}: {
  value: string;
  title: string;
  badge?: string | null;
  /**
   * v2.9: interruptor liga/desliga no próprio cabeçalho (fora do botão do
   * acordeão — controle interativo não pode ficar dentro de outro botão).
   */
  toggle?: {
    checked: boolean;
    onChange: (v: boolean) => void;
    label: string;
  };
  children: React.ReactNode;
}) {
  return (
    <AccordionItem value={value} className="border-b-0">
      <div className="relative">
        <AccordionTrigger
          className={cn(
            "bg-foreground text-background hover:bg-foreground/90 my-1 rounded-md px-3 py-2.5 hover:no-underline [&>svg]:text-background/70",
            toggle && "pr-20"
          )}
        >
          <span className="flex items-center gap-2">
            <span className="text-sm font-medium">{title}</span>
            {badge ? (
              <Badge variant="secondary" className="font-normal">
                {badge}
              </Badge>
            ) : null}
          </span>
        </AccordionTrigger>
        {toggle ? (
          <button
            type="button"
            role="switch"
            aria-checked={toggle.checked}
            aria-label={toggle.label}
            title={toggle.label}
            onClick={() => toggle.onChange(!toggle.checked)}
            className={cn(
              "absolute top-1/2 right-9 inline-flex h-5 w-9 -translate-y-1/2 items-center rounded-full border border-background/30 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              toggle.checked ? "bg-emerald-500" : "bg-background/25"
            )}
          >
            <span
              className={cn(
                "bg-background inline-block size-4 rounded-full shadow transition-transform",
                toggle.checked ? "translate-x-4" : "translate-x-0.5"
              )}
            />
          </button>
        ) : null}
      </div>
      <AccordionContent className="flex flex-col gap-3 pt-1">
        {children}
      </AccordionContent>
    </AccordionItem>
  );
}

// Card de uma dimensão. No modo lista de registros, a dimensão é também a
// coluna exibida (flags Editável / Gravar no Bitrix + agregação por período).
export function DimensionRow({
  dim,
  fieldOptions,
  fieldChips,
  transformOptions,
  dateAggOptions,
  isDateField,
  defaultLabel,
  isRecordList,
  columnAggValue,
  unifiedSourceOptions,
  unifiedSourcesValue,
  onUnifiedSourcesChange,
  caseCapable,
  caseCatalog,
  editable,
  writeBack,
  editableCapable,
  writable,
  fieldMenu,
  onChange,
  onRemove,
  onColumnAggChange,
  onFlagChange,
}: {
  dim: Dimension;
  fieldOptions: ComboboxOption[];
  fieldChips?: ComboboxChip[];
  transformOptions: ComboboxOption[];
  dateAggOptions: ComboboxOption[];
  isDateField: boolean;
  defaultLabel: string;
  isRecordList: boolean;
  columnAggValue?: DateAgg;
  // "Fonte do dado" da coluna unificada (modo registros): fontes candidatas
  // (membro do campo ∩ fontes do widget; só renderiza com 2+) e a hierarquia
  // escolhida, em ordem de prioridade com fallback.
  unifiedSourceOptions?: ComboboxOption[];
  unifiedSourcesValue?: string[];
  onUnifiedSourcesChange?: (list: string[]) => void;
  // Expressão condicional (Dimension.caseFormula): capaz = agregado, campo
  // não-data/não-FK, sem transform/dateAgg; o catálogo traz os campos
  // agrupáveis do widget (multi-campo permitido — mecanismo robusto).
  caseCapable?: boolean;
  caseCatalog?: RefOption[];
  editable: boolean;
  writeBack: boolean;
  editableCapable: boolean;
  writable: boolean;
  fieldMenu: React.ReactNode;
  onChange: (patch: Partial<Dimension>) => void;
  onRemove: () => void;
  onColumnAggChange: (a: DateAgg) => void;
  onFlagChange: (patch: { editable?: boolean; writeBack?: boolean }) => void;
}) {
  const hasCase = (dim.caseFormula?.tokens?.length ?? 0) > 0;
  const [caseOpen, setCaseOpen] = useState(hasCase);
  return (
    <div className="bg-card flex flex-col gap-2 rounded-md border p-2.5">
      <div className="flex items-center gap-2">
        <FieldPicker
          context="dimension"
          className="flex-1"
          options={fieldOptions}
          chips={fieldChips}
          value={dim.field}
          placeholder="— campo —"
          onValueChange={(field) =>
            // Trocar o campo limpa a expressão condicional (as refs eram do
            // campo antigo — nunca fica órfã).
            onChange(
              field !== dim.field
                ? { field, caseFormula: undefined }
                : { field }
            )
          }
          aria-label="Campo da dimensão"
        />
        {dim.field ? fieldMenu : null}
        <Button type="button" variant="ghost" size="icon" onClick={onRemove}>
          <Trash2 className="size-4" />
        </Button>
      </div>
      {isDateField ? (
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col gap-1">
            <Label className="text-muted-foreground text-xs">Formato</Label>
            <Combobox
              className="h-8 text-sm"
              searchable={false}
              options={transformOptions}
              value={dim.transform ?? "none"}
              onValueChange={(t) =>
                // Semana fechada só vale em transform de semana: trocar para
                // outro formato limpa a opção (nunca fica órfã na dim). O
                // mesmo p/ a expressão condicional (exclusiva de transform).
                onChange({
                  transform: t as Transform,
                  ...(isClosedWeekTransform(t as Transform)
                    ? {}
                    : { closedWeek: undefined }),
                  ...(t !== "none" ? { caseFormula: undefined } : {}),
                })
              }
              aria-label="Transformação de data"
            />
          </div>
          {dim.transform === "week_month" ? (
            <div className="flex flex-col gap-1">
              <Label className="text-muted-foreground text-xs">Semana</Label>
              <Combobox
                className="h-8 text-sm"
                searchable={false}
                options={[
                  { value: "restricted", label: "Restrita" },
                  { value: "full", label: "Cheia" },
                ]}
                // Semana fechada força "Cheia" — o controle mostra o valor
                // efetivo desabilitado (weekMode gravado fica preservado).
                value={dim.closedWeek ? "full" : dim.weekMode ?? "restricted"}
                disabled={Boolean(dim.closedWeek)}
                onValueChange={(wm) =>
                  onChange({ weekMode: wm as "full" | "restricted" })
                }
                aria-label="Modo da semana do mês"
              />
            </div>
          ) : null}
          {isClosedWeekTransform(dim.transform) ? (
            <div className="flex flex-col gap-1">
              <Label className="text-muted-foreground text-xs">
                Semana fechada
              </Label>
              <Combobox
                className="h-8 text-sm"
                searchable={false}
                options={[
                  { value: "", label: "Desligada" },
                  { value: "seg_dom", label: "Seg–Dom" },
                  { value: "sab_sex", label: "Sáb–Sex" },
                ]}
                value={dim.closedWeek ?? ""}
                onValueChange={(cw) =>
                  onChange({
                    closedWeek:
                      cw === "seg_dom" || cw === "sab_sex" ? cw : undefined,
                  })
                }
                aria-label="Semana fechada"
              />
            </div>
          ) : null}
        </div>
      ) : null}
      {dim.field ? (
        <Input
          className="h-8 text-sm"
          placeholder={`Nome exibido (padrão: ${defaultLabel})`}
          value={dim.label ?? ""}
          onChange={(e) => onChange({ label: e.target.value })}
          aria-label="Nome exibido da dimensão"
        />
      ) : null}
      {caseCapable && caseCatalog ? (
        <div className="flex flex-col gap-1.5">
          <button
            type="button"
            className="text-muted-foreground hover:text-foreground flex items-center gap-1 self-start text-xs font-medium"
            onClick={() => setCaseOpen((o) => !o)}
            aria-expanded={caseOpen}
          >
            {caseOpen ? (
              <ChevronDown className="size-3.5" />
            ) : (
              <ChevronRight className="size-3.5" />
            )}
            Expressão condicional
            {hasCase ? (
              <Badge variant="secondary" className="ml-1 text-2xs">
                ativa
              </Badge>
            ) : null}
          </button>
          {caseOpen ? (
            <div className="flex flex-col gap-1.5">
              <FormulaEditor
                context="record"
                catalog={caseCatalog}
                initial={dim.caseFormula ?? null}
                onChange={(f, v) =>
                  // Só fórmula VÁLIDA persiste; editor vazio limpa a chave.
                  onChange({
                    caseFormula:
                      v.ok && f.tokens.length > 0 ? f : undefined,
                  })
                }
              />
              <p className="text-muted-foreground text-xs">
                Agrupa pelos rótulos da expressão — ex.:{" "}
                <code>
                  Se([Fruta]=&quot;Mamão&quot;;&quot;Doce&quot;;Se([Fruta]=&quot;Pera&quot;;&quot;Dura&quot;;&quot;Outros&quot;))
                </code>
                . Sem o &quot;senão&quot;, o valor original é mantido; a
                expressão pode combinar outros campos (E/OU).
              </p>
            </div>
          ) : null}
        </div>
      ) : hasCase ? (
        // Expressão órfã (formato de data/campo incompatível vindo de JSON
        // antigo): inativa no engine — nunca some em silêncio.
        <div className="text-muted-foreground flex items-center justify-between rounded-md border border-dashed px-2 py-1 text-xs">
          <span>
            Expressão condicional inativa (incompatível com o formato/campo).
          </span>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="h-6 px-2 text-xs"
            onClick={() => onChange({ caseFormula: undefined })}
          >
            Limpar
          </Button>
        </div>
      ) : null}
      {isDateField && dim.transform && dim.transform !== "none" ? (
        <div className="flex items-center gap-2">
          <Label className="text-muted-foreground w-28 shrink-0 text-xs">
            Agrupar período
          </Label>
          <Combobox
            className="h-8 flex-1 text-sm"
            searchable={false}
            options={
              isRecordList
                ? dateAggOptions
                : [{ value: "", label: "Padrão (agregado)" }, ...dateAggOptions]
            }
            value={
              isRecordList ? columnAggValue ?? "individual" : dim.dateAgg ?? ""
            }
            onValueChange={(a) => {
              if (isRecordList) onColumnAggChange(a as DateAgg);
              else onChange({ dateAgg: a ? (a as DateAgg) : undefined });
            }}
            aria-label="Agregação por período"
          />
        </div>
      ) : null}
      {isRecordList &&
      dim.field.startsWith("unified:") &&
      unifiedSourceOptions &&
      unifiedSourceOptions.length > 1 ? (
        <div className="flex flex-col gap-1">
          <Label className="text-muted-foreground text-xs">Base do dado</Label>
          {(unifiedSourcesValue ?? []).map((src, idx) => {
            const list = unifiedSourcesValue ?? [];
            const used = new Set(list.filter((_, i) => i !== idx));
            const opts = unifiedSourceOptions.filter(
              (o) => o.value === src || !used.has(o.value)
            );
            return (
              <div key={idx} className="flex items-center gap-1.5">
                <span className="text-muted-foreground w-5 shrink-0 text-right text-xs tabular-nums">
                  {idx + 1}.
                </span>
                <Combobox
                  className="h-8 flex-1 text-sm"
                  searchable={false}
                  options={opts}
                  value={src}
                  onValueChange={(v) =>
                    onUnifiedSourcesChange?.(
                      list.map((s, i) => (i === idx ? v : s))
                    )
                  }
                  aria-label={`Base do dado — prioridade ${idx + 1}`}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-destructive size-8 shrink-0"
                  onClick={() =>
                    onUnifiedSourcesChange?.(list.filter((_, i) => i !== idx))
                  }
                  title="Remover base"
                  aria-label={`Remover base ${idx + 1}`}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            );
          })}
          {(() => {
            const list = unifiedSourcesValue ?? [];
            const used = new Set(list);
            const free = unifiedSourceOptions.find((o) => !used.has(o.value));
            return (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="self-start"
                disabled={!free}
                onClick={() =>
                  free && onUnifiedSourcesChange?.([...list, free.value])
                }
              >
                <Plus className="size-4" />
                {list.length === 0 ? "Escolher base…" : "Adicionar fallback"}
              </Button>
            );
          })()}
          <p className="text-muted-foreground text-xs">
            {(unifiedSourcesValue ?? []).length === 0
              ? "Padrão: cada registro mostra o dado da própria base."
              : "Busca o dado na 1ª base (do próprio registro ou do registro casado dela); vazio cai para a próxima."}
          </p>
        </div>
      ) : null}
      {isRecordList && dim.field && editableCapable ? (
        <div className="text-muted-foreground flex items-center gap-4 text-xs">
          <label className="flex items-center gap-1.5">
            <Checkbox
              checked={editable}
              onCheckedChange={(c) => onFlagChange({ editable: c === true })}
            />
            Editável
          </label>
          {editable && writable ? (
            <label className="flex items-center gap-1.5">
              <Checkbox
                checked={writeBack}
                onCheckedChange={(c) => onFlagChange({ writeBack: c === true })}
              />
              Gravar no Bitrix
            </label>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

// Card de uma métrica. Nas métricas monetárias, as 4 opções de moeda ficam num
// bloco recolhível por linha (abre por padrão quando já há algo configurado).
// Métrica calculada de agregados: chip "Fórmula" no lugar da agregação; o
// sentinela 'calc:formula' ganha editor de fórmula + formato do resultado.
export function MetricRow({
  metric,
  metricOptions,
  fieldChips,
  aggOptions,
  isMoney,
  isAggCalc,
  isCalcSentinel,
  isManual,
  calcRefs,
  sourceDefs,
  previewAdapter,
  onSaveAsField,
  resultFormatOptions,
  defaultLabel,
  fieldMenu,
  sourceOptions,
  onFieldChange,
  onChange,
  onRemove,
}: {
  metric: Metric;
  metricOptions: ComboboxOption[];
  fieldChips?: ComboboxChip[];
  aggOptions: ComboboxOption[];
  isMoney: boolean;
  isAggCalc: boolean;
  isCalcSentinel: boolean;
  // Métrica da Base manual (`manual:<chave>`): sem agregação, sem menu de
  // campo e sem Bases — v2.5.
  isManual: boolean;
  calcRefs: RefOption[];
  // Catálogo de fontes vivo — warnings de escopo @fonte do FormulaEditor.
  sourceDefs?: SourceDef[];
  // Prévia agregada da fórmula ad-hoc (montada pelo builder, que conhece
  // fontes/filtros do widget) — opt-in por clique (custa RPCs).
  previewAdapter?: FormulaPreviewAdapter;
  // "Salvar como campo reutilizável…": abre o FieldForm inline pré-preenchido
  // com esta fórmula (só quando o usuário pode gerenciar campos).
  onSaveAsField?: () => void;
  resultFormatOptions: ComboboxOption[];
  defaultLabel: string;
  fieldMenu: React.ReactNode;
  // Fontes da MÉTRICA (Metric.sources): catálogo inteiro — diferente do
  // filtro, que só oferece as fontes do widget, aqui AMPLIAR é o ponto (ex.:
  // linhas só de Deals + conversão contando Leads e Deals). Ausente/1 fonte no
  // catálogo = bloco oculto.
  sourceOptions?: FilterSourceOption[];
  // Troca de campo tem regras próprias (limpeza/marcação de `calc`), decididas
  // pelo pai; os demais ajustes usam onChange(patch).
  onFieldChange: (field: string) => void;
  onChange: (patch: Partial<Metric>) => void;
  onRemove: () => void;
}) {
  // Aberto por padrão só quando alguma opção de moeda já foi configurada:
  // config existente nunca fica escondida; métrica nova nasce limpa.
  const [moneyOpen, setMoneyOpen] = useState<boolean>(
    Boolean(
      metric.conversionBasis ||
        metric.currencyDisplay ||
        metric.currencyMultiMode ||
        metric.grandTotalMode
    )
  );
  // Remonta o FormulaEditor quando uma receita aplica fórmula nova (o editor
  // lê `initial` só na montagem).
  const [recipeNonce, setRecipeNonce] = useState(0);
  // Fontes da métrica: aberto por padrão só quando já há fontes marcadas
  // (config existente nunca fica escondida; métrica nova nasce limpa).
  const srcTargets = metric.sources ?? [];
  const [sourcesOpen, setSourcesOpen] = useState<boolean>(srcTargets.length > 0);
  const toggleMetricSource = (key: SourceKey, checked: boolean) => {
    const next = checked
      ? [...new Set([...srcTargets, key])]
      : srcTargets.filter((s) => s !== key);
    onChange({ sources: next.length > 0 ? next : undefined });
  };
  return (
    <div className="bg-card flex flex-col gap-2 rounded-md border p-2.5">
      <div className="flex items-center gap-2">
        <FieldPicker
          context="metric"
          className="flex-1"
          options={metricOptions}
          chips={fieldChips}
          value={metric.field}
          onValueChange={onFieldChange}
          aria-label="Campo da métrica"
        />
        {isAggCalc ? (
          <span className="text-muted-foreground bg-muted w-28 shrink-0 rounded-md px-2 py-1.5 text-center text-xs">
            Fórmula
          </span>
        ) : (
          <Combobox
            className="w-28 shrink-0"
            searchable={false}
            options={aggOptions}
            value={metric.agg}
            disabled={metric.field === "*" || isManual}
            onValueChange={(a) => onChange({ agg: a as Aggregation })}
            aria-label="Agregação"
          />
        )}
        {metric.field && metric.field !== "*" && !isCalcSentinel && !isManual
          ? fieldMenu
          : null}
        <Button type="button" variant="ghost" size="icon" onClick={onRemove}>
          <Trash2 className="size-4" />
        </Button>
      </div>
      {isCalcSentinel ? (
        <div className="flex flex-col gap-1.5 rounded-md border p-2">
          <FormulaEditor
            key={`calc-${recipeNonce}`}
            context="aggregate"
            catalog={calcRefs}
            chips={fieldChips}
            sources={sourceDefs}
            initial={
              metric.formula && metric.formula.tokens.length > 0
                ? metric.formula
                : null
            }
            onChange={(f) => onChange({ formula: f })}
            preview={previewAdapter}
            header={
              <RecipeStrip
                recipes={["conversion_rate"]}
                aggCatalog={calcRefs}
                sources={sourceDefs ?? []}
                onApply={(r) => {
                  // Receita aplica fórmula + formato % + nome sugerido (se
                  // vazio); o editor remonta (nonce) já preenchido e editável.
                  onChange({
                    formula: r.formula,
                    resultPercent: r.format === "percent",
                    resultCurrency: null,
                    label: metric.label?.trim()
                      ? metric.label
                      : r.suggestedLabel,
                  });
                  setRecipeNonce((n) => n + 1);
                }}
              />
            }
          />
          <div className="flex items-center gap-2">
            <Label className="text-muted-foreground shrink-0 text-xs">
              Formato do resultado
            </Label>
            <Combobox
              className="h-8 flex-1 text-sm"
              searchable={false}
              options={resultFormatOptions}
              value={
                metric.resultPercent ? "percent" : (metric.resultCurrency ?? "")
              }
              onValueChange={(v) =>
                v === "percent"
                  ? onChange({ resultPercent: true, resultCurrency: null })
                  : onChange({ resultPercent: false, resultCurrency: v || null })
              }
              aria-label="Formato do resultado"
            />
          </div>
          <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
            <span>Fórmula sobre os totais do recorte.</span>
            <HelpHint ariaLabel="Como a métrica de fórmula funciona">
              <p>
                Recalculada por grupo, subtotal e Total geral. Percentual exibe
                ×100 (0,35 → 35%); moeda CONVERTE o resultado para a moeda
                escolhida (taxa do período do dashboard).
              </p>
            </HelpHint>
          </p>
          {onSaveAsField ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="self-start"
              onClick={onSaveAsField}
            >
              Salvar como campo reutilizável…
            </Button>
          ) : null}
        </div>
      ) : null}
      {metric.field ? (
        <Input
          className="h-8 text-sm"
          placeholder={`Nome exibido (padrão: ${defaultLabel})`}
          value={metric.label ?? ""}
          onChange={(e) => onChange({ label: e.target.value })}
          aria-label="Nome exibido da métrica"
        />
      ) : null}
      {/* Toggle "%": só anexa o símbolo ao número exibido (sem ×100) — p/ números
          que já vêm em magnitude percentual. Sem sentido em métrica monetária ou
          fórmula com formato moeda (aí o combobox de formato manda). Contagem de
          registros ("*") é caso de uso legítimo. */}
      {metric.field &&
      !isMoney &&
      !(isCalcSentinel && (metric.resultCurrency || metric.resultPercent)) ? (
        <label className="text-muted-foreground flex items-center gap-2 text-xs">
          <input
            type="checkbox"
            className="size-4 accent-primary"
            checked={metric.percent ?? false}
            onChange={(e) => onChange({ percent: e.target.checked })}
          />
          Exibir com &quot;%&quot; (só o símbolo — não multiplica por 100)
        </label>
      ) : null}
      {isMoney ? (
        <div className="flex flex-col gap-2 rounded-md border p-2">
          <button
            type="button"
            className="text-muted-foreground hover:text-foreground flex items-center gap-1 self-start text-xs font-medium"
            onClick={() => setMoneyOpen((o) => !o)}
            aria-expanded={moneyOpen}
          >
            {moneyOpen ? (
              <ChevronDown className="size-3.5" />
            ) : (
              <ChevronRight className="size-3.5" />
            )}
            Opções de moeda
          </button>
          {moneyOpen ? (
            <div className="flex flex-col gap-2">
              <div className="flex flex-col gap-1">
                <Label className="text-muted-foreground text-xs">
                  Base da taxa
                </Label>
                <Combobox
                  className="h-8 text-sm"
                  searchable={false}
                  options={CONVERSION_BASIS_OPTIONS}
                  value={basisValue(metric.conversionBasis)}
                  onValueChange={(v) =>
                    onChange({ conversionBasis: parseBasis(v) })
                  }
                  aria-label="Base da taxa de conversão"
                />
              </div>
              <div className="flex flex-col gap-1">
                <Label className="text-muted-foreground text-xs">
                  Exibição (1 moeda)
                </Label>
                <Combobox
                  className="h-8 text-sm"
                  searchable={false}
                  options={CURRENCY_DISPLAY_OPTIONS}
                  value={metric.currencyDisplay ?? "original"}
                  onValueChange={(v) =>
                    onChange({ currencyDisplay: v as CurrencyDisplay })
                  }
                  aria-label="Exibição para moeda única"
                />
              </div>
              <div className="flex flex-col gap-1">
                <Label className="text-muted-foreground text-xs">
                  Exibição (várias)
                </Label>
                <Combobox
                  className="h-8 text-sm"
                  searchable={false}
                  options={CURRENCY_MULTI_OPTIONS}
                  value={metric.currencyMultiMode ?? "convert"}
                  onValueChange={(v) =>
                    onChange({ currencyMultiMode: v as CurrencyMultiMode })
                  }
                  aria-label="Exibição para várias moedas"
                />
              </div>
              <div className="flex flex-col gap-1">
                <Label className="text-muted-foreground text-xs">
                  Total geral
                </Label>
                <Combobox
                  className="h-8 text-sm"
                  searchable={false}
                  options={GRAND_TOTAL_OPTIONS}
                  value={metric.grandTotalMode ?? "converted"}
                  onValueChange={(v) =>
                    onChange({ grandTotalMode: v as GrandTotalMode })
                  }
                  aria-label="Total geral"
                />
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
      {metric.field && !isManual && sourceOptions && sourceOptions.length > 1 ? (
        <div className="flex flex-col gap-2 rounded-md border p-2">
          <div className="flex items-center gap-1.5 self-start">
            <button
              type="button"
              className="text-muted-foreground hover:text-foreground flex items-center gap-1 text-xs font-medium"
              onClick={() => setSourcesOpen((o) => !o)}
              aria-expanded={sourcesOpen}
            >
              {sourcesOpen ? (
                <ChevronDown className="size-3.5" />
              ) : (
                <ChevronRight className="size-3.5" />
              )}
              Bases da métrica
              {srcTargets.length > 0 ? ` (${srcTargets.length})` : ""}
            </button>
            <SourceConceptsHint />
          </div>
          {sourcesOpen ? (
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                {sourceOptions.map((opt) => (
                  <label
                    key={opt.key}
                    className={cn(
                      "flex items-center gap-1.5 text-xs",
                      opt.stale && "text-destructive"
                    )}
                  >
                    <Checkbox
                      checked={srcTargets.includes(opt.key)}
                      onCheckedChange={(c) =>
                        toggleMetricSource(opt.key, c === true)
                      }
                      aria-label={`Calcular a métrica sobre a base ${opt.label}`}
                    />
                    {opt.label}
                    {opt.stale ? " (fora do catálogo)" : null}
                  </label>
                ))}
              </div>
              <span className="text-muted-foreground text-xs">
                {srcTargets.length === 0
                  ? "Nenhuma marcada = as bases do widget."
                  : "A métrica é calculada sobre as bases marcadas; as linhas e os registros do widget continuam seguindo as bases do widget."}
              </span>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

// Opção do seletor de fontes-alvo de um filtro. `stale` = fonte que saiu das
// fontes do widget depois de virar alvo (exibida com aviso, nunca escondida).
export interface FilterSourceOption {
  key: SourceKey;
  label: string;
  stale?: boolean;
}

// Card de um filtro: campo em cima, operador + valor embaixo (o valor não
// colapsa mais quando o painel está na largura mínima). Com sourceOptions
// (2+ fontes no widget), uma terceira linha escolhe as fontes-alvo do filtro:
// nenhuma marcada = todas; marcadas = o filtro só restringe essas fontes e as
// demais passam sem restrição (pass-through).
export function FilterRow({
  filter,
  fieldOptions,
  fieldChips,
  opOptions,
  sourceOptions,
  valueSource,
  onChange,
  onRemove,
}: {
  filter: WidgetFilter;
  fieldOptions: ComboboxOption[];
  fieldChips?: ComboboxChip[];
  opOptions: ComboboxOption[];
  sourceOptions?: FilterSourceOption[];
  // Picker de valor com rótulos (relação/etapa/seleção) — null/ausente =
  // input de texto livre (campos não classificáveis e operadores de texto).
  valueSource?: FilterValueSource | null;
  onChange: (patch: Partial<WidgetFilter>) => void;
  onRemove: () => void;
}) {
  const targets = filter.sources ?? [];
  const toggleSource = (key: SourceKey, checked: boolean) => {
    const next = checked ? [...new Set([...targets, key])] : targets.filter((s) => s !== key);
    onChange({ sources: next.length > 0 ? next : undefined });
  };
  return (
    <div className="bg-card flex flex-col gap-2 rounded-md border p-2.5">
      <div className="flex items-center gap-2">
        <FieldPicker
          context="filter"
          className="flex-1"
          options={fieldOptions}
          chips={fieldChips}
          value={filterFieldDisplayValue(filter.field)}
          placeholder="— campo —"
          onValueChange={(field) => onChange(filterFieldPatch(filter, field))}
          aria-label="Campo do filtro"
        />
        <Button type="button" variant="ghost" size="icon" onClick={onRemove}>
          <Trash2 className="size-4" />
        </Button>
      </div>
      {isTaskFilterField(filter.field) ? (
        // v2.7: "Tem tarefa" não tem operador — estado + janela de dias.
        <TaskFilterRowValue filter={filter} onChange={onChange} />
      ) : (
      <div className="flex items-center gap-2">
        <Combobox
          className="w-32 shrink-0"
          searchable={false}
          options={opOptions}
          value={filter.op}
          onValueChange={(op) => onChange({ op: op as FilterOp })}
          aria-label="Operador do filtro"
        />
        {filter.op !== "is_null" && filter.op !== "not_null" ? (
          valueSource && ["eq", "neq", "in"].includes(filter.op) ? (
            <FilterValuePicker
              source={valueSource}
              multi={filter.op === "in"}
              value={filter.value}
              onChange={(value) => onChange({ value })}
              ariaLabel="Valor do filtro"
            />
          ) : (
            <Input
              value={String(filter.value ?? "")}
              onChange={(e) => onChange({ value: e.target.value })}
              placeholder="valor"
            />
          )
        ) : null}
      </div>
      )}
      {/* v2.7: "Tem tarefa" vale para o registro inteiro — sem alvo por Base. */}
      {sourceOptions && sourceOptions.length > 1 && !isTaskFilterField(filter.field) ? (
        <div className="flex flex-col gap-1">
          <Label className="text-muted-foreground text-xs">Bases</Label>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {sourceOptions.map((opt) => (
              <label
                key={opt.key}
                className={cn(
                  "flex items-center gap-1.5 text-xs",
                  opt.stale && "text-destructive"
                )}
              >
                <Checkbox
                  checked={targets.includes(opt.key)}
                  onCheckedChange={(c) => toggleSource(opt.key, c === true)}
                  aria-label={`Aplicar filtro à base ${opt.label}`}
                />
                {opt.label}
                {opt.stale ? " (fora das bases do widget)" : null}
              </label>
            ))}
          </div>
          <span className="text-muted-foreground text-xs">
            {targets.length === 0
              ? "Nenhuma marcada = todas as bases."
              : "Só as bases marcadas são restringidas; as demais entregam seus dados normalmente."}
          </span>
        </div>
      ) : null}
    </div>
  );
}

// Picker "Opções visíveis" (blacklist `hiddenOptions` do Filtro por campo e
// dos filtros rápidos): popover com checklist das opções candidatas do
// dropdown, carregadas LAZY no primeiro open (load() — cache no pai). Checked
// = visível; desmarcar oculta. Valores da blacklist que sumiram da lista
// (sync/edição do campo) aparecem no fim como "(valor antigo)" — remarcar
// limpa. Só exibição: nunca muda a consulta (ver lib/widgets/hidden-options).
export function VisibleOptionsPicker({
  hidden,
  onChange,
  load,
}: {
  hidden: string[];
  onChange: (next: string[]) => void;
  load: () => Promise<{ value: string; label: string }[]>;
}) {
  const [options, setOptions] = useState<
    { value: string; label: string }[] | null
  >(null);

  const ensureLoaded = () => {
    if (options) return;
    load().then(setOptions);
  };

  const toggle = (v: string, visible: boolean) =>
    onChange(visible ? hidden.filter((h) => h !== v) : [...hidden, v]);

  const stale = options
    ? hidden.filter((h) => !options.some((o) => o.value === h))
    : [];

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-7 w-fit gap-1 px-2 text-xs"
          onClick={ensureLoaded}
        >
          Opções visíveis
          {hidden.length > 0
            ? ` · ${hidden.length} ${hidden.length === 1 ? "oculta" : "ocultas"}`
            : ""}
          <ChevronDown className="size-3.5 opacity-60" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="flex w-64 flex-col gap-2 p-2">
        <div className="flex max-h-56 flex-col gap-1 overflow-auto">
          {options == null ? (
            <p className="text-muted-foreground p-1 text-xs">Carregando…</p>
          ) : options.length === 0 && stale.length === 0 ? (
            <p className="text-muted-foreground p-1 text-xs">
              Nenhuma opção disponível.
            </p>
          ) : (
            <>
              {options.map((o) => (
                <label
                  key={o.value}
                  className="hover:bg-accent flex cursor-pointer items-center gap-2 rounded px-1.5 py-1 text-sm"
                >
                  <Checkbox
                    checked={!hidden.includes(o.value)}
                    onCheckedChange={(c) => toggle(o.value, c === true)}
                  />
                  <span className="truncate">{o.label}</span>
                </label>
              ))}
              {stale.map((v) => (
                <label
                  key={v}
                  className="hover:bg-accent flex cursor-pointer items-center gap-2 rounded px-1.5 py-1 text-sm"
                >
                  <Checkbox
                    checked={false}
                    onCheckedChange={() => toggle(v, true)}
                  />
                  <span className="text-muted-foreground truncate">
                    {v} (valor antigo)
                  </span>
                </label>
              ))}
            </>
          )}
        </div>
        {hidden.length > 0 ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-7 text-xs"
            onClick={() => onChange([])}
          >
            Mostrar todas
          </Button>
        ) : null}
      </PopoverContent>
    </Popover>
  );
}
