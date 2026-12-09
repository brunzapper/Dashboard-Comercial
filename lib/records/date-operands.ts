// Versão: 1.1 | Data: 20/07/2026
// v1.1 (20/07/2026): OperandRef ganha disabledReason — operando visível porém
//   desabilitado com explicação no seletor (nunca escondido).
// Fase 3: operandos de DATA dos campos calculados. Um único lugar que define
// quais refs de data podem entrar numa fórmula (e seus rótulos), para o
// construtor (components/campos/fields-manager.tsx) e a validação no servidor
// (app/(app)/campos/actions.ts) concordarem. Cobre: datas do próprio registro,
// campos personalizados `data`, e datas do registro CASADO (match:<fonte>:<ref>).
import { CORE_FIELDS } from "@/lib/widgets/fields";
import { BUILTIN_SOURCES, type SourceDef } from "@/lib/sources";
import type { OperandBase } from "./operand-bases";

export interface OperandRef {
  ref: string;
  // Rótulo LIMPO — load-bearing: o round-trip texto⇄tokens ([Rótulo] → ref) e a
  // validação do servidor casam por ele. Nunca embuta fonte/indicadores aqui.
  label: string;
  group?: string;
  // Metadados SÓ de exibição (decorateRefOptions em lib/widgets/filter-ops):
  // fonte curta, chips de navegação e tooltip (fórmula de campo calculado).
  sourceHint?: string;
  chips?: string[];
  title?: string;
  // Presente = o operando não funciona NESTE contexto e o seletor o exibe
  // desabilitado com este motivo (política: explicar, nunca esconder — ex.:
  // "Data atual" em fórmula agregada, ref que criaria ciclo). A validação
  // (validateFormulaForContext / servidor) segue sendo a trava real.
  disabledReason?: string;
  // BASE única do campo (custom de uma só Base raiz) — anotada pelos catálogos
  // únicos (annotateOperandBases, lib/records/operand-bases.ts). Habilita a
  // forma qualificada `[Base · Rótulo]` e o desempate de rótulo repetido entre
  // Bases no tokenizador. Nunca altera `label`.
  base?: OperandBase;
  // Só em operando do registro CASADO (`match:<fonte>:custom:…`): a Base raiz
  // da fonte casada. Campo cuja `base` é ela é o que tem valor ali — desempata
  // rótulos `↪ Fonte: Campo` repetidos entre Bases.
  matchSourceRoot?: string;
  // Campo Sim/Não (09/12/2026, lib/records/boolean-values.ts): habilita o
  // aviso de comparação com texto que não seja true/false.
  isBoolean?: boolean;
}

// Alias histórico: RefOption (nascido no FormulaBuilder antigo) e OperandRef
// sempre tiveram a mesma forma; com o FormulaEditor unificado o tipo vive
// aqui (lib pura) — antes lib/widgets/calc-metrics importava o tipo de um
// componente (inversão de dependência corrigida em 20/07/2026).
export type RefOption = OperandRef;

export interface CustomDateField {
  field_key: string;
  label: string;
  // record_types do campo — só p/ anotar a Base do operando (operand-bases).
  applies_to?: string[] | null;
}

// Colunas de data do núcleo (closed_at, opened_at, source_created_at).
const CORE_DATE_FIELDS = CORE_FIELDS.filter((f) => f.isDate);

// Operando sintético "Data atual" (hoje em Brasília). É resolvido no
// contexto de datas (lib/records/formulas.ts) — não é uma coluna do banco, por
// isso fica só nos operandos PRÓPRIOS (nunca em match:<fonte>:today).
export const TODAY_REF = "today";
const TODAY_OPERAND: OperandRef = {
  ref: TODAY_REF,
  label: "Data atual",
  group: "Datas",
};

/** Datas do próprio registro + campos personalizados `data` + hoje (Brasília). */
export function ownDateOperands(customDateFields: CustomDateField[]): OperandRef[] {
  return [
    TODAY_OPERAND,
    ...CORE_DATE_FIELDS.map((f) => ({ ref: f.field, label: f.label, group: "Datas" })),
    ...customDateFields.map((f) => ({
      ref: `custom:${f.field_key}`,
      label: f.label,
      group: "Datas",
    })),
  ];
}

/** Datas do registro casado por fonte: match:<fonte>:<data|custom:data>.
 *  `sources` = catálogo de fontes (data_sources); ausente = builtins. O rótulo
 *  é load-bearing (round-trip texto⇄tokens): construtor e validação do
 *  servidor DEVEM usar o mesmo catálogo. */
export function matchDateOperands(
  customDateFields: CustomDateField[],
  sources: SourceDef[] = BUILTIN_SOURCES
): OperandRef[] {
  const out: OperandRef[] = [];
  for (const { key: src, label: srcLabel } of sources) {
    for (const f of CORE_DATE_FIELDS) {
      out.push({
        ref: `match:${src}:${f.field}`,
        label: `↪ ${srcLabel}: ${f.label}`,
        group: "Registro casado",
      });
    }
    for (const f of customDateFields) {
      out.push({
        ref: `match:${src}:custom:${f.field_key}`,
        label: `↪ ${srcLabel}: ${f.label}`,
        group: "Registro casado",
      });
    }
  }
  return out;
}

/** Todos os operandos de data (próprio registro + casado). */
export function allDateOperands(
  customDateFields: CustomDateField[],
  sources: SourceDef[] = BUILTIN_SOURCES
): OperandRef[] {
  return [
    ...ownDateOperands(customDateFields),
    ...matchDateOperands(customDateFields, sources),
  ];
}
