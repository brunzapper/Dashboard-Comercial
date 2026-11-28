// Versão: 1.7 | Data: 02/10/2026
// v1.7 (02/10/2026): "Exportar PDF" saiu da barra do modo Apresentar e mora
//   aqui, logo abaixo de Snapshots (e também no menu reduzido de quem só
//   visualiza). Dispara o mesmo pré-render do Apresentar e imprime um slide por
//   página — a aparência do PDF é a mesma de antes.
// v1.6 (02/10/2026): item "Estilo e apresentação" (DashboardStyleSheet) — o
//   estilo do board (lib/dashboards/style.ts) e o comportamento do modo
//   Apresentar. Recebe o estilo padrão da org só para o rótulo "Padrão da
//   organização (…)".
// Versão: 1.5 | Data: 01/10/2026
// v1.5 (01/10/2026): "Apresentar" mora aqui, logo abaixo de "Modo tela cheia"
//   (antes era um botão ao lado do título). Quem NÃO edita também ganha o
//   menu — reduzido às duas entradas de exibição (`canEdit=false`): sem ele, o
//   leitor perderia o modo Apresentar.
// v1.4 (12/09/2026): o sheet Aparência ganhou a superfície EXTERNA
//   (settings.outerBackground) ao lado da interna. "Igual ao interno" é a
//   quarta opção do seletor do entorno e é o que resolve "em conjunto ou
//   separadamente" com um clique — sem ela, escolher a mesma cor duas vezes
//   ficaria dessincronizado na primeira troca.
// Fase 10: menu "⋮" ao lado de "Adicionar widget". Hoje: modo tela cheia
// (Fullscreen API + esconde o chrome, via AppChromeContext) e "Aparência do
// dashboard" (cor de fundo sólida/gradiente). Estruturado p/ novas opções.
// v1.3 (26/07/2026): cromo dos cards no sheet Aparência — checkboxes
//   "Ocultar texto de comparação" (hideComparisonLabels) e "Ocultar selo
//   Nº dia útil" (hideBusinessDayBadges); cada widget pode sobrescrever
//   (Comparação ▸ texto / Aparência ▸ Título e borda).
// v1.2 (25/07/2026): grade fina (espaço v2) — sheet Área de trabalho ganhou o
//   controle "Largura da coluna" (canvas.baseCols, degraus percentuais do
//   default 120) e "Altura da linha" aceita VAZIO = automática (quadrada =
//   largura da célula; grava rowHeight: undefined). Faixas em unidades finas.
// v1.1 (23/07/2026): item "Bases" (escopo de bases do board —
//   BoardSourcesDialog, mesmo dialog do kebab do hub) e "Compartilhamento" →
//   "Acesso" (BoardAccessDialog: funções + pessoas com Ver/Editar/Bloqueado;
//   o Sheet local de visible_to_roles foi absorvido pelo dialog).
"use client";

import { useState, useTransition } from "react";
import {
  Camera,
  FileDown,
  Database,
  PencilLine,
  LayoutGrid,
  Maximize,
  MoreVertical,
  Palette,
  Presentation,
  Type,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ResizableSheetContent } from "@/components/ui/resizable-sheet-content";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useAppChrome } from "@/components/layout/app-shell";
import { ColorField } from "./appearance-controls";
import { dashboardBackgroundCss } from "@/lib/widgets/appearance";
import type { DashboardSettings } from "@/lib/widgets/types";
import {
  DATE_FORMATS,
  DATE_FORMAT_LABELS,
  DEFAULT_DATE_FORMAT,
  type DateFormat,
} from "@/lib/widgets/format";
import { updateDashboardSettings } from "@/app/(app)/dashboards/actions";
import { BASE_COLS, GRID_MAX_COLS } from "@/lib/widgets/grid-space";
import { SnapshotsPanel, type SnapshotPeriodCapture } from "./snapshots-panel";
import { BoardSourcesDialog } from "./board-sources-dialog";
import { ManualBaseSheet } from "@/components/manual-base/manual-base-sheet";
import { BoardAccessDialog } from "./board-access-dialog";
import { DashboardStyleSheet } from "./dashboard-style-sheet";

type BgMode = "none" | "solid" | "gradient";
// O entorno tem uma opção a mais: herdar a cor INTERNA. É ela que faz "definir
// as duas em conjunto" ser um clique, sem duplicar a config.
type OuterMode = "none" | "same" | "solid" | "gradient";

// Degraus do controle "Largura da coluna" (canvas.baseCols): mais colunas na
// mesma largura = coluna mais fina. 120 é o default (100%).
const BASE_COL_CHOICES = [240, 180, 150, 120, 96, 80, 60];

// JSON com chaves ordenadas e `undefined` omitido: o objeto gravado pode ter
// vindo do banco com outra ordem de chaves, e isso não é alteração.
function stableJson(v: unknown): string {
  return JSON.stringify(v, (_k, val: unknown) =>
    val && typeof val === "object" && !Array.isArray(val)
      ? Object.fromEntries(
          Object.entries(val as Record<string, unknown>).sort(([a], [b]) =>
            a < b ? -1 : a > b ? 1 : 0
          )
        )
      : val
  );
}

export function DashboardMenu({
  dashboardId,
  settings,
  snapshotPeriod,
  onPresent,
  onExportPdf,
  canEdit = true,
  orgStyleKey = null,
}: {
  dashboardId: string;
  /** v1.6: estilo padrão dos dashboards da org (rótulo da herança). */
  orgStyleKey?: string | null;
  /** v1.5: abre o modo Apresentar (o shell prepara os slides). */
  onPresent?: () => void;
  /** v1.7: exporta os slides em PDF (pré-render + impressão do navegador). */
  onExportPdf?: () => void;
  /** v1.5: false = só as entradas de exibição (tela cheia / Apresentar). */
  canEdit?: boolean;
  settings: DashboardSettings;
  // Contexto do período do dashboard (0059): captura do período congelado na
  // criação de snapshots.
  snapshotPeriod?: SnapshotPeriodCapture;
}) {
  const { toggleFullscreen } = useAppChrome();
  const [bgOpen, setBgOpen] = useState(false);
  const [styleOpen, setStyleOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [canvasOpen, setCanvasOpen] = useState(false);
  const [snapshotsOpen, setSnapshotsOpen] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  // Base manual (0142): números digitados que entram nas fórmulas.
  const [manualBaseOpen, setManualBaseOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  // Área de trabalho (grid fino): largura da coluna (densidade baseCols),
  // nº de colunas da área e altura da linha (vazio = automática/quadrada).
  const canvas = settings.canvas ?? {};
  // Degraus de densidade do controle "Largura da coluna", do mais fino ao mais
  // grosso. O rótulo mostra a largura relativa ao default (120 → 100%).
  const baseColsFromChoice = (idx: number) =>
    BASE_COL_CHOICES[Math.max(0, Math.min(BASE_COL_CHOICES.length - 1, idx))];
  const choiceFromBaseCols = (v: number) => {
    let best = 0;
    for (let i = 1; i < BASE_COL_CHOICES.length; i++) {
      if (Math.abs(BASE_COL_CHOICES[i] - v) < Math.abs(BASE_COL_CHOICES[best] - v))
        best = i;
    }
    return best;
  };
  const [colWidthIdx, setColWidthIdx] = useState<number>(() =>
    choiceFromBaseCols(canvas.baseCols ?? BASE_COLS)
  );
  const [cols, setCols] = useState<number>(canvas.cols ?? BASE_COLS);
  // String para permitir o VAZIO = altura automática (célula quadrada).
  const [rowHeight, setRowHeight] = useState<string>(
    canvas.rowHeight != null ? String(canvas.rowHeight) : ""
  );
  function saveCanvas() {
    const rh = rowHeight.trim() === "" ? undefined : Number(rowHeight);
    startTransition(async () => {
      await updateDashboardSettings(dashboardId, {
        ...settings,
        canvas: {
          ...settings.canvas,
          baseCols: baseColsFromChoice(colWidthIdx),
          cols: Math.min(
            GRID_MAX_COLS,
            Math.max(12, Math.round(cols) || BASE_COLS)
          ),
          rowHeight:
            rh != null && Number.isFinite(rh) && rh > 0
              ? Math.min(120, Math.max(3, rh))
              : undefined,
        },
      });
      setCanvasOpen(false);
    });
  }

  const bg = settings.background;
  const [mode, setMode] = useState<BgMode>(bg?.mode ?? "none");
  const [solid, setSolid] = useState(bg?.color ?? "#0b1220");
  const [from, setFrom] = useState(bg?.from ?? "#0b1220");
  const [to, setTo] = useState(bg?.to ?? "#1e293b");
  const [angle, setAngle] = useState(bg?.angle ?? 135);
  // Superfície EXTERNA (12/09/2026): cabeçalho, abas, barra de período e a
  // janela ao redor — o que antes ficava sempre no tema do sistema.
  const outer = settings.outerBackground;
  const [outerMode, setOuterMode] = useState<OuterMode>(outer?.mode ?? "none");
  const [outerSolid, setOuterSolid] = useState(outer?.color ?? "#0b1220");
  const [outerFrom, setOuterFrom] = useState(outer?.from ?? "#0b1220");
  const [outerTo, setOuterTo] = useState(outer?.to ?? "#1e293b");
  const [outerAngle, setOuterAngle] = useState(outer?.angle ?? 135);
  const [dateFmt, setDateFmt] = useState<DateFormat>(
    settings.dateFormat ?? DEFAULT_DATE_FORMAT
  );
  // Escala de fonte do dashboard (1 = 100%; guardada como string p/ o Select).
  const [fontScale, setFontScale] = useState<string>(
    String(settings.fontScale ?? 1)
  );
  // Cromo dos cards (26/07/2026): padrões do dashboard; widgets sobrescrevem
  // (tri-state em comparison.hideLabel / appearance.hideBusinessDayBadge).
  const [hideCmpLabels, setHideCmpLabels] = useState(
    settings.hideComparisonLabels ?? false
  );
  const [hideBdBadges, setHideBdBadges] = useState(
    settings.hideBusinessDayBadges ?? false
  );

  // O que o "Aplicar" gravaria — também é a base do aviso de não salvo (U13):
  // compara o patch com o que está gravado, então trocar e destrocar um
  // controle não acusa alteração.
  function bgPatch(): Partial<DashboardSettings> {
    const nextBg: DashboardSettings["background"] | undefined =
      mode === "none"
        ? undefined
        : mode === "solid"
          ? { mode: "solid", color: solid }
          : { mode: "gradient", from, to, angle };
    const nextOuter: DashboardSettings["outerBackground"] =
      outerMode === "none"
        ? undefined
        : outerMode === "same"
          ? { mode: "same" }
          : outerMode === "solid"
            ? { mode: "solid", color: outerSolid }
            : {
                mode: "gradient",
                from: outerFrom,
                to: outerTo,
                angle: outerAngle,
              };
    const nextScale = Number(fontScale);
    return {
      background: nextBg,
      outerBackground: nextOuter,
      dateFormat: dateFmt,
      fontScale:
        Number.isFinite(nextScale) && nextScale !== 1 ? nextScale : undefined,
      hideComparisonLabels: hideCmpLabels ? true : undefined,
      hideBusinessDayBadges: hideBdBadges ? true : undefined,
    };
  }

  function save() {
    const patch = bgPatch();
    startTransition(async () => {
      await updateDashboardSettings(dashboardId, { ...settings, ...patch });
      setBgOpen(false);
    });
  }

  const bgDirty =
    stableJson(bgPatch()) !==
    stableJson({
      background: settings.background,
      outerBackground: settings.outerBackground,
      dateFormat: settings.dateFormat ?? DEFAULT_DATE_FORMAT,
      fontScale:
        settings.fontScale != null && settings.fontScale !== 1
          ? settings.fontScale
          : undefined,
      hideComparisonLabels: settings.hideComparisonLabels ? true : undefined,
      hideBusinessDayBadges: settings.hideBusinessDayBadges ? true : undefined,
    });

  // O estado deste painel vive no menu (não remonta a cada abertura): ao
  // descartar, volta ao que está gravado — senão a próxima abertura mostraria
  // o rascunho abandonado.
  function resetBgDraft() {
    setMode(bg?.mode ?? "none");
    setSolid(bg?.color ?? "#0b1220");
    setFrom(bg?.from ?? "#0b1220");
    setTo(bg?.to ?? "#1e293b");
    setAngle(bg?.angle ?? 135);
    setOuterMode(outer?.mode ?? "none");
    setOuterSolid(outer?.color ?? "#0b1220");
    setOuterFrom(outer?.from ?? "#0b1220");
    setOuterTo(outer?.to ?? "#1e293b");
    setOuterAngle(outer?.angle ?? 135);
    setDateFmt(settings.dateFormat ?? DEFAULT_DATE_FORMAT);
    setFontScale(String(settings.fontScale ?? 1));
    setHideCmpLabels(settings.hideComparisonLabels ?? false);
    setHideBdBadges(settings.hideBusinessDayBadges ?? false);
  }

  function requestBgOpenChange(next: boolean): boolean {
    if (!next && bgDirty && !pending) {
      if (!window.confirm("Descartar as alterações de fundo, data e fonte?"))
        return false;
      resetBgDraft();
    }
    setBgOpen(next);
    return true;
  }

  const preview =
    mode === "none"
      ? undefined
      : dashboardBackgroundCss(
          mode === "solid"
            ? { mode: "solid", color: solid }
            : { mode: "gradient", from, to, angle }
        );

  const outerPreview =
    outerMode === "none"
      ? undefined
      : outerMode === "same"
        ? preview
        : dashboardBackgroundCss(
            outerMode === "solid"
              ? { mode: "solid", color: outerSolid }
              : { mode: "gradient", from: outerFrom, to: outerTo, angle: outerAngle }
          );

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" aria-label="Mais opções">
            <MoreVertical className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {/* 28/11/2026 (D1): itens agrupados por tema — eram 10 itens soltos. */}
          <DropdownMenuLabel className="text-muted-foreground text-xs">
            Exibir
          </DropdownMenuLabel>
          <DropdownMenuItem onSelect={() => toggleFullscreen()}>
            <Maximize className="size-4" /> Modo tela cheia
          </DropdownMenuItem>
          {onPresent ? (
            <DropdownMenuItem
              onSelect={() => onPresent()}
              title="Cada aba vira um slide em tela cheia (←/→ navegam, Esc sai)"
            >
              <Presentation className="size-4" /> Apresentar
            </DropdownMenuItem>
          ) : null}
          {canEdit ? (
          <>
          <DropdownMenuSeparator />
          <DropdownMenuLabel className="text-muted-foreground text-xs">
            Visual
          </DropdownMenuLabel>
          <DropdownMenuItem
            onSelect={(e) => {
              e.preventDefault();
              setStyleOpen(true);
            }}
          >
            <Type className="size-4" /> Estilo e apresentação
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={(e) => {
              e.preventDefault();
              setBgOpen(true);
            }}
          >
            <Palette className="size-4" /> Fundo, data e fonte
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={(e) => {
              e.preventDefault();
              setCanvasOpen(true);
            }}
          >
            <LayoutGrid className="size-4" /> Grade e densidade
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuLabel className="text-muted-foreground text-xs">
            Dados
          </DropdownMenuLabel>
          <DropdownMenuItem
            onSelect={(e) => {
              e.preventDefault();
              setSourcesOpen(true);
            }}
          >
            <Database className="size-4" /> Bases
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={(e) => {
              e.preventDefault();
              setManualBaseOpen(true);
            }}
          >
            <PencilLine className="size-4" /> Base manual
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuLabel className="text-muted-foreground text-xs">
            Compartilhar
          </DropdownMenuLabel>
          <DropdownMenuItem
            onSelect={(e) => {
              e.preventDefault();
              setShareOpen(true);
            }}
          >
            <Users className="size-4" /> Acesso
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={(e) => {
              e.preventDefault();
              setSnapshotsOpen(true);
            }}
          >
            <Camera className="size-4" /> Snapshots
          </DropdownMenuItem>
          </>
          ) : null}
          {/* v1.7: fora do bloco de edição — quem só visualiza também exporta. */}
          {onExportPdf ? (
            <DropdownMenuItem
              onSelect={() => onExportPdf()}
              title="Um slide por página 16:9 — prepara todos os slides e abre a impressão (Salvar como PDF)"
            >
              <FileDown className="size-4" /> Exportar PDF
            </DropdownMenuItem>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Editor de fundo num Sheet (painel lateral) — robusto, não some ao
          mover o mouse como o Popover ancorado anterior. */}
      <Sheet open={bgOpen} onOpenChange={requestBgOpenChange}>
        <ResizableSheetContent
          storageKey="panel-w:dashboard-appearance"
          defaultWidth={384}
          className="overflow-y-auto"
        >
          <SheetHeader>
            <SheetTitle>Fundo, data e fonte</SheetTitle>
            <SheetDescription>
              Ajustes finos: fundo da área e do entorno, formato de data e
              escala de fonte.
            </SheetDescription>
            <Button
              variant="link"
              size="sm"
              className="h-auto self-start p-0 text-xs"
              onClick={() => {
                if (requestBgOpenChange(false)) setStyleOpen(true);
              }}
            >
              Quer trocar a linguagem visual inteira? Estilo e apresentação →
            </Button>
          </SheetHeader>
          <div className="flex flex-col gap-3 px-4 pb-8">
            <div className="flex flex-col gap-1">
              <Label className="text-xs">Fundo da área (interno)</Label>
              <Select value={mode} onValueChange={(v) => setMode(v as BgMode)}>
                <SelectTrigger className="h-8">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Padrão (tema)</SelectItem>
                  <SelectItem value="solid">Cor sólida</SelectItem>
                  <SelectItem value="gradient">Gradiente</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {mode === "solid" ? (
              <ColorField label="Cor" value={solid} onChange={setSolid} />
            ) : null}

            {mode === "gradient" ? (
              <>
                <ColorField label="De" value={from} onChange={setFrom} />
                <ColorField label="Até" value={to} onChange={setTo} />
                <div className="flex flex-col gap-1">
                  <Label className="text-xs">Ângulo: {angle}°</Label>
                  <input
                    type="range"
                    min={0}
                    max={360}
                    value={angle}
                    onChange={(e) => setAngle(Number(e.target.value))}
                  />
                </div>
              </>
            ) : null}

            {preview ? (
              <div
                className="h-10 rounded-md border"
                style={{ background: preview }}
              />
            ) : null}

            {/* Entorno: cabeçalho, abas, barra de período e a janela. */}
            <div className="flex flex-col gap-1 border-t pt-3">
              <Label className="text-xs">Fundo ao redor (externo)</Label>
              <p className="text-muted-foreground text-xs">
                Cabeçalho, abas, barra de período e as margens da página. A cor
                do texto é ajustada sozinha para manter a leitura.
              </p>
              <Select
                value={outerMode}
                onValueChange={(v) => setOuterMode(v as OuterMode)}
              >
                <SelectTrigger className="h-8">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Padrão (tema)</SelectItem>
                  <SelectItem value="same">Igual ao interno</SelectItem>
                  <SelectItem value="solid">Cor sólida</SelectItem>
                  <SelectItem value="gradient">Gradiente</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {outerMode === "solid" ? (
              <ColorField
                label="Cor do entorno"
                value={outerSolid}
                onChange={setOuterSolid}
              />
            ) : null}

            {outerMode === "gradient" ? (
              <>
                <ColorField
                  label="De (entorno)"
                  value={outerFrom}
                  onChange={setOuterFrom}
                />
                <ColorField
                  label="Até (entorno)"
                  value={outerTo}
                  onChange={setOuterTo}
                />
                <div className="flex flex-col gap-1">
                  <Label className="text-xs">Ângulo: {outerAngle}°</Label>
                  <input
                    type="range"
                    min={0}
                    max={360}
                    value={outerAngle}
                    onChange={(e) => setOuterAngle(Number(e.target.value))}
                  />
                </div>
              </>
            ) : null}

            {outerPreview ? (
              <div
                className="h-10 rounded-md border"
                style={{ background: outerPreview }}
              />
            ) : null}

            <div className="flex flex-col gap-1">
              <Label className="text-xs">Formato de data padrão</Label>
              <Select
                value={dateFmt}
                onValueChange={(v) => setDateFmt(v as DateFormat)}
              >
                <SelectTrigger className="h-8">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DATE_FORMATS.map((f) => (
                    <SelectItem key={f} value={f}>
                      {DATE_FORMAT_LABELS[f]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-muted-foreground text-xs">
                Aplicado a todas as datas das tabelas. Cada coluna pode
                sobrescrever (duplo-clique no cabeçalho na edição de layout).
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <Label className="text-xs">Escala da fonte</Label>
              <Select value={fontScale} onValueChange={setFontScale}>
                <SelectTrigger className="h-8">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0.9">90%</SelectItem>
                  <SelectItem value="1">100% (padrão)</SelectItem>
                  <SelectItem value="1.15">115%</SelectItem>
                  <SelectItem value="1.3">130%</SelectItem>
                  <SelectItem value="1.5">150%</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-muted-foreground text-xs">
                Multiplica o tamanho dos textos de todos os widgets. Ajustes em
                px por widget (Aparência ▸ Texto) não são afetados.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <Label className="text-xs">Cromo dos cards</Label>
              <label className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={hideCmpLabels}
                  onCheckedChange={(v) => setHideCmpLabels(v === true)}
                />
                Ocultar o texto de comparação (&quot;vs. período…&quot;)
              </label>
              <label className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={hideBdBadges}
                  onCheckedChange={(v) => setHideBdBadges(v === true)}
                />
                Ocultar o selo &quot;Nº dia útil&quot;
              </label>
              <p className="text-muted-foreground text-xs">
                O badge de variação (▲/▼) continua nos cards. Cada widget pode
                sobrescrever: seção Comparação do editor (texto) e Aparência ▸
                Título e borda (selo).
              </p>
            </div>

            <div className="bg-background/95 sticky bottom-0 -mx-4 flex items-center gap-3 border-t px-4 py-3 backdrop-blur">
              <Button size="sm" onClick={save} disabled={pending || !bgDirty}>
                {pending ? "Aplicando…" : "Aplicar"}
              </Button>
              <span className="text-muted-foreground text-xs" role="status">
                {bgDirty ? "Alterações não aplicadas" : "Nada a aplicar"}
              </span>
            </div>
          </div>
        </ResizableSheetContent>
      </Sheet>

      {/* Bases: escopo de bases do board (settings.sourceScope). */}
      <ManualBaseSheet open={manualBaseOpen} onOpenChange={setManualBaseOpen} />
      {styleOpen ? (
        <DashboardStyleSheet
          open={styleOpen}
          onOpenChange={setStyleOpen}
          dashboardId={dashboardId}
          settings={settings}
          orgStyleKey={orgStyleKey}
          onOpenFineTuning={() => setBgOpen(true)}
        />
      ) : null}
      <BoardSourcesDialog
        boardId={dashboardId}
        kanban={false}
        open={sourcesOpen}
        onOpenChange={setSourcesOpen}
      />

      {/* Acesso: funções (visible_to_roles) + pessoas (board_access, 0088). */}
      <BoardAccessDialog
        boardId={dashboardId}
        kanban={false}
        open={shareOpen}
        onOpenChange={setShareOpen}
      />

      {/* Snapshots: links públicos congelados de uma aba (sem login). O painel
          carrega a lista/opções ao abrir; o link aparece só na criação. */}
      <Sheet open={snapshotsOpen} onOpenChange={setSnapshotsOpen}>
        <ResizableSheetContent
          storageKey="panel-w:snapshots"
          defaultWidth={448}
          className="overflow-y-auto"
        >
          <SheetHeader>
            <SheetTitle>Snapshots</SheetTitle>
            <SheetDescription>
              Acesso público (sem login) aos resultados de uma aba, com dados
              congelados e restrições de visibilidade.
            </SheetDescription>
          </SheetHeader>
          {snapshotsOpen ? (
            <SnapshotsPanel dashboardId={dashboardId} period={snapshotPeriod} />
          ) : null}
        </ResizableSheetContent>
      </Sheet>

      {/* Área de trabalho: densidade do grid (colunas + altura da linha). A
          largura/altura da área é ajustada arrastando a alça no modo edição. */}
      <Sheet open={canvasOpen} onOpenChange={setCanvasOpen}>
        <ResizableSheetContent
          storageKey="panel-w:dashboard-workspace"
          defaultWidth={384}
          className="overflow-y-auto"
        >
          <SheetHeader>
            <SheetTitle>Grade e densidade</SheetTitle>
            <SheetDescription>
              Densidade do grid. Arraste a alça no canto (modo edição) para mudar o
              tamanho da área.
            </SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-3 px-4 pb-8">
            <div className="flex flex-col gap-1">
              <Label className="text-xs">
                Largura da coluna:{" "}
                {Math.round((BASE_COLS / baseColsFromChoice(colWidthIdx)) * 100)}%
              </Label>
              <input
                type="range"
                min={0}
                max={BASE_COL_CHOICES.length - 1}
                step={1}
                value={colWidthIdx}
                onChange={(e) => setColWidthIdx(Number(e.target.value))}
              />
              <p className="text-muted-foreground text-xs">
                Colunas mais finas dão mais precisão ao posicionar; 100% é o
                padrão ({BASE_COLS} colunas na largura da tela).
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <Label className="text-xs">Colunas do grid: {cols}</Label>
              <input
                type="range"
                min={12}
                max={GRID_MAX_COLS}
                value={cols}
                onChange={(e) => setCols(Number(e.target.value))}
              />
            </div>
            <div className="flex flex-col gap-1">
              <Label className="text-xs">Altura da linha (px)</Label>
              <Input
                type="number"
                min={3}
                max={120}
                step="any"
                placeholder="Automática (quadrada)"
                value={rowHeight}
                onChange={(e) => setRowHeight(e.target.value)}
                className="h-8"
              />
              <p className="text-muted-foreground text-xs">
                Vazio = automática: a linha fica com a mesma altura que a
                largura da coluna (células quadradas).
              </p>
            </div>
            <Button size="sm" onClick={saveCanvas} disabled={pending}>
              Aplicar
            </Button>
          </div>
        </ResizableSheetContent>
      </Sheet>
    </>
  );
}
