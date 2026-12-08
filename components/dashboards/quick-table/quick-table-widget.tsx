// Versão: 1.7 | Data: 02/10/2026
// v1.7 (02/10/2026): METAS — a Tabela Livre absorveu a Tabela de metas.
//   (a) colunas de meta (um mês por coluna) e linhas ligadas a indicador
//       vêm do `runQuickTable` (goals); a meta é editada na célula (admin +
//       `goals.editable`) com otimista + `saveQuickTableGoal` em background;
//   (b) com `quickTable.display` e fora do "Editar layout", a tabela usa a
//       marcação da antiga Tabela de metas (presentation-table.tsx —
//       paridade visual); no Editar layout fica a grade de planilha;
//   (c) avisa prontidão ao pré-render do modo Apresentar (useWarmupReady);
//   (d) o painel de linha liga a linha a um indicador (RowPanel).
// v1.6 (02/10/2026): tamanhos de fonte fixos (10px/11px em classe) trocados
//   pela escala nomeada text-2xs/text-micro (globals.css); guarda em
//   tests/no-arbitrary-font-size.test.ts.
// Versão: 1.5 | Data: 08/09/2026
// v1.5 (08/09/2026): o "Atualizando…" (dim + spinner) ficou restrito ao
//   refetch causado pelo USUÁRIO (useRefetchOrigin sobre scopeKey+config). O
//   dataTick do event bus — que chega do realtime a cada rodada do sync do
//   Bitrix (pg-cron a cada minuto) — re-busca em SILÊNCIO, com os dados
//   antigos em tela; resultado idêntico ao atual nem re-renderiza.
// v1.4 (06/09/2026): cálculo entre células ficou DESCOBRÍVEL — barra de
//   fórmula "fx" (endereço + conteúdo CRU da célula selecionada, editável,
//   com ajuda de sintaxe), régua A/B/C + números de linha visíveis para quem
//   digita (não só no "Editar layout") e, durante a digitação de "=…", realce
//   das células citadas + clique/arrasto na grade inserindo o endereço/
//   intervalo no ponto do cursor. Estado de edição ÚNICO (`editing.source`
//   diz qual input tem o foco: a célula ou a barra). Barra+régua saem com
//   `appearance.table.formulaBar: false` (e nunca aparecem no snapshot).
// v1.3 (21/07/2026): fetch deferido re-dispara pelo FINGERPRINT de escopo da
//   page (prop scopeKey — cobre filtros persistidos no banco, __qf__, que não
//   mudam a URL) + pelo event bus de dados (realtime/mutações); enquanto
//   re-busca com dados antigos em tela, exibe estado "Atualizando…" (dim +
//   spinner) p/ o usuário não confundir dado obsoleto com o recorte novo.
// Widget "Tabela Livre" (visual_type 'tabela_editavel'): planilha editável no
// dashboard. Renderiza a matriz de lib/widgets/quick-table/model.ts; células
// livres são digitáveis por qualquer visualizador (bloqueio por papel via
// editableRoles, validado também na server action saveQuickTableCells). UX de
// planilha: clique seleciona, digitar substitui, duplo-clique/Enter/F2 edita,
// setas navegam, Delete limpa, Esc cancela. Persistência otimista: override
// local + saveQuickTableCells + router.refresh() com debounce (a action não
// revalida, p/ digitação fluida — mesmo padrão do saveWidgetSettings).
// v1.1 (15/07/2026): edição de ESTRUTURA no modo Editar layout (dono/admin):
//   botões "+" de linha/coluna, painel de coluna (rótulo/tipo/papéis) e de
//   linha (excluir), redimensionar coluna/linha (appearance.colWidths/
//   rowHeights) e aparência por clique-direito (cor/alinhamento por
//   coluna/linha/célula, via ContextMenu/ColorPopover compartilhados).
// v1.2 (16/07/2026): clique-direito em célula/seleção abre DIRETO o popover de
//   aparência (fundo/texto/borda + alinhamento; atalhos p/ linha/coluna),
//   mesmo fora do Editar layout; borda por célula (appearance.cellBorders);
//   flutuantes via BodyPortal (fix: fixed dentro do transform do RGL).
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { Copy, Eraser, Loader2, Palette, Plus, Settings2 } from "lucide-react";

import { cn } from "@/lib/utils";
import type { AvailableField } from "@/lib/widgets/fields";
import type { DateFormat } from "@/lib/widgets/format";
import type {
  AppearanceSettings,
  ColorPair,
  QuickTableColumn,
  QuickTableRow,
  TableAlign,
  Widget,
} from "@/lib/widgets/types";
import { alignClass, resolveAlign } from "@/lib/widgets/appearance";
import {
  buildQuickTableMatrix,
  cellKey,
  classifyCellRaw,
  newColId,
  newRowId,
  quickTableBI,
  type QTCell,
  type QTCellValue,
  type QTMatrix,
} from "@/lib/widgets/quick-table/model";
import {
  cellRefsInSource,
  colLetter,
  computeCellFormulas,
  formatFormulaResult,
  type CellFormulaOutput,
} from "@/lib/widgets/quick-table/cell-formulas";
import { saveQuickTableCells } from "@/app/(app)/dashboards/actions";
import {
  BUS_REFETCH_DELAY_MS,
  useRefetchOrigin,
} from "@/lib/feedback/use-refetch-origin";
import { emitDataChanged, useDataChanged } from "@/lib/tasks/events";
import {
  runQuickTable,
  type QuickTableResult,
} from "@/app/(app)/dashboards/quick-table-actions";
import {
  BodyPortal,
  ColorPopover,
  ContextMenu,
  MenuBtn,
  ResizeHandle,
  type ColorScope,
} from "../appearance-editing";
import { useFontScale } from "../font-scale-context";
import { FONT_DEFAULTS, fontStyle } from "@/lib/widgets/fonts";
import { ColumnPanel, RowPanel, useQuickTableConfig } from "./column-panel";
import { QuickTableFormulaBar } from "./formula-bar";
import { useSnapshotMode } from "@/components/snapshots/snapshot-mode";
import { useBackgroundSave } from "@/lib/feedback/use-background-save";
import { useWarmupReady } from "../presentation-warmup";
import { usePresenting } from "../presenting-context";
import {
  goalTargetKey,
  parseTypedGoal,
  quickTableHasGoals,
} from "@/lib/widgets/quick-table/goals";
import { saveQuickTableGoal } from "@/app/(app)/dashboards/quick-table-actions";
import { GoalCellBody, useGoalDisplay } from "./goal-cells";
import { GoalPresentationTable } from "./presentation-table";
import type { RealizedCatalog } from "@/components/indicators/realized-source-editor";

// Posição de uma célula na GRADE RENDERIZADA (índices de exibição; as chaves
// estáveis ficam nas próprias células da matriz).
type Pos = { r: number; c: number };
// Seleção retangular: âncora (onde o gesto começou) e cabeça (onde está). Uma
// célula só = anchor === head.
type Sel = { anchor: Pos; head: Pos };

// Menus/painéis flutuantes abertos por gesto (um por vez).
type Menu =
  | { kind: "ctx"; x: number; y: number; column: string; rowKey?: string; scopes: ColorScope[] }
  | { kind: "color"; x: number; y: number; scope: ColorScope; column: string; rowKey?: string }
  | { kind: "colPanel"; x: number; y: number; colId: string }
  | { kind: "rowPanel"; x: number; y: number; rowId: string }
  // Aparência em LOTE da seleção retangular (cor/alinhamento por célula).
  | { kind: "batchColor"; x: number; y: number };

export function QuickTableWidget({
  widget,
  dashboardId,
  cells,
  userRoles,
  available,
  dateFormat,
  canEdit = false,
  editMode = false,
  appearance,
  onAppearanceChange,
  scopeKey,
  realizedCatalog = null,
}: {
  widget: Widget;
  dashboardId: string;
  // Valores digitados (dashboard_table_cells do widget), vindos do RSC.
  cells: QTCellValue[];
  userRoles: string[];
  available: AvailableField[];
  dateFormat?: DateFormat;
  canEdit?: boolean; // dono/admin: edita a ESTRUTURA (colunas/linhas/aparência)
  editMode?: boolean; // modo "Editar layout" do dashboard
  appearance?: AppearanceSettings;
  onAppearanceChange?: (a: AppearanceSettings) => void;
  // Fingerprint do escopo efetivo (page → deferredScopeById): re-dispara o
  // fetch quando período/filtros mudam — inclusive __qf__ (banco, sem URL).
  scopeKey?: string;
  /** v1.7: catálogo do editor da fonte do realizado (painel de linha). */
  realizedCatalog?: RealizedCatalog | null;
}) {
  const router = useRouter();
  // Modo snapshot (viewer público): dados BI chegam precomputados do servidor
  // da página (runQuickTable exige sessão) e TODAS as células ficam
  // somente-leitura (na app autenticada, células livres são digitáveis por
  // qualquer visualizador — isso não vale num link público).
  const snapshotMode = useSnapshotMode();
  const readOnly = snapshotMode.snapshot;
  // Estrutura otimista (colunas/linhas) — gravação debounced em settings.
  const { qt, save: saveConfig } = useQuickTableConfig(widget, dashboardId);
  // Edição de estrutura/aparência: dono/admin com "Editar layout" ativo.
  const structureEdit = canEdit && editMode && Boolean(onAppearanceChange);
  // Aparência por clique-direito em célula/seleção: dono/admin mesmo FORA do
  // "Editar layout" (mesmo gate da mini-toolbar da seleção); nunca no snapshot.
  const appearanceEdit = canEdit && Boolean(onAppearanceChange) && !readOnly;

  // ---- valores otimistas ----
  // Overrides locais por chave de célula ("rowKey:colKey"); null = apagada.
  // Ressincroniza quando a prop do servidor muda (padrão seedKey), descartando
  // só os overrides que o servidor já alcançou.
  const serverKey = useMemo(() => JSON.stringify(cells), [cells]);
  const [seedKey, setSeedKey] = useState(serverKey);
  const [overrides, setOverrides] = useState<Map<string, string | null>>(
    () => new Map()
  );
  if (seedKey !== serverKey) {
    setSeedKey(serverKey);
    setOverrides((prev) => {
      if (prev.size === 0) return prev;
      const server = new Map(
        cells.map((c) => [cellKey(c.row_key, c.col_key), String(c.value ?? "")])
      );
      const next = new Map(prev);
      for (const [k, v] of prev) {
        const sv = server.get(k) ?? null;
        if ((v ?? "") === (sv ?? "")) next.delete(k);
      }
      return next;
    });
  }

  const effectiveCells = useMemo<QTCellValue[]>(() => {
    if (overrides.size === 0) return cells;
    const out = new Map(
      cells.map((c) => [cellKey(c.row_key, c.col_key), c] as const)
    );
    for (const [k, v] of overrides) {
      const i = k.lastIndexOf(":");
      const row_key = k.slice(0, i);
      const col_key = k.slice(i + 1);
      if (v == null || v === "") out.delete(k);
      else out.set(k, { row_key, col_key, value: v });
    }
    return [...out.values()];
  }, [cells, overrides]);

  // ---- computação deferida (dados BI + expressões {=…}) ----
  // A page NÃO computa nada desta tabela: o widget busca via runQuickTable
  // depois do mount ("carrega por último"). Refaz quando a config BI, as
  // expressões digitadas ou os parâmetros de URL (período/filtros) mudam;
  // enquanto refaz, mantém os dados anteriores (stale-while-refetch).
  const bi = useMemo(() => quickTableBI(qt), [qt]);
  // v1.7: metas — colunas de mês e linhas ligadas entram na chave de busca.
  const hasGoals = quickTableHasGoals(qt);
  const biKey = useMemo(
    () =>
      JSON.stringify([
        qt.columns.map((c) => [
          c.kind,
          c.field,
          c.transform,
          c.weekMode,
          c.metric?.field,
          c.metric?.agg,
          c.pivot === true,
          c.months,
        ]),
        hasGoals ? qt.rows.map((r) => [r.id, r.bind ?? null]) : null,
        hasGoals ? (qt.goals ?? null) : null,
      ]),
    [qt.columns, qt.rows, qt.goals, hasGoals]
  );
  const exprKey = useMemo(
    () =>
      JSON.stringify(
        effectiveCells
          .filter(
            (c) => classifyCellRaw(String(c.value ?? "")) === "expr"
          )
          .map((c) => [c.row_key, c.col_key, c.value])
          .sort()
      ),
    [effectiveCells]
  );
  const needsServer = bi.hasBI || hasGoals || exprKey !== "[]";
  // v1.7: re-busca silenciosa depois de gravar uma meta (o valor já está na
  // tela pelo otimista).
  const [goalTick, setGoalTick] = useState(0);
  const [fetched, setFetched] = useState<QuickTableResult | null>(null);
  // Re-busca com dados antigos em tela (stale-while-refetch): dim + spinner
  // até o resultado novo aterrissar — sem isso o usuário confunde o dado
  // obsoleto com o recorte novo (o overlay global do grid pode sumir antes).
  // SÓ para refetch causado pelo usuário (v1.5) — ver originOf abaixo.
  const [refreshing, setRefreshing] = useState(false);
  // Event bus: registro mudou (mutação local ou realtime) → re-busca o BI
  // (paridade com o kanban; o fingerprint sozinho não cobre mudança de DADO).
  const [dataTick, setDataTick] = useState(0);
  // Meta gravada por ESTA tabela já re-busca pelo goalTick — o eco do próprio
  // aviso no bus é ignorado (evita a segunda consulta).
  const ownGoalEmitRef = useRef(0);
  useDataChanged((d) => {
    if (d.kind === "goal" && ownGoalEmitRef.current > 0) {
      ownGoalEmitRef.current -= 1;
      return;
    }
    // "goal": metas gravadas em outra superfície (grade mês a mês, Tree).
    if (d.kind === "record" || d.kind === "goal") setDataTick((t) => t + 1);
  });
  // Origem do refetch (v1.5): escopo/config mudou (usuário) × só o dataTick do
  // bus (fundo). O escopo efetivo deste widget inclui a config BI/expressões.
  const originOf = useRefetchOrigin(`${scopeKey ?? ""}|${biKey}|${exprKey}`);
  // Último resultado APLICADO, serializado: refetch de fundo que devolve o
  // mesmo conteúdo não re-renderiza a planilha.
  const payloadRef = useRef<string | null>(null);
  // Rodada visível cancelada por um tick do bus segue visível (senão o dim do
  // usuário ficaria aceso para sempre).
  const visibleRef = useRef(false);
  useEffect(() => {
    // Modo snapshot: sem sessão a action falharia; o resultado vem
    // precomputado pela page pública (snapshotMode.quickTableResults).
    if (!needsServer || readOnly) return;
    if (originOf()) visibleRef.current = true;
    const userCaused = visibleRef.current;
    let cancelled = false;
    // Atraso curto p/ o usuário (coalesce digitação de {=…}/painel) e longo no
    // fundo (coalesce a rajada de eventos de uma rodada de sync).
    const timer = setTimeout(() => {
      if (userCaused) setRefreshing(true);
      // A URL é lida NA CHAMADA (não é dep): quem re-dispara o effect é o
      // scopeKey — fingerprint do escopo efetivo computado pela page, que
      // muda tanto por navegação (período/ff_) quanto por revalidação
      // (__qf__/__pw__ persistidos no banco, sem mudança de URL).
      void runQuickTable(dashboardId, widget.id, window.location.search).then(
        (res) => {
          if (cancelled) return;
          const json = JSON.stringify(res);
          if (json !== payloadRef.current) {
            payloadRef.current = json;
            setFetched(res);
          }
          visibleRef.current = false;
          setRefreshing(false);
        }
      );
    }, userCaused ? 60 : BUS_REFETCH_DELAY_MS);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
    // biKey/exprKey resumem a config/expressões — são as deps reais (e já
    // entram no originOf, junto com o scopeKey).
  }, [needsServer, readOnly, biKey, exprKey, scopeKey, dataTick, goalTick, dashboardId, widget.id, originOf]);
  const deferred = readOnly
    ? (snapshotMode.quickTableResults?.[widget.id] ?? null)
    : fetched;
  // "Atualizando…" só quando há dado antigo em tela (o 1º load tem skeleton).
  const staleRefreshing = refreshing && deferred != null && !readOnly;
  // v1.7: pronto para o pré-render do Apresentar quando o 1º resultado chegou.
  useWarmupReady(widget.id, !needsServer || readOnly || deferred != null);

  // ---- metas (v1.7): meta digitada que o servidor ainda não devolveu ----
  const [goalOptimistic, setGoalOptimistic] = useState<Record<string, number | null>>({});
  const [goalEditing, setGoalEditing] = useState<string | null>(null);
  const { save: saveGoalBg, pendingKeys: goalPending } = useBackgroundSave();
  const goalsData = hasGoals
    ? readOnly
      ? null
      : deferred
        ? (deferred.goals ?? null)
        : undefined
    : null;
  // Resposta nova do servidor: descarta o otimista que ela já alcançou.
  const [goalsSeed, setGoalsSeed] = useState(goalsData);
  if (goalsSeed !== goalsData) {
    setGoalsSeed(goalsData);
    if (Object.keys(goalOptimistic).length > 0 && goalPending.size === 0) setGoalOptimistic({});
  }
  const commitGoal = (rowKey: string, month: string, raw: string) => {
    setGoalEditing(null);
    const parsed = parseTypedGoal(raw);
    if (parsed === "invalid") return;
    const k = goalTargetKey(rowKey, month);
    const before =
      k in goalOptimistic
        ? goalOptimistic[k]
        : (goalsData?.rows[rowKey]?.months[month]?.target ?? null);
    if (parsed === before) return;
    setGoalOptimistic((o) => ({ ...o, [k]: parsed }));
    saveGoalBg({
      key: k,
      context: "Não foi possível salvar a meta",
      reconcile: false,
      action: async () => {
        const res = await saveQuickTableGoal({
          dashboardId,
          widgetId: widget.id,
          rowId: rowKey,
          month,
          target: parsed,
        });
        if (res.ok) {
          setGoalTick((t) => t + 1);
          // Gráficos com meta e Trees do painel leem a mesma meta.
          ownGoalEmitRef.current += 1;
          emitDataChanged({ kind: "goal" });
        }
        return res;
      },
      revert: () =>
        setGoalOptimistic((o) => {
          const next = { ...o };
          delete next[k];
          return next;
        }),
    });
  };
  const goalKit = useGoalDisplay(qt.display, qt.goals);
  const presenting = usePresenting();

  // ---- matriz renderizada ----
  const matrix: QTMatrix = useMemo(() => {
    const m = buildQuickTableMatrix({
      qt,
      cells: effectiveCells,
      // undefined = BI carregando (skeleton); null = sem colunas BI.
      data: bi.hasBI ? (deferred ? deferred.data : undefined) : null,
      exprValues: deferred?.exprValues,
      userRoles,
      available,
      tableAp: appearance?.table,
      dateFormat,
      decimals: appearance?.decimals,
      goals: goalsData,
      goalTargets: goalOptimistic,
    });
    // Snapshot: nenhuma célula é digitável, independentemente de editableRoles
    // (ausente = "todos os visualizadores" — não vale para um link público).
    if (!readOnly) return m;
    return {
      ...m,
      rows: m.rows.map((r) => ({
        ...r,
        cells: r.cells.map((c) => (c.editable ? { ...c, editable: false } : c)),
      })),
    };
  }, [
    qt,
    effectiveCells,
    bi.hasBI,
    deferred,
    userRoles,
    available,
    appearance?.table,
    appearance?.decimals,
    dateFormat,
    readOnly,
    goalsData,
    goalOptimistic,
  ]);

  // ---- fórmulas de célula ("=…", avaliadas no cliente) ----
  // Refs A1 posicionais sobre a grade renderizada; valores-base vêm de
  // QTCell.value ({=…} entra pelo valor resolvido — a fórmula nunca lê o
  // banco). Ciclos viram "#CICLO!"; erro de sintaxe vira mensagem na célula.
  const formulaCalc: CellFormulaOutput = useMemo(() => {
    const formulas = new Map<string, string>();
    const grid: (string | null)[][] = [];
    const cellMap = new Map<string, QTCell>();
    matrix.rows.forEach((row, r) => {
      grid[r] = [];
      row.cells.forEach((cell, c) => {
        const k = cellKey(row.key, cell.colKey);
        grid[r][c] = k;
        cellMap.set(k, cell);
        if (cell.content === "formula" && cell.raw) formulas.set(k, cell.raw);
      });
    });
    if (formulas.size === 0) {
      return { values: new Map(), errors: new Map() };
    }
    return computeCellFormulas({
      formulas,
      keyAt: (c, r) => grid[r]?.[c] ?? null,
      baseValue: (k) => {
        const cell = cellMap.get(k);
        if (!cell) return null;
        const v = cell.value;
        // Texto digitado com cara de número (aceita vírgula decimal) entra
        // como número nas fórmulas.
        if (typeof v === "string") {
          const s = v.trim();
          if (/^-?\d+(?:[.,]\d+)?$/.test(s)) return Number(s.replace(",", "."));
        }
        return v;
      },
      dims: { rows: matrix.rows.length, cols: matrix.cols.length },
    });
  }, [matrix]);

  // ---- persistência de células ----
  // refresh() debounced: reconcilia com o servidor (e alimenta o histórico de
  // Desfazer/Refazer) sem recomputar o dashboard a cada tecla.
  const refreshTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (refreshTimer.current) clearTimeout(refreshTimer.current);
    },
    []
  );
  const scheduleRefresh = useCallback(() => {
    if (refreshTimer.current) clearTimeout(refreshTimer.current);
    refreshTimer.current = setTimeout(() => router.refresh(), 800);
  }, [router]);

  const saveCells = useCallback(
    (batch: { rowKey: string; colKey: string; value: string | null }[]) => {
      // readOnly (snapshot): nenhuma célula é editável, mas a guarda dupla
      // garante que nada tenta gravar mesmo se um caminho novo surgir.
      if (batch.length === 0 || readOnly) return;
      setOverrides((prev) => {
        const next = new Map(prev);
        for (const b of batch) next.set(cellKey(b.rowKey, b.colKey), b.value);
        return next;
      });
      void saveQuickTableCells(dashboardId, widget.id, batch).then((res) => {
        if (!res.ok) {
          // Falhou (ex.: coluna bloqueada) — desfaz o otimista e ressincroniza.
          setOverrides((prev) => {
            const next = new Map(prev);
            for (const b of batch) next.delete(cellKey(b.rowKey, b.colKey));
            return next;
          });
        }
        scheduleRefresh();
      });
    },
    [dashboardId, widget.id, scheduleRefresh, readOnly]
  );

  // ---- estrutura (colunas/linhas) ----
  const [menu, setMenu] = useState<Menu | null>(null);

  const addColumn = () =>
    saveConfig({
      ...qt,
      columns: [...qt.columns, { id: newColId(), kind: "free" }],
    });
  const addRow = () =>
    saveConfig({ ...qt, rows: [...qt.rows, { id: newRowId() }] });
  const patchColumn = (colId: string, patch: Partial<QuickTableColumn>) => {
    let columns = qt.columns.map((c) =>
      c.id === colId ? { ...c, ...patch } : c
    );
    // No máximo UMA dimensão pivot: ligar aqui desliga nas demais.
    if (patch.pivot === true) {
      columns = columns.map((c) =>
        c.id === colId ? c : c.pivot ? { ...c, pivot: undefined } : c
      );
    }
    saveConfig({ ...qt, columns });
  };
  const deleteColumn = (colId: string) => {
    // Chaves de aparência/células da coluna ficam órfãs de propósito (ids
    // nunca são reusados); limpar exigiria acoplar dois gravadores debounced.
    saveConfig({ ...qt, columns: qt.columns.filter((c) => c.id !== colId) });
    setMenu(null);
  };
  // v1.7: linha (rótulo/etiqueta/vínculo a indicador).
  const patchRow = (rowId: string, patch: Partial<QuickTableRow>) =>
    saveConfig({
      ...qt,
      rows: qt.rows.map((r) => (r.id === rowId ? { ...r, ...patch } : r)),
    });
  const addRowsAfter = (rowId: string, rows: QuickTableRow[]) => {
    const i = qt.rows.findIndex((r) => r.id === rowId);
    const next = [...qt.rows];
    next.splice(i < 0 ? next.length : i + 1, 0, ...rows);
    saveConfig({ ...qt, rows: next });
    setMenu(null);
  };
  const deleteRow = (rowId: string) => {
    saveConfig({ ...qt, rows: qt.rows.filter((r) => r.id !== rowId) });
    setMenu(null);
  };

  // ---- aparência (cores/alinhamento/tamanhos) ----
  const t = appearance?.table ?? {};
  // Fonte do corpo (fonts.table × escala do dashboard); células herdam do <table>.
  const fontScale = useFontScale();
  const tableFontStyle = fontStyle(
    appearance?.fonts?.table,
    FONT_DEFAULTS.table,
    fontScale
  );
  const changeAp = (patch: Partial<NonNullable<AppearanceSettings["table"]>>) =>
    onAppearanceChange?.({
      ...(appearance ?? {}),
      table: { ...t, ...patch },
    });

  function setColor(
    m: { scope: ColorScope; column: string; rowKey?: string },
    cp: ColorPair
  ) {
    const clear = !cp.fill && !cp.text;
    if (m.scope === "col") {
      const map = { ...(t.colColors ?? {}) };
      if (clear) delete map[m.column];
      else map[m.column] = cp;
      changeAp({ colColors: map });
    } else if (m.scope === "row" && m.rowKey) {
      const map = { ...(t.rowColors ?? {}) };
      if (clear) delete map[m.rowKey];
      else map[m.rowKey] = cp;
      changeAp({ rowColors: map });
    } else if (m.scope === "cell" && m.rowKey) {
      const map = { ...(t.cellColors ?? {}) };
      const k = `${m.rowKey}:${m.column}`;
      if (clear) delete map[k];
      else map[k] = cp;
      changeAp({ cellColors: map });
    }
  }
  function colorValue(m: {
    scope: ColorScope;
    column: string;
    rowKey?: string;
  }): ColorPair {
    if (m.scope === "col") return t.colColors?.[m.column] ?? {};
    if (m.scope === "row" && m.rowKey) return t.rowColors?.[m.rowKey] ?? {};
    if (m.scope === "cell" && m.rowKey)
      return t.cellColors?.[`${m.rowKey}:${m.column}`] ?? {};
    return {};
  }
  function setAlign(
    m: { scope: ColorScope; column: string; rowKey?: string },
    a: TableAlign | undefined
  ) {
    if (m.scope === "col") {
      const map = { ...(t.colAlign ?? {}) };
      if (!a) delete map[m.column];
      else map[m.column] = a;
      changeAp({ colAlign: map });
    } else if (m.scope === "row" && m.rowKey) {
      const map = { ...(t.rowAlign ?? {}) };
      if (!a) delete map[m.rowKey];
      else map[m.rowKey] = a;
      changeAp({ rowAlign: map });
    } else if (m.scope === "cell" && m.rowKey) {
      const map = { ...(t.cellAlign ?? {}) };
      const k = `${m.rowKey}:${m.column}`;
      if (!a) delete map[k];
      else map[k] = a;
      changeAp({ cellAlign: map });
    }
  }
  function alignValue(m: {
    scope: ColorScope;
    column: string;
    rowKey?: string;
  }): TableAlign | undefined {
    if (m.scope === "col") return t.colAlign?.[m.column];
    if (m.scope === "row" && m.rowKey) return t.rowAlign?.[m.rowKey];
    if (m.scope === "cell" && m.rowKey)
      return t.cellAlign?.[`${m.rowKey}:${m.column}`];
    return undefined;
  }
  const setColWidth = (colKey: string, w: number) =>
    changeAp({ colWidths: { ...(t.colWidths ?? {}), [colKey]: w } });
  const setRowHeight = (rowKey: string, h: number) =>
    changeAp({ rowHeights: { ...(t.rowHeights ?? {}), [rowKey]: h } });

  // Aparência em LOTE: aplica cor/alinhamento a TODAS as células da seleção
  // num único patch (um save, um refresh).
  function setBatchColor(cp: ColorPair) {
    const clear = !cp.fill && !cp.text;
    const map = { ...(t.cellColors ?? {}) };
    for (const cell of rectCells()) {
      const k = `${cell.rowKey}:${cell.colKey}`;
      if (clear) delete map[k];
      else map[k] = cp;
    }
    changeAp({ cellColors: map });
  }
  function setBatchAlign(a: TableAlign | undefined) {
    const map = { ...(t.cellAlign ?? {}) };
    for (const cell of rectCells()) {
      const k = `${cell.rowKey}:${cell.colKey}`;
      if (!a) delete map[k];
      else map[k] = a;
    }
    changeAp({ cellAlign: map });
  }
  function setBatchBorder(color: string | undefined) {
    const map = { ...(t.cellBorders ?? {}) };
    for (const cell of rectCells()) {
      const k = `${cell.rowKey}:${cell.colKey}`;
      if (!color) delete map[k];
      else map[k] = color;
    }
    changeAp({ cellBorders: map });
  }

  // ---- seleção e edição (UX de planilha) ----
  const [sel, setSel] = useState<Sel | null>(null);
  // `source` diz QUEM tem o foco (a célula ou a barra de fórmula) — o rascunho
  // é o mesmo nos dois; renderizar dois inputs para a mesma célula roubaria o
  // foco a cada tecla.
  const [editing, setEditing] = useState<
    { pos: Pos; draft: string; source: "cell" | "bar" } | null
  >(null);
  // Mini-toolbar de aparência em lote: aparece ao SOLTAR um arrasto de seleção
  // multi-célula (posição do ponteiro no fim do gesto).
  const [selToolbar, setSelToolbar] = useState<{ x: number; y: number } | null>(
    null
  );
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cellInputRef = useRef<HTMLInputElement | null>(null);
  const barInputRef = useRef<HTMLInputElement | null>(null);
  // Posição do cursor a aplicar no input depois de inserir um endereço por
  // clique na grade (o valor só chega ao DOM no render seguinte).
  const caretRef = useRef<number | null>(null);
  const dragSelAbort = useRef<AbortController | null>(null);
  useEffect(() => () => dragSelAbort.current?.abort(), []);

  const cellAt = (p: Pos): QTCell | undefined => matrix.rows[p.r]?.cells[p.c];

  // ---- endereçamento A1 visível (barra "fx", régua e realce) ----
  const a1 = (p: Pos) => `${colLetter(p.c)}${p.r + 1}`;
  // A barra e a régua acompanham quem PODE digitar: fora no snapshot (leitura
  // pública) e desligáveis por aparência (tabela usada como layout).
  const canType =
    !readOnly && matrix.rows.some((row) => row.cells.some((c) => c.editable));
  const showFormulaBar = canType && t.formulaBar !== false;
  const showRuler = structureEdit || showFormulaBar;
  // Com o cabeçalho OCULTO, a régua ainda precisa da linha do topo p/ as
  // letras — mas sem revelar os rótulos que o usuário escolheu esconder (no
  // "Editar layout" eles seguem à vista, é lá que se configura a coluna).
  const showHeaderLabels = matrix.headerRow || structureEdit;
  const anchorCell = sel ? cellAt(sel.anchor) : undefined;
  // Rascunho de FÓRMULA em edição: liga o realce das células citadas e o modo
  // "clicar na grade insere o endereço".
  const formulaDraft =
    editing && editing.draft.trimStart().startsWith("=") ? editing.draft : null;
  const refCells = useMemo(() => {
    if (!formulaDraft) return null;
    const set = new Set<string>();
    for (const p of cellRefsInSource(formulaDraft, {
      rows: matrix.rows.length,
      cols: matrix.cols.length,
    })) {
      set.add(`${p.r}:${p.c}`);
    }
    return set;
  }, [formulaDraft, matrix]);

  // Inserção de endereço por clique/arrasto durante a digitação de "=…": o
  // trecho escrito no clique é REESCRITO enquanto o ponteiro anda (vira
  // intervalo), como numa planilha.
  const refInsert = useRef<{ from: number; len: number; anchor: Pos } | null>(
    null
  );
  const activeInput = () =>
    editing?.source === "bar" ? barInputRef.current : cellInputRef.current;

  function writeRefInsert(head: Pos) {
    const st = refInsert.current;
    if (!st) return;
    const text =
      st.anchor.r === head.r && st.anchor.c === head.c
        ? a1(st.anchor)
        : `${a1({
            r: Math.min(st.anchor.r, head.r),
            c: Math.min(st.anchor.c, head.c),
          })}:${a1({
            r: Math.max(st.anchor.r, head.r),
            c: Math.max(st.anchor.c, head.c),
          })}`;
    setEditing((cur) =>
      cur
        ? {
            ...cur,
            draft:
              cur.draft.slice(0, st.from) +
              text +
              cur.draft.slice(st.from + st.len),
          }
        : cur
    );
    st.len = text.length;
    caretRef.current = st.from + text.length;
  }

  function beginRefInsert(p: Pos) {
    const input = activeInput();
    if (!input) return;
    const from = input.selectionStart ?? input.value.length;
    const to = input.selectionEnd ?? from;
    refInsert.current = { from, len: Math.max(0, to - from), anchor: p };
    writeRefInsert(p);
    dragSelAbort.current?.abort();
    const ac = new AbortController();
    dragSelAbort.current = ac;
    const { signal } = ac;
    const stop = () => {
      ac.abort();
      refInsert.current = null;
    };
    window.addEventListener(
      "pointermove",
      (ev) => {
        const el = document
          .elementFromPoint(ev.clientX, ev.clientY)
          ?.closest("[data-r]") as HTMLElement | null;
        if (!el) return;
        const r = Number(el.dataset.r);
        const c = Number(el.dataset.c);
        if (!Number.isInteger(r) || !Number.isInteger(c)) return;
        writeRefInsert({ r, c });
      },
      { signal }
    );
    window.addEventListener("pointerup", stop, { signal });
    window.addEventListener("pointercancel", stop, { signal });
  }

  // Devolve o cursor ao input depois de inserir um endereço (o valor novo só
  // chega ao DOM no render seguinte).
  useEffect(() => {
    const caret = caretRef.current;
    if (caret == null) return;
    caretRef.current = null;
    const input =
      editing?.source === "bar" ? barInputRef.current : cellInputRef.current;
    if (!input) return;
    input.focus();
    input.setSelectionRange(caret, caret);
  });

  // Retângulo normalizado da seleção (índices de exibição, inclusivos).
  const rect = sel
    ? {
        r0: Math.min(sel.anchor.r, sel.head.r),
        r1: Math.max(sel.anchor.r, sel.head.r),
        c0: Math.min(sel.anchor.c, sel.head.c),
        c1: Math.max(sel.anchor.c, sel.head.c),
      }
    : null;
  const inRect = (r: number, c: number) =>
    rect != null && r >= rect.r0 && r <= rect.r1 && c >= rect.c0 && c <= rect.c1;
  const multiSel =
    rect != null && (rect.r0 !== rect.r1 || rect.c0 !== rect.c1);
  // Células do retângulo, na ordem de leitura (linhas de cima p/ baixo).
  const rectCells = (): QTCell[] => {
    if (!rect) return [];
    const out: QTCell[] = [];
    for (let r = rect.r0; r <= rect.r1; r += 1) {
      for (let c = rect.c0; c <= rect.c1; c += 1) {
        const cell = matrix.rows[r]?.cells[c];
        if (cell) out.push(cell);
      }
    }
    return out;
  };

  // Texto exibido de uma célula (fórmulas usam o valor computado no cliente).
  const displayOf = (cell: QTCell): string => {
    if (cell.content !== "formula") return cell.display;
    const k = cellKey(cell.rowKey, cell.colKey);
    return (
      formulaCalc.errors.get(k) ??
      formatFormulaResult(formulaCalc.values.get(k) ?? null)
    );
  };

  // Copiar a seleção como TSV (compatível com Excel/Google Sheets).
  function copySelection() {
    if (!rect) return;
    const lines: string[] = [];
    for (let r = rect.r0; r <= rect.r1; r += 1) {
      const cols: string[] = [];
      for (let c = rect.c0; c <= rect.c1; c += 1) {
        const cell = matrix.rows[r]?.cells[c];
        cols.push(cell ? displayOf(cell).replaceAll("\t", " ") : "");
      }
      lines.push(cols.join("\t"));
    }
    void navigator.clipboard?.writeText(lines.join("\n"));
  }

  // Colar TSV a partir da ÂNCORA: só em células editáveis pela role (as
  // bloqueadas/derivadas são puladas em silêncio). "=…"/"{=…}" colados entram
  // como fórmula/expressão.
  function pasteText(text: string) {
    if (!sel || !text) return;
    const start = {
      r: Math.min(sel.anchor.r, sel.head.r),
      c: Math.min(sel.anchor.c, sel.head.c),
    };
    const rows = text.replace(/\r/g, "").split("\n");
    while (rows.length > 0 && rows[rows.length - 1] === "") rows.pop();
    const batch: { rowKey: string; colKey: string; value: string | null }[] = [];
    rows.forEach((line, dr) => {
      line.split("\t").forEach((val, dc) => {
        const cell = matrix.rows[start.r + dr]?.cells[start.c + dc];
        if (!cell?.editable) return;
        batch.push({
          rowKey: cell.rowKey,
          colKey: cell.colKey,
          value: val.trim() === "" ? null : val,
        });
      });
    });
    saveCells(batch);
  }

  // Limpar (Delete) todas as células editáveis da seleção.
  function clearSelection() {
    const batch = rectCells()
      .filter((cell) => cell.editable && cell.raw != null)
      .map((cell) => ({
        rowKey: cell.rowKey,
        colKey: cell.colKey,
        value: null,
      }));
    saveCells(batch);
  }

  function startEdit(p: Pos, initial?: string, source: "cell" | "bar" = "cell") {
    const cell = matrix.rows[p.r]?.cells[p.c];
    if (!cell?.editable) return;
    setSel({ anchor: p, head: p });
    setSelToolbar(null);
    setEditing({ pos: p, draft: initial ?? (cell.raw ?? ""), source });
  }

  function commitEdit(move?: "down" | "right") {
    setEditing((cur) => {
      if (!cur) return null;
      const cell = matrix.rows[cur.pos.r]?.cells[cur.pos.c];
      if (cell && (cell.raw ?? "") !== cur.draft) {
        saveCells([
          {
            rowKey: cell.rowKey,
            colKey: cell.colKey,
            value: cur.draft.trim() === "" ? null : cur.draft,
          },
        ]);
      }
      if (move) {
        setSel((s) => {
          if (!s) return s;
          const r = move === "down" ? s.anchor.r + 1 : s.anchor.r;
          const c = move === "right" ? s.anchor.c + 1 : s.anchor.c;
          if (r < matrix.rows.length && c < matrix.cols.length) {
            return { anchor: { r, c }, head: { r, c } };
          }
          return s;
        });
      }
      return null;
    });
    containerRef.current?.focus();
  }

  function cancelEdit() {
    setEditing(null);
    containerRef.current?.focus();
  }

  // Teclado no container (fora da edição): navegação/atalhos de planilha.
  // Setas movem (Shift estende a seleção); Ctrl/Cmd+C copia TSV; colar chega
  // pelo evento `paste` do container; Delete limpa a seleção em lote.
  function onKeyDown(e: React.KeyboardEvent) {
    if (editing) return; // o input cuida do próprio teclado
    if (!sel) return;
    const move = (dr: number, dc: number, extend: boolean) => {
      e.preventDefault();
      setSelToolbar(null);
      setSel((s) => {
        if (!s) return s;
        const base = extend ? s.head : s.anchor;
        const r = Math.min(Math.max(0, base.r + dr), matrix.rows.length - 1);
        const c = Math.min(Math.max(0, base.c + dc), matrix.cols.length - 1);
        return extend
          ? { anchor: s.anchor, head: { r, c } }
          : { anchor: { r, c }, head: { r, c } };
      });
    };
    if ((e.ctrlKey || e.metaKey) && (e.key === "c" || e.key === "C")) {
      e.preventDefault();
      copySelection();
      return;
    }
    switch (e.key) {
      case "ArrowUp":
        return move(-1, 0, e.shiftKey);
      case "ArrowDown":
        return move(1, 0, e.shiftKey);
      case "ArrowLeft":
        return move(0, -1, e.shiftKey);
      case "ArrowRight":
        return move(0, 1, e.shiftKey);
      case "Tab":
        return move(0, e.shiftKey ? -1 : 1, false);
      case "Enter":
      case "F2": {
        e.preventDefault();
        startEdit(sel.anchor);
        return;
      }
      case "Escape":
        setSel(null);
        setSelToolbar(null);
        return;
      case "Delete":
      case "Backspace": {
        e.preventDefault();
        clearSelection();
        return;
      }
      default: {
        // Digitar um caractere imprimível substitui o conteúdo (como planilha).
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          const cell = cellAt(sel.anchor);
          if (cell?.editable) {
            e.preventDefault();
            startEdit(sel.anchor, e.key);
          }
        }
      }
    }
  }

  // Arrasto de seleção: âncora no pointerdown da célula; a cabeça segue o
  // ponteiro (elementFromPoint → data-r/data-c). Ao soltar com mais de uma
  // célula selecionada, abre a mini-toolbar de aparência (se pode estilizar).
  function beginDragSelect(e: React.PointerEvent, p: Pos) {
    if (e.shiftKey && sel) {
      setSel({ anchor: sel.anchor, head: p });
      return;
    }
    setSel({ anchor: p, head: p });
    setSelToolbar(null);
    dragSelAbort.current?.abort();
    const ac = new AbortController();
    dragSelAbort.current = ac;
    const { signal } = ac;
    let last: Pos = p;
    window.addEventListener(
      "pointermove",
      (ev) => {
        const el = document
          .elementFromPoint(ev.clientX, ev.clientY)
          ?.closest("[data-r]") as HTMLElement | null;
        if (!el) return;
        const r = Number(el.dataset.r);
        const c = Number(el.dataset.c);
        if (!Number.isInteger(r) || !Number.isInteger(c)) return;
        if (r === last.r && c === last.c) return;
        last = { r, c };
        setSel((s) => (s ? { anchor: s.anchor, head: { r, c } } : s));
      },
      { signal }
    );
    window.addEventListener(
      "pointerup",
      (ev) => {
        ac.abort();
        if (
          (last.r !== p.r || last.c !== p.c) &&
          canEdit &&
          onAppearanceChange
        ) {
          setSelToolbar({ x: ev.clientX + 8, y: ev.clientY + 8 });
        }
      },
      { signal }
    );
    window.addEventListener("pointercancel", () => ac.abort(), { signal });
  }

  // ---- estilos derivados da aparência ----
  const gl = t.gridLines ?? "both";
  const vertical = gl === "vertical" || gl === "both";
  const horizontal = gl === "horizontal" || gl === "both";
  const borderColor = t.borderColor ?? "var(--border)";
  const cellBorder = (last: boolean): React.CSSProperties => ({
    ...(vertical && !last ? { borderRight: `1px solid ${borderColor}` } : {}),
    ...(horizontal ? { borderBottom: `1px solid ${borderColor}` } : {}),
  });
  const widthStyle = (colKey: string): React.CSSProperties => {
    const w = t.colWidths?.[colKey];
    return w ? { width: w, minWidth: w, maxWidth: w } : { minWidth: 88 };
  };
  const cellPair = (rowKey: string, colKey: string): ColorPair => ({
    fill:
      t.cellColors?.[`${rowKey}:${colKey}`]?.fill ??
      t.rowColors?.[rowKey]?.fill ??
      t.colColors?.[colKey]?.fill,
    text:
      t.cellColors?.[`${rowKey}:${colKey}`]?.text ??
      t.rowColors?.[rowKey]?.text ??
      t.colColors?.[colKey]?.text ??
      t.bodyColor,
  });
  const cellText = t.cellText ?? "clip";
  const spanClass =
    cellText === "wrap" ? "block whitespace-normal break-words" : "block truncate";

  if (!qt || qt.columns.length === 0) {
    return (
      <div className="text-muted-foreground flex h-full items-center justify-center p-2 text-center text-sm">
        Tabela sem colunas.{" "}
        {structureEdit ? (
          <Plus
            className="mx-1 inline size-4 cursor-pointer"
            onClick={addColumn}
            aria-label="Adicionar coluna"
          />
        ) : (
          "Ative Editar layout para montá-la."
        )}
      </div>
    );
  }

  // v1.7: tabela de SLIDE (o visual da antiga Tabela de metas) — com
  // `display` e fora do Editar layout.
  if (qt.display && !structureEdit) {
    if (hasGoals && readOnly) {
      return (
        <div className="text-muted-foreground flex h-full items-center justify-center p-3 text-center text-sm">
          As metas não são exibidas no link público.
        </div>
      );
    }
    if (matrix.goalsLoading || matrix.loading) {
      return <div className="bg-muted h-full min-h-24 w-full animate-pulse rounded-md" />;
    }
    if (matrix.goalsMessage) {
      return (
        <div className="text-muted-foreground flex h-full items-center justify-center p-3 text-sm">
          {matrix.goalsMessage}
        </div>
      );
    }
    if (matrix.rows.length === 0) {
      return (
        <div className="text-muted-foreground flex h-full items-center justify-center p-3 text-center text-sm">
          Adicione linhas e ligue-as a indicadores (Editar layout → ⚙ da linha).
        </div>
      );
    }
    return (
      <GoalPresentationTable
        matrix={matrix}
        kit={goalKit}
        fontScale={fontScale}
        presenting={presenting}
        refreshing={staleRefreshing}
        note={qt.display.note}
        goalMonths={goalsData?.months ?? []}
        displayOf={displayOf}
        editingKey={goalEditing}
        pendingKeys={goalPending}
        onStartEdit={setGoalEditing}
        onCommit={commitGoal}
        onCancel={() => setGoalEditing(null)}
      />
    );
  }

  // Total de colunas do DOM (gutter + dados + coluna do "+").
  const domCols =
    matrix.cols.length + (showRuler ? 1 : 0) + (structureEdit ? 1 : 0);

  return (
    <div className="flex h-full flex-col">
      {showFormulaBar ? (
        <QuickTableFormulaBar
          address={sel ? a1(sel.anchor) : null}
          value={editing ? editing.draft : (anchorCell?.raw ?? "")}
          editable={Boolean(anchorCell?.editable)}
          inputRef={barInputRef}
          borderColor={t.borderColor}
          onChange={(v) => {
            if (!sel) return;
            if (editing) setEditing((cur) => (cur ? { ...cur, draft: v } : cur));
            else startEdit(sel.anchor, v, "bar");
          }}
          onCommit={() => commitEdit("down")}
          onCancel={cancelEdit}
        />
      ) : null}
      <div
        ref={containerRef}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onCopy={(e) => {
          if (editing || !sel) return;
          e.preventDefault();
          copySelection();
        }}
        onPaste={(e) => {
          if (editing || !sel) return;
          const text = e.clipboardData.getData("text/plain");
          if (!text) return;
          e.preventDefault();
          pasteText(text);
        }}
        className="min-h-0 flex-1 overflow-auto outline-none [scrollbar-gutter:stable]"
        role="grid"
        aria-label={widget.title ?? "Tabela Livre"}
      >
        <table
          className={cn(
            "w-full border-collapse text-sm transition-opacity",
            // Re-busca em voo com dados antigos em tela: esmaece até o
            // resultado novo (interação segue liberada — sem pointer-events).
            staleRefreshing && "opacity-60"
          )}
          style={{ background: t.bodyBg, ...tableFontStyle }}
        >
          {matrix.headerRow || showRuler ? (
            <thead>
              <tr
                style={{
                  background: t.headerBg ?? "var(--muted)",
                  color: t.headerColor,
                }}
              >
                {showRuler ? <th className="w-6 px-0.5" /> : null}
                {matrix.cols.map((col, ci) => (
                  <th
                    key={col.key}
                    className={cn(
                      "group relative px-2 py-1 text-xs font-medium select-none",
                      showHeaderLabels ? "h-8" : "h-5",
                      alignClass(
                        resolveAlign(t, { column: col.key, numeric: col.numeric })
                      )
                    )}
                    style={{
                      ...cellBorder(ci === matrix.cols.length - 1 && !structureEdit),
                      ...widthStyle(col.key),
                      ...(t.colColors?.[col.key]?.fill
                        ? { background: t.colColors[col.key].fill }
                        : {}),
                      ...(t.colColors?.[col.key]?.text
                        ? { color: t.colColors[col.key].text }
                        : {}),
                    }}
                    onDoubleClick={
                      structureEdit
                        ? (e) =>
                            setMenu({
                              kind: "colPanel",
                              x: e.clientX,
                              y: e.clientY,
                              colId: col.column.id,
                            })
                        : undefined
                    }
                    onContextMenu={
                      structureEdit
                        ? (e) => {
                            e.preventDefault();
                            setMenu({
                              kind: "ctx",
                              x: e.clientX,
                              y: e.clientY,
                              column: col.key,
                              scopes: ["col"],
                            });
                          }
                        : undefined
                    }
                  >
                    <span className="flex items-center gap-1">
                      {showRuler ? (
                        <span className="text-muted-foreground/70 text-2xs font-normal">
                          {colLetter(ci)}
                        </span>
                      ) : null}
                      <span className="block flex-1 truncate">
                        {(showHeaderLabels ? col.label : "") || " "}
                      </span>
                      {structureEdit ? (
                        <button
                          type="button"
                          className="text-muted-foreground hover:text-foreground opacity-0 transition-opacity group-hover:opacity-100"
                          title="Configurar coluna"
                          aria-label="Configurar coluna"
                          onClick={(e) => {
                            e.stopPropagation();
                            setMenu({
                              kind: "colPanel",
                              x: e.clientX,
                              y: e.clientY,
                              colId: col.column.id,
                            });
                          }}
                        >
                          <Settings2 className="size-3.5" />
                        </button>
                      ) : null}
                    </span>
                    {structureEdit ? (
                      <ResizeHandle
                        axis="col"
                        onResize={(w) => setColWidth(col.key, w)}
                      />
                    ) : null}
                  </th>
                ))}
                {structureEdit ? (
                  <th className="w-8 px-0.5">
                    <button
                      type="button"
                      className="text-muted-foreground hover:text-foreground hover:bg-accent flex size-6 items-center justify-center rounded"
                      title="Adicionar coluna"
                      aria-label="Adicionar coluna"
                      onClick={addColumn}
                    >
                      <Plus className="size-4" />
                    </button>
                  </th>
                ) : null}
              </tr>
            </thead>
          ) : null}
          <tbody>
            {matrix.loading
              ? // Skeleton das linhas de DADOS enquanto o runQuickTable roda
                // (as células livres abaixo já renderizam de imediato).
                [0, 1, 2].map((i) => (
                  <tr key={`skel-${i}`} aria-hidden>
                    {showRuler ? <td className="w-6 px-0.5" /> : null}
                    {matrix.cols.map((col, ci) => (
                      <td
                        key={col.key}
                        className="h-8 px-2 py-1"
                        style={cellBorder(ci === matrix.cols.length - 1)}
                      >
                        <span className="bg-muted block h-3.5 w-3/4 animate-pulse rounded" />
                      </td>
                    ))}
                    {structureEdit ? <td className="w-8 px-0.5" /> : null}
                  </tr>
                ))
              : null}
            {matrix.rows.map((row, ri) => {
              const h = t.rowHeights?.[row.key];
              return (
                <tr
                  key={row.key}
                  style={{
                    height: h,
                    background: t.rowColors?.[row.key]?.fill,
                  }}
                >
                  {showRuler ? (
                    <td
                      className="group relative w-6 px-0.5"
                      style={cellBorder(false)}
                    >
                      <span
                        className={cn(
                          "text-muted-foreground/70 block text-center text-2xs",
                          structureEdit && "group-hover:hidden"
                        )}
                      >
                        {ri + 1}
                      </span>
                      {structureEdit && row.kind === "free" ? (
                        <button
                          type="button"
                          className="text-muted-foreground hover:text-foreground hidden w-full items-center justify-center group-hover:flex"
                          title="Opções da linha"
                          aria-label="Opções da linha"
                          onClick={(e) =>
                            setMenu({
                              kind: "rowPanel",
                              x: e.clientX,
                              y: e.clientY,
                              rowId: row.key,
                            })
                          }
                        >
                          <Settings2 className="size-3.5" />
                        </button>
                      ) : null}
                      {structureEdit ? (
                        <ResizeHandle
                          axis="row"
                          minSize={24}
                          onResize={(hh) => setRowHeight(row.key, hh)}
                        />
                      ) : null}
                    </td>
                  ) : null}
                  {row.cells.map((cell, ci) => {
                    const isSel =
                      sel?.anchor.r === ri && sel?.anchor.c === ci;
                    const selected = !isSel && inRect(ri, ci);
                    const isEditing =
                      editing?.pos.r === ri && editing?.pos.c === ci;
                    // Coluna livre em que ESTE usuário não pode digitar
                    // (bloqueio por papel) — read-only com dica.
                    const locked =
                      matrix.cols[ci]?.column.kind === "free" &&
                      !cell.editable;
                    // Fórmula "=…": exibe o resultado computado (ou o erro).
                    const k = cellKey(row.key, cell.colKey);
                    const formulaError =
                      cell.content === "formula"
                        ? formulaCalc.errors.get(k)
                        : undefined;
                    const display =
                      cell.content === "formula"
                        ? (formulaError ??
                          formatFormulaResult(
                            formulaCalc.values.get(k) ?? null
                          ))
                        : cell.display;
                    const pair = cellPair(row.key, cell.colKey);
                    const align = alignClass(
                      resolveAlign(t, {
                        column: cell.colKey,
                        rowKey: row.key,
                        numeric: cell.numeric,
                      })
                    );
                    return (
                      <td
                        key={cell.colKey}
                        data-r={ri}
                        data-c={ci}
                        title={
                          locked
                            ? "Coluna bloqueada para o seu papel"
                            : (formulaError ??
                              (cell.content === "formula"
                                ? (cell.raw ?? undefined)
                                : undefined))
                        }
                        className={cn(
                          "relative h-8 px-2 py-1 align-middle",
                          align,
                          cell.numeric && "tabular-nums",
                          cell.editable && "cursor-cell",
                          locked && "cursor-not-allowed opacity-80",
                          isSel &&
                            "ring-brand/70 z-10 rounded-[2px] ring-2 ring-inset"
                        )}
                        style={{
                          background: pair.fill,
                          color: pair.text,
                          ...cellBorder(
                            ci === row.cells.length - 1 && !structureEdit
                          ),
                          ...widthStyle(cell.colKey),
                          height: h,
                          ...(cellText === "clip" ? { overflow: "hidden" } : {}),
                        }}
                        onPointerDown={(e) => {
                          // Seleciona sem roubar o foco do input em edição.
                          if (isEditing) return;
                          e.preventDefault();
                          // Digitando "=…": o clique (e o arrasto) INSEREM o
                          // endereço/intervalo no cursor, em vez de mover a
                          // seleção e encerrar a edição.
                          if (formulaDraft && e.button === 0) {
                            beginRefInsert({ r: ri, c: ci });
                            return;
                          }
                          if (editing) commitEdit();
                          containerRef.current?.focus();
                          if (e.button === 0) {
                            beginDragSelect(e, { r: ri, c: ci });
                          } else if (!inRect(ri, ci)) {
                            // Clique-direito fora da seleção: seleciona a célula.
                            setSel({
                              anchor: { r: ri, c: ci },
                              head: { r: ri, c: ci },
                            });
                            setSelToolbar(null);
                          }
                        }}
                        onDoubleClick={() => {
                          if (cell.editable) startEdit({ r: ri, c: ci });
                        }}
                        onContextMenu={
                          appearanceEdit
                            ? (e) => {
                                // Abre DIRETO a aparência da célula (ou da
                                // seleção inteira, se o clique caiu dentro
                                // dela — o pointerdown já colapsou a seleção
                                // para a célula quando caiu fora).
                                e.preventDefault();
                                setSelToolbar(null);
                                setMenu({
                                  kind: "batchColor",
                                  x: e.clientX,
                                  y: e.clientY,
                                });
                              }
                            : undefined
                        }
                      >
                        {isEditing && editing.source === "cell" ? (
                          <input
                            autoFocus
                            ref={cellInputRef}
                            value={editing.draft}
                            onChange={(e) =>
                              setEditing((cur) =>
                                cur ? { ...cur, draft: e.target.value } : cur
                              )
                            }
                            onBlur={() => commitEdit()}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                commitEdit("down");
                              } else if (e.key === "Tab") {
                                e.preventDefault();
                                commitEdit("right");
                              } else if (e.key === "Escape") {
                                e.preventDefault();
                                cancelEdit();
                              }
                            }}
                            className={cn(
                              "absolute inset-0 size-full border-none bg-transparent px-2 py-1 text-sm outline-none",
                              align
                            )}
                            aria-label="Editar célula"
                          />
                        ) : cell.content === "goal" && cell.goal ? (
                          // v1.7: célula de meta — as MESMAS peças da tabela
                          // de slide (meta editável + realizado · atingimento).
                          <div className="text-xs leading-tight">
                            <GoalCellBody
                              kit={goalKit}
                              view={cell.goal}
                              rowHasRealized={row.goal?.hasRealized ?? false}
                              editing={goalEditing === `${row.key}|${cell.goal.month ?? ""}`}
                              pending={goalPending.has(`${row.key}|${cell.goal.month ?? ""}`)}
                              onStartEdit={() => setGoalEditing(`${row.key}|${cell.goal!.month ?? ""}`)}
                              onCommit={(raw) =>
                                cell.goal?.month && commitGoal(row.key, cell.goal.month, raw)
                              }
                              onCancel={() => setGoalEditing(null)}
                            />
                          </div>
                        ) : (
                          <span
                            className={cn(
                              spanClass,
                              formulaError && "text-destructive",
                              cell.content === "label" && row.goal?.bold && "font-semibold"
                            )}
                          >
                            {(isEditing ? editing.draft : display) || " "}
                          </span>
                        )}
                        {refCells?.has(`${ri}:${ci}`) ? (
                          // Célula citada pela fórmula em digitação.
                          <span
                            aria-hidden
                            className="pointer-events-none absolute inset-0 rounded-[2px] bg-amber-400/10 ring-2 ring-amber-500/80 ring-inset"
                          />
                        ) : null}
                        {selected ? (
                          <span
                            aria-hidden
                            className="bg-brand/10 pointer-events-none absolute inset-0"
                          />
                        ) : null}
                        {t.cellBorders?.[k] ? (
                          // Contorno interno via overlay (boxShadow inline no
                          // <td> suprimiria o anel Tailwind da célula âncora).
                          <span
                            aria-hidden
                            className="pointer-events-none absolute inset-0"
                            style={{
                              boxShadow: `inset 0 0 0 1px ${t.cellBorders[k]}`,
                            }}
                          />
                        ) : null}
                      </td>
                    );
                  })}
                  {structureEdit ? <td className="w-8 px-0.5" /> : null}
                </tr>
              );
            })}
            {structureEdit ? (
              <tr>
                <td colSpan={domCols} className="px-0.5 py-0.5">
                  <button
                    type="button"
                    className="text-muted-foreground hover:text-foreground hover:bg-accent flex h-6 w-full items-center justify-center gap-1 rounded text-xs"
                    title="Adicionar linha"
                    aria-label="Adicionar linha"
                    onClick={addRow}
                  >
                    <Plus className="size-4" /> linha
                  </button>
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
        {matrix.loading ? (
          <div className="text-muted-foreground flex items-center gap-1.5 px-2 py-1 text-xs">
            <Loader2 className="size-3 animate-spin" /> Carregando dados…
          </div>
        ) : staleRefreshing ? (
          <div className="text-muted-foreground flex items-center gap-1.5 px-2 py-1 text-xs">
            <Loader2 className="size-3 animate-spin" /> Atualizando…
          </div>
        ) : null}
        {matrix.error ? (
          <div
            className="text-destructive truncate px-2 py-1 text-xs"
            title={matrix.error}
          >
            Não foi possível carregar os dados: {matrix.error}
          </div>
        ) : null}
      </div>

      {/* ---- menus/painéis flutuantes ---- */}
      {menu?.kind === "ctx" ? (
        <ContextMenu
          x={menu.x}
          y={menu.y}
          onClose={() => setMenu(null)}
          coloring={{
            scopes: menu.scopes,
            onScope: (scope) =>
              setMenu({
                kind: "color",
                x: menu.x,
                y: menu.y,
                scope,
                column: menu.column,
                rowKey: menu.rowKey,
              }),
          }}
        />
      ) : null}
      {menu?.kind === "color" ? (
        <ColorPopover
          x={menu.x}
          y={menu.y}
          title={
            menu.scope === "col"
              ? "Cor da coluna"
              : menu.scope === "row"
                ? "Cor da linha"
                : "Cor da célula"
          }
          value={colorValue(menu)}
          onChange={(cp) => setColor(menu, cp)}
          onClose={() => setMenu(null)}
          align={{
            value: alignValue(menu),
            onSelect: (a) => setAlign(menu, a),
          }}
        />
      ) : null}
      {menu?.kind === "colPanel"
        ? (() => {
            const col = qt.columns.find((c) => c.id === menu.colId);
            if (!col) return null;
            return (
              <ColumnPanel
                x={menu.x}
                y={menu.y}
                column={col}
                available={available}
                goalColumns={qt.columns.filter((c) => c.kind === "goal")}
                onChange={(patch) => patchColumn(col.id, patch)}
                onDelete={() => deleteColumn(col.id)}
                onClose={() => setMenu(null)}
              />
            );
          })()
        : null}
      {menu?.kind === "rowPanel" ? (
        <RowPanel
          x={menu.x}
          y={menu.y}
          row={qt.rows.find((r) => r.id === menu.rowId)}
          goalData={goalsData?.rows[menu.rowId]}
          realizedCatalog={realizedCatalog}
          onChange={(patch) => patchRow(menu.rowId, patch)}
          onAddRows={(rows) => addRowsAfter(menu.rowId, rows)}
          onDelete={() => deleteRow(menu.rowId)}
          onClose={() => setMenu(null)}
        />
      ) : null}
      {menu?.kind === "batchColor" && sel
        ? (() => {
            const anchor = cellAt(sel.anchor);
            if (!anchor) return null;
            const ak = `${anchor.rowKey}:${anchor.colKey}`;
            const { x, y } = menu;
            return (
              <ColorPopover
                x={x}
                y={y}
                title={
                  multiSel
                    ? `Aparência da seleção (${rectCells().length} células)`
                    : "Aparência da célula"
                }
                value={t.cellColors?.[ak] ?? {}}
                onChange={setBatchColor}
                onClose={() => setMenu(null)}
                align={{
                  value: t.cellAlign?.[ak],
                  onSelect: setBatchAlign,
                }}
                border={{
                  value: t.cellBorders?.[ak],
                  onChange: setBatchBorder,
                }}
                footer={
                  // Atalhos p/ aparência de linha/coluna (o menu de 2 passos
                  // por escopo saiu do clique-direito da célula).
                  !multiSel ? (
                    <>
                      <MenuBtn
                        onClick={() =>
                          setMenu({
                            kind: "color",
                            x,
                            y,
                            scope: "row",
                            column: anchor.colKey,
                            rowKey: anchor.rowKey,
                          })
                        }
                      >
                        <Palette /> Cor da linha…
                      </MenuBtn>
                      <MenuBtn
                        onClick={() =>
                          setMenu({
                            kind: "color",
                            x,
                            y,
                            scope: "col",
                            column: anchor.colKey,
                            rowKey: anchor.rowKey,
                          })
                        }
                      >
                        <Palette /> Cor da coluna…
                      </MenuBtn>
                    </>
                  ) : undefined
                }
              />
            );
          })()
        : null}
      {/* Mini-toolbar da seleção multi-célula (aparece ao soltar o arrasto).
          Via portal: `fixed` dentro do item do RGL (transform) abre deslocado. */}
      {selToolbar && multiSel && !menu ? (
        <BodyPortal>
        <div
          className="bg-popover text-popover-foreground fixed z-50 flex items-center gap-0.5 rounded-md border p-1 shadow-md"
          style={{
            left: Math.max(4, Math.min(selToolbar.x, window.innerWidth - 160)),
            top: Math.max(4, Math.min(selToolbar.y, window.innerHeight - 48)),
          }}
        >
          {canEdit && onAppearanceChange ? (
            <button
              type="button"
              className="hover:bg-accent hover:text-accent-foreground flex items-center gap-1 rounded-sm px-2 py-1 text-xs"
              onClick={() =>
                setMenu({ kind: "batchColor", x: selToolbar.x, y: selToolbar.y })
              }
            >
              <Palette className="size-3.5" /> Aparência
            </button>
          ) : null}
          <button
            type="button"
            className="hover:bg-accent hover:text-accent-foreground flex items-center gap-1 rounded-sm px-2 py-1 text-xs"
            onClick={copySelection}
          >
            <Copy className="size-3.5" /> Copiar
          </button>
          <button
            type="button"
            className="hover:bg-accent hover:text-accent-foreground flex items-center gap-1 rounded-sm px-2 py-1 text-xs"
            onClick={() => {
              clearSelection();
              setSelToolbar(null);
            }}
          >
            <Eraser className="size-3.5" /> Limpar
          </button>
        </div>
        </BodyPortal>
      ) : null}
    </div>
  );
}
