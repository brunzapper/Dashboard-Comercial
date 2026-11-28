// Versão: 1.1 | Data: 28/11/2026
// v1.1 (28/11/2026): auditoria de UX — o seletor travava a aba por dezenas de
//   segundos com centenas de campos. Três causas corrigidas:
//   (1) renderizava TODAS as opções no DOM (e um Tooltip por item) → agora
//       renderiza no máximo MAX_RENDER itens por vez (virtualização simples:
//       "mostrar mais" explícito) e usa `title` nativo no lugar de Tooltip;
//   (2) a busca do cmdk é fuzzy por subsequência e o `value` do item juntava
//       rótulo+valor+código+grupo, então "MRR" casava quase tudo → a filtragem
//       é própria (todos os termos como SUBSTRING, sem acento/caixa, ordenando
//       "começa com" antes de "contém");
//   (3) abria já com a visão "Todas" → agora o chip inicial é a primeira base
//       indicada em `preferredChips` (as bases do widget), quando houver.
// SELETOR DE CAMPOS do construtor (esquema por Base, fase 5). Mesmo contrato
// do Combobox (options/value/onValueChange/chips) — troca direta nos pontos de
// dimensão, métrica e filtro —, com três diferenças pensadas para quem procura
// um campo entre centenas:
//   - os GRUPOS aparecem sempre (Base · tipo — ver lib/widgets/field-picker.ts),
//     inclusive na visão "Todas", com o nome limpo do campo;
//   - "Recentes" no topo (por contexto, neste navegador — conveniência, nunca
//     dado: localStorage com try/catch);
//   - a busca casa também o código da origem (`searchText`, ex.: UF_CRM_…).
// Opção com `disabledReason` segue visível e explicada (política do app).
"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import type { ComboboxChip, ComboboxOption } from "@/components/ui/combobox";

const ALL_CHIP_KEY = "__all__";
const RECENTS_GROUP = "★ Recentes";
const MAX_RECENTS = 6;
/** Teto de itens no DOM por abertura (cada "mostrar mais" soma outro lote). */
export const FIELD_PICKER_PAGE = 60;

type PickerOption = ComboboxOption & { searchText?: string };

/**
 * Bases (chaves de chip) que todo FieldPicker descendente abre selecionadas.
 * O construtor de widget publica aqui as bases do widget; fora dele fica vazio
 * e o seletor abre em "Todas".
 */
export const PreferredFieldChipsContext = createContext<string[]>([]);

/** Minúsculas sem acento — "metrica" acha "Métrica". */
export function normalizeSearch(s: string): string {
  return s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

/**
 * Filtro do seletor: todos os termos digitados precisam aparecer como
 * SUBSTRING no texto da opção. Devolve a lista ordenada por relevância
 * (rótulo começa com o 1º termo > rótulo contém > só código/grupo).
 */
export function filterFieldOptions<T extends PickerOption>(
  options: T[],
  query: string
): T[] {
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return options;
  const scored: { opt: T; score: number }[] = [];
  for (const opt of options) {
    const label = normalizeSearch(opt.cleanLabel ?? opt.label);
    const hay = normalizeSearch(
      `${opt.label} ${opt.cleanLabel ?? ""} ${opt.searchText ?? ""} ${opt.group ?? ""}`
    );
    if (!terms.every((t) => hay.includes(t))) continue;
    const score = label.startsWith(terms[0])
      ? 0
      : terms.every((t) => label.includes(t))
        ? 1
        : 2;
    scored.push({ opt, score });
  }
  // sort estável: dentro do mesmo score mantém a ordem original do catálogo.
  return scored.sort((a, b) => a.score - b.score).map((s) => s.opt);
}

function recentsStorageKey(context: string): string {
  return `field-picker:recent:${context}`;
}

function readRecents(context: string): string[] {
  try {
    const raw = window.localStorage.getItem(recentsStorageKey(context));
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : [];
  } catch {
    return [];
  }
}

function pushRecent(context: string, value: string): void {
  try {
    const next = [value, ...readRecents(context).filter((v) => v !== value)].slice(
      0,
      MAX_RECENTS
    );
    window.localStorage.setItem(recentsStorageKey(context), JSON.stringify(next));
  } catch {
    // sem storage: sem recentes
  }
}

export interface FieldPickerProps {
  options: PickerOption[];
  value: string;
  onValueChange: (value: string) => void;
  chips?: ComboboxChip[];
  /** Chips (bases) que abrem selecionados — normalmente as bases do widget. */
  preferredChips?: string[];
  /** "dimension" | "metric" | "filter"… — separa os Recentes por uso. */
  context?: string;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  "aria-label"?: string;
}

export function FieldPicker({
  options,
  value,
  onValueChange,
  chips,
  preferredChips,
  context = "campo",
  placeholder = "— campo —",
  className,
  disabled = false,
  "aria-label": ariaLabel,
}: FieldPickerProps) {
  const [open, setOpen] = useState(false);
  const [activeChip, setActiveChip] = useState(ALL_CHIP_KEY);
  const [recents, setRecents] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [pages, setPages] = useState(1);
  const ctxPreferred = useContext(PreferredFieldChipsContext);
  const effectivePreferred = preferredChips ?? ctxPreferred;

  const selected = options.find((o) => o.value === value);
  const hasChips = Boolean(chips && chips.length > 0);
  const chipActive = hasChips && activeChip !== ALL_CHIP_KEY;

  const { groups, total, shown } = useMemo(() => {
    const byChip = chipActive
      ? options.filter((o) => !o.chips || o.chips.includes(activeChip))
      : options;
    const visible = filterFieldOptions(byChip, query);
    const limit = pages * FIELD_PICKER_PAGE;
    const slice = visible.slice(0, limit);
    const byValue = new Map(slice.map((o) => [o.value, o]));
    const out: { key: string; items: PickerOption[]; recent?: boolean }[] = [];
    // Recentes só sem busca (com busca a relevância manda).
    const recentItems = query.trim()
      ? []
      : recents
          .map((v) => byValue.get(v))
          .filter((o): o is PickerOption => Boolean(o));
    if (recentItems.length > 0) {
      out.push({ key: RECENTS_GROUP, items: recentItems, recent: true });
    }
    const byGroup = new Map<string, PickerOption[]>();
    const order: string[] = [];
    for (const opt of slice) {
      const key = opt.group ?? "";
      if (!byGroup.has(key)) {
        byGroup.set(key, []);
        order.push(key);
      }
      byGroup.get(key)!.push(opt);
    }
    for (const key of order) out.push({ key, items: byGroup.get(key)! });
    return { groups: out, total: visible.length, shown: slice.length };
  }, [options, chipActive, activeChip, recents, query, pages]);

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) {
      setRecents(readRecents(context));
      setQuery("");
      setPages(1);
      // Abre já na base do widget (evita renderizar o catálogo inteiro).
      const pref = effectivePreferred.find((k) => chips?.some((c) => c.key === k));
      setActiveChip(pref ?? ALL_CHIP_KEY);
    }
  };

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-label={ariaLabel}
          disabled={disabled}
          title={selected?.title}
          className={cn("h-9 justify-between font-normal", className)}
        >
          <span className={cn("truncate", !selected && "text-muted-foreground")}>
            {selected ? selected.label : placeholder}
          </span>
          <ChevronsUpDown className="size-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[var(--radix-popover-trigger-width)] min-w-80 p-0"
        align="start"
      >
        <Command shouldFilter={false}>
          <CommandInput
            value={query}
            onValueChange={(v) => {
              setQuery(v);
              setPages(1);
            }}
            placeholder="Buscar campo ou código (UF_CRM…)"
          />
          {hasChips ? (
            <div className="flex max-h-24 flex-wrap gap-1 overflow-y-auto border-b p-1.5">
              {[{ key: ALL_CHIP_KEY, label: "Todas" }, ...(chips ?? [])].map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => {
                    setActiveChip(chip.key);
                    setPages(1);
                  }}
                  className={cn(
                    "rounded-full border px-2 py-0.5 text-xs transition-colors",
                    activeChip === chip.key
                      ? "border-brand bg-brand text-brand-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          ) : null}
          <CommandList className="max-h-96">
            <CommandEmpty>Nenhum campo.</CommandEmpty>
            {groups.map((group) => (
              <CommandGroup key={group.key} heading={group.key || undefined}>
                {group.items.map((opt) => {
                  // Nome limpo: o grupo já diz a Base.
                  const shownLabel = opt.cleanLabel ?? opt.label;
                  const tooltip = opt.disabledReason ?? opt.title;
                  return (
                    <CommandItem
                      key={`${group.recent ? "r:" : ""}${opt.value}`}
                      // value só precisa ser ÚNICO (a filtragem é nossa).
                      value={`${group.recent ? "★" : ""}${opt.value}`}
                      title={tooltip}
                      aria-disabled={Boolean(opt.disabledReason)}
                      className={cn(opt.disabledReason && "cursor-not-allowed opacity-50")}
                      onSelect={() => {
                        if (opt.disabledReason) return;
                        pushRecent(context, opt.value);
                        onValueChange(opt.value);
                        setOpen(false);
                      }}
                    >
                      <Check
                        className={cn(
                          "size-4",
                          opt.value === value ? "opacity-100" : "opacity-0"
                        )}
                      />
                      <span className="truncate">{shownLabel}</span>
                      {opt.searchText ? (
                        <span className="text-muted-foreground ml-auto truncate pl-2 text-xs">
                          {opt.searchText}
                        </span>
                      ) : null}
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            ))}
            {shown < total ? (
              <div className="text-muted-foreground flex items-center justify-between gap-2 border-t px-3 py-2 text-xs">
                <span>
                  Mostrando {shown} de {total}. Refine a busca ou escolha uma base.
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setPages((p) => p + 1)}
                >
                  Mostrar mais
                </Button>
              </div>
            ) : null}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
