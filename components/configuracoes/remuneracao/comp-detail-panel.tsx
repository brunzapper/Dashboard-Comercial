// Versão: 2.2 | Data: 22/12/2026
// v2.2 (22/12/2026): ADICIONAL DA COMISSÃO. Um registro trazido de outro mês
// parecia uma venda como as outras. "Conta em" ganhou "Adicional da comissão", e
// o rodapé, a caixa que separa o registro da conta padrão, com o motivo e a taxa
// só dele. Escolher de novo a mesma opção reabre os campos para corrigir. Os
// adicionais do mês aparecem no resumo com a conta feita.
// Versão: 2.1 | Data: 22/12/2026
// v2.1 (22/12/2026): a escolha pode valer SÓ PARA A COMISSÃO. O rodapé trocou
// "todos os indicadores × só este" por duas listas de marcar — comissões e
// indicadores —, com o que os registros escolhidos afetam DE FATO (o servidor
// manda de que cada um participa e onde conta hoje). O padrão marca as
// comissões e deixa os indicadores de fora: mudar o pagamento sem mexer na meta
// é o caso comum. Exceção: desfazer um ajuste marca tudo, porque "voltar ao
// normal" é voltar em todo lugar. A linha diz quando a comissão conta diferente
// do indicador, e o rodapé diz a consequência antes de aplicar.
// Versão: 2.0 | Data: 22/12/2026
// v2.0 (22/12/2026): vira a tela "REGISTROS QUE CONTAM" — além de conferir, é
// aqui que se diz se um registro conta neste mês, não conta ou CONTA EM OUTRO
// MÊS. O caminho tem de se explicar sozinho:
//  - a abertura diz o que conta por padrão (e, no plano que apura o mês
//    anterior, que a remuneração de dezembro paga os registros de novembro);
//  - "Conta em" substitui a caixa de marcar, com as três saídas à vista
//    (record-route-menu);
//  - dá para trocar de indicador e de mês sem fechar, e "Trazer registro de
//    outro mês" abre o mês anterior já oferecendo o mês em que se estava;
//  - aplicar PERGUNTA onde a escolha vale (ver v2.1);
//  - depois de aplicar, diz mês a mês o que foi recalculado, o que falta
//    recalcular e o que precisa ser publicado de novo.
// A escolha segue sendo RASCUNHO até "Aplicar e recalcular", e viaja como delta
// (só o que mudou): o que está fora da janela listada não corre risco.
// Versão: 1.2 | Data: 27/11/2026
// v1.2: DESMARCAR registros do cálculo.
// Versão: 1.1 | Data: 16/08/2026
// v1.1: um bloco por OPERANDO da fórmula (o cálculo consulta assim — ver
// lib/comp/detail.ts): cada bloco tem sua tabela, sua paginação e seu
// subtotal. O confronto com o realizado só aparece quando existe um número
// único a comparar (fórmula de um operando puro).
// Casca de UI sobre a action loadCompFactorDetail, que roda o núcleo ÚNICO
// lib/comp/detail.ts — o mesmo das abas Det-<Nome> do export p/ Google
// Planilhas (tela e planilha nunca divergem).
//
// A listagem é EVIDÊNCIA: o painel mostra lado a lado o REALIZADO OFICIAL (do
// cálculo) e a SOMA dos registros que contam, e as frases de conferência/avisos
// saem todas de lib/comp/commission-label.ts (dono único da prosa).
//
// O "Aplicar" NÃO é save otimista (useBackgroundSave): ele recalcula o
// realizado no servidor, e a tela só pode mostrar o número novo depois disso —
// por isso é um botão explícito, com pending próprio.
"use client";

import {
  AlertTriangle,
  CalendarPlus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Undo2,
} from "lucide-react";
import { useEffect, useState } from "react";

import { saveRecordRoutes } from "@/app/(app)/operacao/remuneracao/actions";
import { loadCompFactorDetail } from "@/app/(app)/operacao/remuneracao/detail-actions";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ResizableSheetContent } from "@/components/ui/resizable-sheet-content";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DETAIL_EMPTY_NOTE,
  DETAIL_EXTRAS_TITLE,
  ROUTE_COMMISSIONS_HINT,
  ROUTE_COMMISSIONS_TITLE,
  ROUTE_FACTORS_HINT,
  ROUTE_FACTORS_TITLE,
  detailCommissionNote,
  detailCommissionTags,
  detailElsewhereNote,
  detailExcludedNote,
  detailManualNote,
  detailMonthText,
  detailMovedFromTag,
  detailMovedInNote,
  detailMovedOutNote,
  detailOnlyCommissionTag,
  detailTierLabel,
  detailTierMark,
  detailTierValue,
  fmtMoneyBRL,
  fmtNumBR,
  detailRowPartsNote,
  detailSumPartsNote,
  detailTargetNote,
  routeDraftNote,
  routeExtraBlockedNote,
  routeIntroNote,
  routeItemCount,
  routeSavedNotes,
  routeScopeNotes,
  type RouteItem,
} from "@/lib/comp/commission-label";
import type {
  CompDetailCommission,
  CompDetailFactor,
  CompDetailImpact,
  CompDetailOperand,
  CompDetailRecordRow,
  FactorDetailResult,
} from "@/lib/comp/detail";
import {
  planCoversMonth,
  vigenciaLabel,
  ymKey,
  type CompCommissionExtra,
  type CompCommissionExtraBreakdown,
} from "@/lib/comp/model";
import {
  rowCounts,
  type RouteChange,
  type RouteTarget,
} from "@/lib/comp/record-routing";
import { addMonths, monthKeyLabel } from "@/lib/date/month-labels";
import { notifyActionError } from "@/lib/feedback/notify";
import { cn } from "@/lib/utils";

import {
  CommissionExtraNote,
  ExtraFields,
  parseExtraRate,
  type ExtraForm,
  type ExtraRateField,
} from "./commission-extra";
import { RecordRouteMenu } from "./record-route-menu";

const PAGE_SIZE = 50;
/** Lista curta não precisa de busca. */
const SEARCH_FROM = 10;

export interface CompDetailTarget {
  planId: string;
  memberId: string;
  memberLabel: string;
  factorId: string;
}

export interface CompDetailPanelProps {
  target: CompDetailTarget | null;
  year: number;
  month: number;
  onClose: () => void;
}

type LoadedDetail = Extract<FactorDetailResult, { ok: true }>;

/** Escolhas ainda não aplicadas: registro → onde passa a contar. */
type RouteDraft = ReadonlyMap<string, RouteItem>;
const NO_DRAFT: RouteDraft = new Map();

/** O registro pode ser pago como adicional de alguma comissão? */
const takesExtra = (impact: CompDetailImpact | undefined) =>
  Object.keys(impact?.extras ?? {}).length > 0;

/** O mês em que ele já é pago como adicional (gravado); null = em nenhum. */
function savedExtraAt(impact: CompDetailImpact | undefined): RouteTarget | null {
  const block = Object.entries(impact?.extras ?? {}).find(([, x]) => x != null);
  return block ? (impact?.commissions[block[0]] ?? null) : null;
}

/**
 * O que a pessoa digitou nos campos do adicional. Campo que ninguém tocou fica
 * ausente, e cada registro mantém o que já tinha gravado.
 */
interface ExtraTyped {
  reason?: string;
  rates?: Record<string, string>;
}
const NO_TYPED: ExtraTyped = {};

/** O valor comum a todos; undefined = eles têm valores diferentes. */
const common = <T,>(values: T[]): T | undefined =>
  values.every((v) => v === values[0]) ? values[0] : undefined;

/** Um item da pergunta "onde isso vale": uma comissão ou um indicador. */
interface ScopeItem {
  kind: "commission" | "factor";
  id: string;
  label: string;
  /** Registros do rascunho que mudam neste item. */
  recordIds: string[];
  /** Comissões cuja faixa sai do atingimento deste indicador. */
  tierOf: string[];
  /** O que vem marcado quando a pessoa ainda não mexeu. */
  suggested: boolean;
}

const itemKey = (i: Pick<ScopeItem, "kind" | "id">) => `${i.kind}:${i.id}`;

/** Marcações que a pessoa mudou à mão; o resto segue a sugestão. */
type ScopeTicks = Readonly<Record<string, boolean>>;
const NO_TICKS: ScopeTicks = {};
const isTicked = (item: ScopeItem, ticks: ScopeTicks) =>
  ticks[itemKey(item)] ?? item.suggested;

/**
 * Comissões e indicadores que as escolhas do rascunho mudam de fato: o registro
 * participa dele E hoje conta em outro lugar.
 */
function scopeItems(
  draft: RouteDraft,
  meta: LoadedDetail,
  origins: ReadonlyMap<string, string>,
): ScopeItem[] {
  const build = (
    kind: ScopeItem["kind"],
    options: { id: string; label: string; tierOf?: string[] }[],
  ): ScopeItem[] =>
    options.flatMap(({ id, label, tierOf = [] }) => {
      let suggested = kind === "commission";
      const recordIds = [...draft].flatMap(([recordId, { to, extra }]) => {
        const impact = meta.impact[recordId];
        const now = (kind === "factor" ? impact?.factors : impact?.commissions)?.[id];
        if (now == null) return [];
        // undefined = aqui não há adicional; null = conta junto com os outros.
        const saved = kind === "commission" ? impact?.extras[id] : undefined;
        if (now !== to) return [recordId];
        if (saved === undefined || (!extra && saved == null)) return [];
        // Só corrigindo o motivo do que já é adicional em outra comissão: esta
        // aparece para quem quiser, mas não vem marcada.
        if (extra && saved == null && savedExtraAt(impact) != null) suggested = false;
        return [recordId];
      });
      if (recordIds.length === 0) return [];
      return [{ kind, id, label, recordIds, tierOf, suggested }];
    });
  const commissions = build("commission", meta.commissions);
  const factors = build("factor", meta.factors);
  // Sem comissão nenhuma em jogo e com um indicador só, não há o que perguntar.
  const noChoice =
    factors.length === 1 &&
    [...draft.keys()].every(
      (id) => Object.keys(meta.impact[id]?.commissions ?? {}).length === 0,
    );
  // "Contar no mês dele" é desfazer: o normal é voltar em todo lugar.
  const undoes = (id: string) => {
    const item = draft.get(id);
    return item?.to === (origins.get(id) ?? "here") && !item?.extra;
  };
  return [
    ...commissions,
    ...factors.map((i) => ({
      ...i,
      suggested: noChoice || i.recordIds.every(undoes),
    })),
  ];
}

/** O que está em tela: um indicador num mês. */
interface PanelView {
  factorId: string;
  year: number;
  month: number;
}

interface PanelData {
  view: PanelView;
  res: FactorDetailResult;
  /** Última resposta boa: indicadores, vigência e nome do plano. */
  meta: LoadedDetail | null;
}

const withResult =
  (view: PanelView, res: FactorDetailResult) =>
  (prev: PanelData | null): PanelData => ({
    view,
    res,
    meta: res.ok ? res : (prev?.meta ?? null),
  });

function fmtValue(v: number | null, money: boolean): string {
  if (v == null) return "—";
  return money ? fmtMoneyBRL(v) : fmtNumBR(v);
}

/** Onde o registro conta hoje (gravado), visto do mês em tela. */
function savedTarget(r: CompDetailRecordRow): RouteTarget {
  return r.excluded ? "none" : (r.movedTo ?? "here");
}

const fold = (s: string) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

function Note(props: { children: React.ReactNode }) {
  return (
    <p className="text-muted-foreground flex items-start gap-2 text-xs">
      <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
      <span>{props.children}</span>
    </p>
  );
}

function Summary(props: {
  detail: CompDetailFactor;
  extras: CompCommissionExtraBreakdown[];
}) {
  const { detail, extras } = props;
  const rows = detail.operands.flatMap((o) => o.rows);
  const listed = new Set(rows.map((r) => r.id)).size;
  const counted = new Set(rows.filter(rowCounts).map((r) => r.id)).size;
  // Lista cortada: o que se vê não é tudo, e a contagem viria menor.
  const truncated = detail.operands.some((o) => o.truncated);
  const diverge =
    detail.listedForCompare != null &&
    detail.realized != null &&
    Math.abs(detail.realized - detail.listedForCompare) >= 0.01;
  return (
    <div className="bg-muted/40 flex flex-col gap-2 rounded-md border p-3">
      <div className="flex flex-wrap gap-x-8 gap-y-2">
        <div>
          <div className="text-muted-foreground text-xs">Realizado</div>
          <div className="text-base font-semibold">
            {fmtValue(detail.realized, detail.money)}
          </div>
        </div>
        {/* Confronto NUMÉRICO — só existe com um número único a comparar. */}
        {detail.listedForCompare != null ? (
          <div>
            <div className="text-muted-foreground text-xs">
              Soma dos que contam
            </div>
            <div
              className={`text-base font-semibold${diverge ? " text-destructive" : ""}`}
            >
              {fmtValue(detail.listedForCompare, detail.money)}
            </div>
          </div>
        ) : null}
        {truncated ? null : (
          <div>
            <div className="text-muted-foreground text-xs">
              Registros que contam
            </div>
            <div className="text-base font-semibold">
              {counted === listed
                ? fmtNumBR(counted)
                : `${fmtNumBR(counted)} de ${fmtNumBR(listed)}`}
            </div>
          </div>
        )}
      </div>
      {/* Memória: a conta do valor e quanto cada unidade vale. */}
      {detail.payoutFormula ? (
        <p className="text-xs tabular-nums">{detail.payoutFormula}</p>
      ) : null}
      {/* Recolhida: a lista de registros é o assunto da tela, e a escada de
          faixas a empurrava para fora da vista. O valor fica no título. */}
      {detail.commissions.length > 0 ? (
        <details className="text-sm">
          <summary className="cursor-pointer text-xs font-medium">
            Como a comissão foi calculada (
            {fmtMoneyBRL(detail.commissions.reduce((a, c) => a + c.value, 0))})
          </summary>
          <div className="mt-2 flex flex-col gap-2">
            {detail.commissions.map((c) => (
              <CommissionBlock key={c.blockId} commission={c} />
            ))}
          </div>
        </details>
      ) : null}
      {/* Fora da conta acima, com a própria: é o que os separa das vendas. */}
      {extras.length > 0 ? (
        <div className="flex flex-col gap-2 border-t pt-2">
          <h3 className="text-xs font-medium">{DETAIL_EXTRAS_TITLE}</h3>
          {extras.map((x) => (
            <div key={`${x.blockId}:${x.recordId}`}>
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="font-medium">{x.title}</span>
                <span className="tabular-nums">{fmtMoneyBRL(x.value)}</span>
              </div>
              <CommissionExtraNote extra={x} />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Escada de faixas de um bloco de comissão, com a aplicada destacada. */
function CommissionBlock(props: { commission: CompDetailCommission }) {
  const c = props.commission;
  // Faixa por atingimento sem a meta declarada é percentual de coisa nenhuma.
  const meta =
    c.tierBy === "attainment"
      ? detailTargetNote(
          c.triggerLabel,
          c.triggerTarget,
          c.triggerRealized,
          c.triggerMoney,
        )
      : null;
  return (
    <div className="bg-background flex flex-col gap-2 rounded-md border p-3">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-sm font-semibold">{c.label}</h3>
        <span className="font-semibold">{fmtMoneyBRL(c.value)}</span>
      </div>
      {c.formula ? <p className="text-xs tabular-nums">{c.formula}</p> : null}
      <p className="text-muted-foreground text-xs">{c.tierNote}</p>
      {meta ? <p className="text-xs font-medium">{meta}</p> : null}
      <div className="overflow-x-auto rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Faixa</TableHead>
              <TableHead className="text-right">
                {c.kind === "pct" ? "Taxa" : "Valor"}
              </TableHead>
              <TableHead>Situação</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {c.tiers.map((t, i) => (
              <TableRow
                key={`${i}-${t.fromPct}`}
                className={t.applied ? "font-semibold" : undefined}
              >
                <TableCell>
                  {detailTierLabel(
                    t.fromPct,
                    c.tierBy,
                    c.triggerMoney,
                    c.triggerTarget,
                  )}
                </TableCell>
                <TableCell className="text-right whitespace-nowrap">
                  {detailTierValue(t, c.kind)}
                </TableCell>
                <TableCell
                  className={
                    t.applied ? undefined : "text-muted-foreground text-xs"
                  }
                >
                  {detailTierMark(t.applied, t.reached)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

/** Opções comuns a todo "Conta em" do painel. */
interface RouteMenuContext {
  ym: string;
  bringTo: string | null;
  blockedReason: (year: number, month: number) => string | null;
  limitNote: string | null;
  disabled: boolean;
}

/** Bloco de UM operando: cabeçalho, avisos, tabela paginada e subtotal. */
function OperandBlock(props: {
  operand: CompDetailOperand;
  money: boolean;
  showLabel: boolean;
  /** Texto buscado, já sem acento e em minúsculas ("" = tudo). */
  query: string;
  draft: RouteDraft;
  menu: RouteMenuContext;
  impact: Record<string, CompDetailImpact>;
  /**
   * Escolhe (no rascunho) onde estes registros contam. `extra` ausente = cada um
   * segue pago como já é (só o mês muda).
   */
  onRoute: (rows: CompDetailRecordRow[], to: RouteTarget, extra?: boolean) => void;
}) {
  const { operand, money, draft, menu, impact, onRoute } = props;
  const rows = props.query
    ? operand.rows.filter((r) => fold(r.title).includes(props.query))
    : operand.rows;
  // Bloco fundido: a coluna do responsável dá lugar à composição da linha.
  const merged = operand.mergedFrom.length > 0;
  // Indicador que só define a faixa (ou só tem atingimento) não diz quanto cada
  // registro rende: uma coluna inteira de "—" seria lida como dado faltando.
  const paysPerRecord = operand.rows.some((r) => r.contribution != null);
  const [pageRaw, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const page = Math.min(pageRaw, pages - 1);
  const slice = rows.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="flex flex-col gap-1">
          {props.showLabel ? (
            <h3 className="text-sm font-semibold">{operand.label}</h3>
          ) : null}
          <p className="text-muted-foreground text-xs">{operand.aggNote}</p>
        </div>
        {rows.length > 1 ? (
          <RecordRouteMenu
            ariaLabel={`Mudar onde contam os ${rows.length} registros da lista`}
            value={null}
            label={`Mudar todos (${fmtNumBR(rows.length)})`}
            extraAllowed={rows.some((r) => takesExtra(impact[r.id]))}
            {...menu}
            onChange={(to, extra) => onRoute(rows, to, extra)}
          />
        ) : null}
      </div>
      {operand.warnings.map((w, i) => (
        <Note key={`${i}-${w}`}>{w}</Note>
      ))}
      {rows.length === 0 ? (
        <p className="text-muted-foreground text-sm">
          {operand.rows.length === 0
            ? DETAIL_EMPTY_NOTE
            : "Nenhum registro com esse nome nesta lista."}
        </p>
      ) : (
        <>
          <div className="overflow-x-auto rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Conta em</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Registro</TableHead>
                  <TableHead>Base</TableHead>
                  <TableHead>{merged ? "Descrição" : "Responsável"}</TableHead>
                  <TableHead>Etapa</TableHead>
                  <TableHead className="text-right">
                    {operand.valueLabel}
                  </TableHead>
                  {paysPerRecord ? (
                    <TableHead className="text-right">Vale</TableHead>
                  ) : null}
                </TableRow>
              </TableHeader>
              <TableBody>
                {slice.map((r) => {
                  const chosen = draft.get(r.id);
                  const to = chosen?.to ?? savedTarget(r);
                  // Conta aqui para o indicador ou para alguma comissão: nos
                  // dois casos ele entra na remuneração deste mês.
                  const counts =
                    to === "here" ||
                    (!draft.has(r.id) &&
                      r.commissions.some((c) => c.to === "here"));
                  const tags = draft.has(r.id)
                    ? []
                    : detailCommissionTags(
                        r.commissions,
                        Object.keys(impact[r.id]?.commissions ?? {}).length > 1,
                      );
                  return (
                    <TableRow
                      key={r.id}
                      className={counts ? undefined : "text-muted-foreground"}
                    >
                      <TableCell>
                        <RecordRouteMenu
                          ariaLabel={`Onde ${r.title} conta`}
                          value={to}
                          changed={draft.has(r.id)}
                          returnTo={r.movedFrom ?? r.origin}
                          extraAllowed={takesExtra(impact[r.id])}
                          extraAt={
                            chosen
                              ? chosen.extra
                                ? chosen.to
                                : null
                              : savedExtraAt(impact[r.id])
                          }
                          {...menu}
                          onChange={(next, extra) => onRoute([r], next, extra)}
                        />
                        {tags.map((t) => (
                          <span
                            key={t}
                            className="mt-1 block max-w-48 text-xs font-medium text-amber-700 dark:text-amber-400"
                          >
                            {t}
                          </span>
                        ))}
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        {r.date}
                      </TableCell>
                      <TableCell>
                        {r.title}
                        {r.movedFrom ? (
                          <span className="block text-xs font-medium text-amber-700 dark:text-amber-400">
                            {detailMovedFromTag(r.movedFrom)}
                          </span>
                        ) : r.origin ? (
                          <span className="block text-xs font-medium text-amber-700 dark:text-amber-400">
                            {detailOnlyCommissionTag(r.origin)}
                          </span>
                        ) : null}
                      </TableCell>
                      <TableCell>{r.sourceLabel}</TableCell>
                      <TableCell>
                        {merged && r.parts.length > 0
                          ? detailRowPartsNote(r.parts, money)
                          : r.responsibleLabel}
                      </TableCell>
                      <TableCell>{r.stage}</TableCell>
                      <TableCell className="text-right whitespace-nowrap">
                        {r.value != null
                          ? fmtValue(r.value, money)
                          : r.valueText}
                      </TableCell>
                      {paysPerRecord ? (
                        <TableCell className="text-right whitespace-nowrap">
                          {counts && r.contribution != null
                            ? fmtMoneyBRL(r.contribution)
                            : "—"}
                        </TableCell>
                      ) : null}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm">
              <span className="text-muted-foreground">Subtotal: </span>
              {/* Partes de unidades diferentes não somam num número só — as
                  parcelas ficam à vista em vez de um total sem significado. */}
              <span className="font-semibold">
                {operand.sumParts.length > 0
                  ? detailSumPartsNote(operand.sumParts)
                  : fmtValue(operand.listedSum, money)}
              </span>
            </span>
            {pages > 1 ? (
              <span className="flex items-center gap-2">
                <span className="text-muted-foreground text-xs">
                  Página {page + 1} de {pages}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={page === 0}
                  onClick={() => setPage(page - 1)}
                >
                  Anterior
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={page >= pages - 1}
                  onClick={() => setPage(page + 1)}
                >
                  Próxima
                </Button>
              </span>
            ) : null}
          </div>
        </>
      )}
    </div>
  );
}

/** O que já foge do padrão neste mês, em frases (as mesmas da planilha). */
function AdjustmentNotes(props: { detail: CompDetailFactor }) {
  const byId = new Map(
    props.detail.operands.flatMap((o) => o.rows).map((r) => [r.id, r]),
  );
  const all = [...byId.values()];
  // Quem está aqui só por causa de uma comissão não saiu do indicador: nunca
  // foi deste mês para ele.
  const rows = all.filter((r) => r.movedFrom != null || r.origin == null);
  const excluded = rows.filter((r) => r.excluded).length;
  const out = rows.flatMap((r) => (r.movedTo && !r.excluded ? [r.movedTo] : []));
  const brought = rows.flatMap((r) =>
    r.movedFrom && rowCounts(r) ? [r.movedFrom] : [],
  );
  const byCommission = new Map<string, RouteItem[]>();
  for (const c of all.flatMap((r) => r.commissions))
    byCommission.set(c.label, [...(byCommission.get(c.label) ?? []), c]);
  const notes = [
    ...(excluded > 0 ? [detailExcludedNote(excluded)] : []),
    ...(out.length > 0 ? [detailMovedOutNote(out)] : []),
    ...(brought.length > 0 ? [detailMovedInNote(brought)] : []),
    ...[...byCommission].map(([label, list]) => detailCommissionNote(label, list)),
  ];
  return notes.map((n) => (
    <p key={n} className="text-muted-foreground text-xs">
      {n}
    </p>
  ));
}

/** Uma das duas listas do rodapé, com "Marcar todos" quando há mais de um item. */
function ScopeGroup(props: {
  title: string;
  hint: string;
  items: ScopeItem[];
  chosen: number;
  ticks: ScopeTicks;
  disabled: boolean;
  onTick: (items: ScopeItem[], on: boolean) => void;
}) {
  const { items, ticks } = props;
  if (items.length === 0) return null;
  const all = items.every((i) => isTicked(i, ticks));
  return (
    <fieldset className="flex min-w-64 flex-1 flex-col gap-2 rounded-md border p-3">
      <legend className="px-1 font-medium">{props.title}</legend>
      <div className="flex items-start justify-between gap-2">
        <span className="text-muted-foreground text-xs">{props.hint}</span>
        {items.length > 1 ? (
          <button
            type="button"
            className="text-primary text-xs whitespace-nowrap hover:underline disabled:opacity-60"
            disabled={props.disabled}
            onClick={() => props.onTick(items, !all)}
          >
            {all ? "Desmarcar todos" : "Marcar todos"}
          </button>
        ) : null}
      </div>
      {items.map((item) => {
        const count = routeItemCount(item.recordIds.length, props.chosen);
        return (
          <label
            key={itemKey(item)}
            className="flex cursor-pointer items-start gap-2"
          >
            <Checkbox
              className="mt-0.5"
              checked={isTicked(item, ticks)}
              disabled={props.disabled}
              onCheckedChange={(v) => props.onTick([item], v === true)}
            />
            <span>
              {item.label}{" "}
              {count ? (
                <span className="text-muted-foreground">({count})</span>
              ) : null}
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}

/** Rodapé fixo: o que mudou, onde vale e o botão que faz valer. */
function ApplyBar(props: {
  draft: RouteDraft;
  ym: string;
  items: ScopeItem[];
  ticks: ScopeTicks;
  onTick: (items: ScopeItem[], on: boolean) => void;
  /** Pagar à parte: os campos, ou null quando nada marcado aceita. */
  extra: React.ReactNode;
  /** Há taxa digitada que não é um número. */
  invalid: boolean;
  applying: boolean;
  onDiscard: () => void;
  onApply: () => void;
}) {
  const { items, ticks, applying } = props;
  const of = (kind: ScopeItem["kind"]) => items.filter((i) => i.kind === kind);
  const ticked = items.filter((i) => isTicked(i, ticks));
  const missing = ticked.length === 0;
  const targets = [...props.draft.values()];
  const notes = routeScopeNotes({
    commissions: ticked.filter((i) => i.kind === "commission").map((i) => i.label),
    factors: ticked.filter((i) => i.kind === "factor"),
    keptCommissions: of("commission")
      .filter((i) => !isTicked(i, ticks))
      .map((i) => i.label),
    // O adicional diz a taxa dele nos próprios campos.
    otherMonth: targets.some(
      ({ to, extra }) => to !== "here" && to !== "none" && !extra,
    ),
  });
  const group = {
    chosen: props.draft.size,
    ticks,
    disabled: applying,
    onTick: props.onTick,
  };
  return (
    <div className="bg-background sticky bottom-0 flex max-h-[60dvh] flex-col gap-3 overflow-y-auto border-t py-3 text-sm">
      <p className="font-medium">{routeDraftNote(targets, props.ym)}</p>
      {/* Um item só, já marcado, não é pergunta: não há o que escolher. */}
      {items.length > 1 || items.some((i) => !i.suggested) ? (
        <div role="group" aria-label="Onde isso vale" className="flex flex-col gap-1">
          <p>Marque onde isso vale:</p>
          <div className="flex flex-wrap gap-3">
            <ScopeGroup
              title={ROUTE_COMMISSIONS_TITLE}
              hint={ROUTE_COMMISSIONS_HINT}
              items={of("commission")}
              {...group}
            />
            <ScopeGroup
              title={ROUTE_FACTORS_TITLE}
              hint={ROUTE_FACTORS_HINT}
              items={of("factor")}
              {...group}
            />
          </div>
        </div>
      ) : null}
      {props.extra}
      {notes.length > 0 ? (
        <div aria-live="polite" className="flex flex-col gap-0.5 text-xs">
          {notes.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </div>
      ) : null}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-muted-foreground text-xs">
          {missing
            ? "Marque pelo menos uma comissão ou um indicador para aplicar."
            : props.invalid
              ? "Corrija o número do adicional para aplicar."
              : "O cálculo só muda quando você aplicar. Para trocar de indicador ou de mês, aplique ou descarte antes."}
        </span>
        <span className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={applying}
            onClick={props.onDiscard}
          >
            Descartar
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={applying || missing || props.invalid}
            onClick={props.onApply}
          >
            {applying ? "Recalculando…" : "Aplicar e recalcular"}
          </Button>
        </span>
      </div>
    </div>
  );
}

async function loadView(
  target: CompDetailTarget,
  view: PanelView,
): Promise<FactorDetailResult> {
  try {
    return await loadCompFactorDetail({
      planId: target.planId,
      memberId: target.memberId,
      memberLabel: target.memberLabel,
      ...view,
    });
  } catch {
    return {
      ok: false,
      message: "Não deu para carregar os registros. Tente abrir de novo.",
    };
  }
}

/**
 * Corpo do painel — montado com `key` do alvo, então o estado nasce limpo a
 * cada abertura. Trocar de indicador ou de mês muda `view`: o resultado que
 * chegou para OUTRA view não é exibido (`current` nulo = carregando), mas o que
 * ele sabe do plano (indicadores, vigência) continua na tela.
 */
function PanelBody(props: {
  target: CompDetailTarget;
  year: number;
  month: number;
  draft: RouteDraft;
  setDraft: (draft: RouteDraft) => void;
}) {
  const { target, draft, setDraft } = props;
  const pageYm = ymKey(props.year, props.month);
  const [view, setView] = useState<PanelView>({
    factorId: target.factorId,
    year: props.year,
    month: props.month,
  });
  const [loaded, setLoaded] = useState<PanelData | null>(null);
  const [query, setQuery] = useState("");
  const [ticks, setTicks] = useState<ScopeTicks>(NO_TICKS);
  const [typed, setTyped] = useState<ExtraTyped>(NO_TYPED);
  const [applying, setApplying] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => {
    let alive = true;
    void loadView(target, view).then((res) => {
      if (alive) setLoaded(withResult(view, res));
    });
    return () => {
      alive = false;
    };
  }, [target, view]);

  const current = loaded?.view === view ? loaded.res : null;
  const detail = current?.ok ? current.detail : null;
  const meta = loaded?.meta ?? null;
  const ym = ymKey(view.year, view.month);
  const away = ym !== pageYm;
  const dirty = draft.size > 0;

  const vigencia = { vigencia: meta?.vigencia ?? undefined };
  const limit = vigenciaLabel(vigencia);
  const blockedReason = (y: number, m: number) =>
    planCoversMonth(vigencia, y, m) ? null : `O plano não vale neste mês (${limit}).`;

  // Trocar de indicador ou de mês com escolhas pendentes as perderia — os
  // controles ficam travados e o rodapé diz o que fazer.
  const locked = dirty || applying;
  const goTo = (next: Partial<PanelView>) => {
    setSaved([]);
    setView({ ...view, ...next });
  };
  const shift = (delta: number) => addMonths(view.year, view.month, delta);
  const monthButton = (delta: number, label: string, Icon: typeof ChevronLeft) => {
    const next = shift(delta);
    const blocked = blockedReason(next.year, next.month);
    return (
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="size-7"
        aria-label={label}
        title={blocked ?? undefined}
        disabled={locked || blocked != null}
        onClick={() => goTo(next)}
      >
        <Icon className="size-4" />
      </Button>
    );
  };

  // O alcance vale para UMA leva: sem limpar, a próxima mudança já viria com a
  // resposta da anterior marcada e valeria para o que ninguém escolheu.
  const clearDraft = () => {
    setDraft(NO_DRAFT);
    setTicks(NO_TICKS);
    setTyped(NO_TYPED);
  };

  const impact = current?.ok ? current.impact : {};
  const origins = new Map(
    (detail?.operands ?? [])
      .flatMap((o) => o.rows)
      .flatMap((r) => {
        const from = r.movedFrom ?? r.origin;
        return from ? [[r.id, from] as const] : [];
      }),
  );
  const items = current?.ok ? scopeItems(draft, current, origins) : [];

  const route = (
    rows: { id: string; saved: RouteTarget }[],
    to: RouteTarget | null,
    extra?: boolean,
  ) => {
    const next = new Map(draft);
    for (const r of rows) {
      const now = impact[r.id];
      // "Mudar todos" para adicional pula quem não tem como ser um.
      if (extra && !takesExtra(now)) continue;
      const before = draft.get(r.id);
      const target = to ?? before?.to ?? r.saved;
      const asExtra =
        target !== "none" &&
        takesExtra(now) &&
        (extra ?? (before ? before.extra === true : savedExtraAt(now) != null));
      // É mudança se ALGUM indicador ou comissão dele conta hoje em outro lugar:
      // só o indicador da tela estar igual não basta para desfazer a comissão.
      // Adicional nunca é "igual": escolhê-lo de novo é abrir o motivo e a taxa.
      const same =
        !asExtra &&
        savedExtraAt(now) == null &&
        (now
          ? [...Object.values(now.factors), ...Object.values(now.commissions)].every(
              (t) => t === target,
            )
          : r.saved === target);
      if (same) next.delete(r.id);
      else next.set(r.id, { to: target, ...(asExtra ? { extra: true } : {}) });
    }
    setSaved([]);
    if (next.size === 0) clearDraft();
    else setDraft(next);
  };

  const ticked = items.filter((i) => isTicked(i, ticks));

  // Pagar à parte: vale para os escolhidos que contam em algum mês, nas comissões
  // marcadas que multiplicam o valor de cada registro.
  const extraIds = [...draft].flatMap(([id, item]) => (item.extra ? [id] : []));
  const savedExtra = (id: string, blockId: string): CompCommissionExtra | null =>
    impact[id]?.extras[blockId] ?? null;
  const tickedCommissions = ticked.filter((i) => i.kind === "commission");
  const optionOf = (id: string) =>
    meta?.commissions.find((c) => c.id === id)?.extra;
  const extraCandidates = [...draft].flatMap(([id, item]) =>
    item.to !== "none" &&
    tickedCommissions.some(
      (i) => i.recordIds.includes(id) && impact[id]?.extras[i.id] !== undefined,
    )
      ? [id]
      : [],
  );
  const extraFields = tickedCommissions.flatMap((i): ExtraRateField[] => {
    const option = optionOf(i.id);
    const ids = extraIds.filter(
      (id) => i.recordIds.includes(id) && impact[id]?.extras[i.id] !== undefined,
    );
    if (!option || ids.length === 0) return [];
    const here = ids.every((id) => draft.get(id)?.to === "here");
    return [
      { id: i.id, label: i.label, kind: option.kind, rate: here ? option.rate : undefined },
    ];
  });
  /** O motivo gravado do registro (o mesmo em toda comissão marcada com ele). */
  const savedReason = (id: string) =>
    Object.values(impact[id]?.extras ?? {}).find((x) => x?.reason)?.reason ?? "";
  const extraForm: ExtraForm = {
    reason: typed.reason ?? common(extraIds.map(savedReason)) ?? null,
    rates: Object.fromEntries(
      extraFields.map((f) => {
        const rates = extraIds.map((id) => savedExtra(id, f.id)?.rate ?? null);
        const same = common(rates);
        return [
          f.id,
          typed.rates?.[f.id] ??
            (same === undefined ? null : same == null ? "" : fmtNumBR(same)),
        ];
      }),
    ),
  };
  const invalidRate = extraFields.some(
    (f) => parseExtraRate(extraForm.rates[f.id] ?? "", f.kind) === undefined,
  );
  /** O que vai gravado no adicional deste registro. */
  const extraOf = (recordId: string): NonNullable<RouteChange["extra"]> => ({
    reason: typed.reason ?? savedReason(recordId),
    rates: Object.fromEntries(
      extraFields.flatMap((f) => {
        const text = typed.rates?.[f.id];
        const rate =
          text === undefined
            ? savedExtra(recordId, f.id)?.rate
            : parseExtraRate(text, f.kind);
        return rate == null ? [] : [[f.id, rate] as const];
      }),
    ),
  });
  const withoutExtra = tickedCommissions
    .filter((i) =>
      extraIds.some(
        (id) => i.recordIds.includes(id) && impact[id]?.extras[i.id] === undefined,
      ),
    )
    .map((i) => i.label);

  const apply = async () => {
    // Cada registro leva só o que ele mesmo muda: marcar "Vendas Outbound" para
    // dois não põe na conta de Outbound o que não é Outbound.
    const idsOf = (kind: ScopeItem["kind"], recordId: string) =>
      ticked
        .filter((i) => i.kind === kind && i.recordIds.includes(recordId))
        .map((i) => i.id);
    const changes: RouteChange[] = [...draft].map(([recordId, item]) => ({
      recordId,
      to: item.to,
      factorIds: idsOf("factor", recordId),
      commissionIds: idsOf("commission", recordId),
      ...(item.extra ? { extra: extraOf(recordId) } : {}),
    }));
    setApplying(true);
    try {
      const res = await saveRecordRoutes({
        planId: target.planId,
        responsibleId: target.memberId,
        year: view.year,
        month: view.month,
        changes,
      });
      if (!res.ok) notifyActionError("Aplicar registros", res.message);
      if (!res.ok && !res.saved) return;
      // Recarrega aqui (no handler, não num efeito): o realizado, a comissão e
      // a soma voltam do servidor já com as escolhas valendo.
      setLoaded(withResult(view, await loadView(target, view)));
      clearDraft();
      if (res.ok) setSaved(routeSavedNotes(res));
    } catch {
      notifyActionError("Aplicar registros", "Não foi possível gravar.");
    } finally {
      setApplying(false);
    }
  };

  const factors = meta?.factors ?? [];
  // Só quando ESTA lista não mostra ajuste nenhum: senão a frase mandaria
  // procurar em outro lugar o que já está à vista aqui.
  const adjustedHere = (detail?.operands ?? [])
    .flatMap((o) => o.rows)
    .some((r) => !rowCounts(r) || r.movedFrom != null || r.commissions.length > 0);
  const adjustedElsewhere = adjustedHere
    ? []
    : factors
        .filter((f) => f.id !== view.factorId && f.adjusted > 0)
        .map((f) => f.label);
  const totalRows = (detail?.operands ?? []).reduce(
    (a, o) => a + o.rows.length,
    0,
  );
  const menu: RouteMenuContext = {
    ym,
    bringTo: away ? pageYm : null,
    blockedReason,
    limitNote: limit ? `Este plano vale ${limit}.` : null,
    disabled: applying,
  };
  const previous = shift(-1);
  const previousBlocked = blockedReason(previous.year, previous.month);

  return (
    <>
      <SheetHeader className="pb-0">
        <SheetTitle>Registros que contam — {target.memberLabel}</SheetTitle>
        <SheetDescription>
          {meta ? `${meta.planName} · ` : ""}
          remuneração de {detailMonthText(ym)}
        </SheetDescription>
      </SheetHeader>

      <div className="flex flex-col gap-4 px-4 pb-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <div className="flex items-center gap-1">
            {monthButton(-1, "Mês anterior", ChevronLeft)}
            <span className="min-w-32 text-center text-sm font-medium">
              {monthKeyLabel(ym)}
            </span>
            {monthButton(1, "Próximo mês", ChevronRight)}
          </div>
          {away ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={locked}
              onClick={() => goTo({ year: props.year, month: props.month })}
            >
              <Undo2 className="size-4" /> Voltar para {detailMonthText(pageYm)}
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={locked || previousBlocked != null}
              onClick={() => goTo(previous)}
            >
              <CalendarPlus className="size-4" /> Trazer registro de outro mês
            </Button>
          )}
          {/* Botão desabilitado não mostra dica: o motivo fica escrito. */}
          {!away && previousBlocked != null ? (
            <span className="text-muted-foreground text-xs">
              {menu.limitNote}
            </span>
          ) : null}
        </div>

        {factors.length > 1 ? (
          <div
            role="group"
            aria-label="Indicador"
            className="flex flex-wrap items-center gap-1.5"
          >
            {factors.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={f.id === view.factorId}
                disabled={locked && f.id !== view.factorId}
                className={cn(
                  "flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors disabled:opacity-50",
                  f.id === view.factorId
                    ? "border-primary bg-primary/10 font-medium"
                    : "text-muted-foreground hover:bg-accent",
                )}
                onClick={() => {
                  if (f.id !== view.factorId) goTo({ factorId: f.id });
                }}
              >
                {f.label}
                {f.adjusted > 0 ? (
                  <span
                    className="rounded-full bg-amber-500/15 px-1.5 text-xs text-amber-700 dark:text-amber-400"
                    title="Registros que não contam ou contam em outro mês"
                  >
                    {f.adjusted}
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        ) : null}

        {away ? (
          <p className="bg-primary/10 rounded-md p-3 text-sm">
            Você está em {detailMonthText(ym)}. Para levar um registro daqui,
            abra &quot;Conta em&quot; na linha dele e escolha &quot;Contar em{" "}
            {detailMonthText(pageYm)}&quot;.
          </p>
        ) : null}

        {current == null ? (
          <p className="text-muted-foreground text-sm">Carregando registros…</p>
        ) : null}
        {current && !current.ok ? (
          <p className="text-destructive text-sm">{current.message}</p>
        ) : null}

        {detail && meta ? (
          <>
            <p className="text-sm">
              {routeIntroNote(
                ym,
                meta.apurado,
                meta.commissions.length > 0,
                Object.values(impact).some(takesExtra),
              )}
            </p>
            <Summary detail={detail} extras={current?.ok ? current.extras : []} />
            {detail.manual.length > 0 ? (
              <p className="flex items-start gap-2 rounded-md border border-amber-500/50 bg-amber-500/10 p-3 text-sm">
                <AlertTriangle className="mt-0.5 size-4 shrink-0" />
                <span>{detailManualNote(detail.manual)}</span>
              </p>
            ) : null}
            <AdjustmentNotes detail={detail} />
            {adjustedElsewhere.length > 0 ? (
              <p className="text-muted-foreground text-xs">
                {detailElsewhereNote(adjustedElsewhere)}
              </p>
            ) : null}
            {detail.warnings.map((w, i) => (
              <Note key={`${i}-${w}`}>{w}</Note>
            ))}
            {totalRows > SEARCH_FROM ? (
              <Input
                type="search"
                aria-label="Buscar registro"
                placeholder="Buscar registro pelo nome"
                className="max-w-sm"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            ) : null}
            {detail.operands.length === 0 ? (
              <p className="text-muted-foreground text-sm">
                {DETAIL_EMPTY_NOTE}
              </p>
            ) : (
              detail.operands.map((op, i) => (
                <OperandBlock
                  key={`${view.factorId}-${ym}-${i}-${op.label}`}
                  operand={op}
                  money={detail.money}
                  showLabel={detail.operands.length > 1}
                  query={totalRows > SEARCH_FROM ? fold(query.trim()) : ""}
                  draft={draft}
                  impact={impact}
                  menu={menu}
                  onRoute={(rows, to, extra) =>
                    route(
                      rows.map((r) => ({ id: r.id, saved: savedTarget(r) })),
                      to,
                      extra,
                    )
                  }
                />
              ))
            )}
            {dirty ? (
              <ApplyBar
                draft={draft}
                ym={ym}
                items={items}
                ticks={ticks}
                onTick={(list, on) =>
                  setTicks({
                    ...ticks,
                    ...Object.fromEntries(list.map((i) => [itemKey(i), on])),
                  })
                }
                extra={
                  extraCandidates.length > 0 ? (
                    <ExtraFields
                      checked={
                        extraIds.length === 0
                          ? false
                          : extraCandidates.every((id) => draft.get(id)?.extra)
                            ? true
                            : "indeterminate"
                      }
                      onChecked={(on) =>
                        route(
                          extraCandidates.map((id) => ({ id, saved: "here" })),
                          null,
                          on,
                        )
                      }
                      fields={extraFields}
                      form={extraForm}
                      onReason={(reason) => setTyped({ ...typed, reason })}
                      onRate={(id, text) =>
                        setTyped({ ...typed, rates: { ...typed.rates, [id]: text } })
                      }
                      blockedNote={
                        withoutExtra.length > 0
                          ? routeExtraBlockedNote(withoutExtra)
                          : null
                      }
                      disabled={applying}
                    />
                  ) : null
                }
                invalid={invalidRate}
                applying={applying}
                onDiscard={clearDraft}
                onApply={() => void apply()}
              />
            ) : null}
            {/* No lugar da barra que acabou de ser usada: no topo, quem rolou a
                lista até o registro não veria que há mês por recalcular. */}
            {saved.length > 0 ? (
              <div className="bg-background sticky bottom-0 border-t py-3">
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-md border border-emerald-600/40 bg-emerald-500/10 p-3 text-sm"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                  <div className="flex flex-col gap-1">
                    {saved.map((n) => (
                      <p key={n}>{n}</p>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </>
        ) : null}
      </div>
    </>
  );
}

export function CompDetailPanel(props: CompDetailPanelProps) {
  const { target } = props;
  // O rascunho mora aqui porque fechar precisa saber dele: sem a pergunta, um
  // clique fora do painel jogaria as escolhas fora sem aviso.
  const [draft, setDraft] = useState<RouteDraft>(NO_DRAFT);
  const [confirming, setConfirming] = useState(false);
  const close = () => {
    setConfirming(false);
    setDraft(NO_DRAFT);
    props.onClose();
  };
  return (
    <Sheet
      open={target != null}
      onOpenChange={(open) => {
        if (open) return;
        if (draft.size > 0) setConfirming(true);
        else close();
      }}
    >
      <ResizableSheetContent
        storageKey="comp-detail-panel"
        defaultWidth={960}
        className="flex flex-col gap-4 overflow-y-auto"
      >
        {target ? (
          <PanelBody
            key={`${target.planId}:${target.factorId}:${target.memberId}:${props.year}-${props.month}`}
            target={target}
            year={props.year}
            month={props.month}
            draft={draft}
            setDraft={setDraft}
          />
        ) : null}
        {/* DENTRO do painel de propósito: fora da árvore dele, o clique em
            "Voltar para a lista" também contava como clique fora do painel —
            que reabria esta mesma pergunta, sem saída. */}
        <ConfirmDialog
          open={confirming}
          onOpenChange={setConfirming}
          title="Fechar sem aplicar?"
          description="As escolhas que você fez nesta lista ainda não foram gravadas."
          cancelLabel="Voltar para a lista"
          actionLabel="Fechar sem aplicar"
          onConfirm={close}
        />
      </ResizableSheetContent>
    </Sheet>
  );
}
