"use client";
// Versão: 2.0 | Data: 08/12/2026
// v2.0 (08/12/2026): deixou de ser uma seção própria ("Dia útil e meta"):
//   vira o bloco "Meses e dia útil" DENTRO de "Comparação e meta"
//   (BusinessDayFields). A "Linha de meta" foi absorvida pela comparação com
//   meta (o construtor converte a goalLine antiga ao abrir o widget); fica só
//   o aviso para o caso raro de linha antiga convivendo com comparação de
//   período, com o botão de removê-la.
// Versão: 1.1 | Data: 20/07/2026
// Seção "Dia útil e meta" do builder: (a) settings.periodWindow — janela de
// períodos equivalentes com dropdown no card ("3 meses", "Este trimestre"…)
// e toggle dia útil × dia cheio; (b) settings.businessDayAlign — alinhar os
// meses do gráfico pelo mesmo dia útil (pernas por mês no engine); (c)
// settings.goalLine — linha de meta/ritmo sobre buckets mensais (resolveGoal).
// UI mínima: escopo operação/responsável da goalLine fica acessível via
// preset/JSON (o builder não carrega as listas de entidades aqui). A métrica
// da meta é a chave do registry (Configurações → Metas); os builtins entram
// como sugestão de datalist. Arquivo próprio p/ não inflar o widget-builder.
// v1.1: campo "Janela própria (meses)" (windowMonths, alias legado) trocado
// pela configuração da janela de períodos (periodWindow).
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { HelpHint } from "@/components/ui/help-hint";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  PERIOD_WINDOW_LABELS,
  type BusinessDayAlignSettings,
  type GoalLineSettings,
  type PeriodWindowKey,
  type PeriodWindowSettings,
} from "@/lib/widgets/types";

// Ordem canônica de exibição das chaves da janela (mesma dos rótulos).
const PW_ORDER = Object.keys(PERIOD_WINDOW_LABELS) as PeriodWindowKey[];

export function BusinessDayFields({
  bdAlign,
  onBdAlignChange,
  periodWindow,
  onPeriodWindowChange,
  hasMonthlyDim,
  legacyGoalLine,
  onRemoveLegacyGoalLine,
}: {
  bdAlign: BusinessDayAlignSettings;
  onBdAlignChange: (v: BusinessDayAlignSettings) => void;
  periodWindow?: PeriodWindowSettings;
  onPeriodWindowChange: (v: PeriodWindowSettings | undefined) => void;
  hasMonthlyDim: boolean;
  /** goalLine antiga ainda ligada (convive com comparação de período). */
  legacyGoalLine?: GoalLineSettings | null;
  onRemoveLegacyGoalLine?: () => void;
}) {
  const patchAlign = (p: Partial<BusinessDayAlignSettings>) =>
    onBdAlignChange({ ...bdAlign, ...p });
  const pwEnabled = periodWindow != null;
  const pwOptions = periodWindow?.options ?? [];
  const patchPw = (p: Partial<PeriodWindowSettings>) =>
    onPeriodWindowChange({ ...(periodWindow ?? {}), ...p });
  return (
    <div className="flex flex-col gap-3 border-t pt-3">
      <p className="text-sm font-medium">Meses e dia útil</p>
      {legacyGoalLine?.enabled ? (
        <div className="bg-muted/50 flex flex-col gap-2 rounded-md p-2 text-xs">
          <span>
            Este gráfico ainda tem a linha de meta antiga (métrica &quot;
            {legacyGoalLine.metric ?? "mrr"}&quot;). Para editá-la aqui, troque
            &quot;Comparar com&quot; para &quot;Meta&quot;.
          </span>
          {onRemoveLegacyGoalLine ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="self-start"
              onClick={onRemoveLegacyGoalLine}
            >
              Remover a linha antiga
            </Button>
          ) : null}
        </div>
      ) : null}
      <label className="flex items-center gap-2 text-sm">
        <Checkbox
          checked={pwEnabled}
          onCheckedChange={(v) =>
            onPeriodWindowChange(
              v === true
                ? { options: [...PW_ORDER], default: "6m", showAlignToggle: true }
                : undefined
            )
          }
        />
        Janela de meses no card (períodos equivalentes)
      </label>
      <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
        <span>
          Dropdown no próprio card (&quot;3 meses&quot;, &quot;Este
          trimestre&quot;…). Requer dimensão de data mensal.
        </span>
        <HelpHint ariaLabel="Como a janela de meses funciona">
          <p>
            Cada mês da janela recebe o recorte EQUIVALENTE ao período da
            barra — por dia útil (mesmo estágio) ou por dia cheio. A seleção do
            dropdown é compartilhada entre os usuários do dashboard.
          </p>
        </HelpHint>
      </p>
      {pwEnabled ? (
        <>
          {!hasMonthlyDim ? (
            <p className="text-destructive text-xs">
              Este widget não tem dimensão de data mensal (Mês/ano, Nome do
              mês) — a janela ficará sem efeito.
            </p>
          ) : null}
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs">Opções do dropdown</Label>
            <div className="grid grid-cols-2 gap-1.5">
              {PW_ORDER.map((k) => (
                <label key={k} className="flex items-center gap-2 text-xs">
                  <Checkbox
                    checked={pwOptions.includes(k)}
                    onCheckedChange={(v) => {
                      const next =
                        v === true
                          ? PW_ORDER.filter(
                              (o) => pwOptions.includes(o) || o === k
                            )
                          : pwOptions.filter((o) => o !== k);
                      patchPw({ options: next });
                    }}
                  />
                  {PERIOD_WINDOW_LABELS[k]}
                </label>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between gap-2">
            <Label className="text-xs">Janela padrão</Label>
            <Select
              value={periodWindow?.default ?? "__none__"}
              onValueChange={(v) =>
                patchPw({
                  default:
                    v === "__none__" ? undefined : (v as PeriodWindowKey),
                })
              }
            >
              <SelectTrigger className="h-8 w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="__none__">— sem janela —</SelectItem>
                {PW_ORDER.map((k) => (
                  <SelectItem key={k} value={k}>
                    {PERIOD_WINDOW_LABELS[k]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <label className="flex items-center gap-2 text-xs">
            <Checkbox
              checked={periodWindow?.showAlignToggle ?? false}
              onCheckedChange={(v) =>
                patchPw({ showAlignToggle: v === true })
              }
            />
            Expor no card o seletor &quot;dia útil × dia cheio&quot;
          </label>
        </>
      ) : null}

      <label className="flex items-center gap-2 text-sm">
        <Checkbox
          checked={bdAlign.enabled ?? false}
          onCheckedChange={(v) => patchAlign({ enabled: v === true })}
        />
        Alinhar meses pelo mesmo dia útil
      </label>
      <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
        <span>
          Compara meses no mesmo estágio (até o dia útil corrente). Requer
          dimensão de data mensal e período ativo.
        </span>
        <HelpHint ariaLabel="Como o alinhamento por dia útil funciona">
          <p>
            Cada mês do período conta só até o N-ésimo dia útil (N = dia útil
            corrente). Feriados vêm de Configurações → Metas. Com o
            alinhamento ativo, a Comparação é ignorada.
          </p>
        </HelpHint>
      </p>
      {bdAlign.enabled ? (
        <>
          {!hasMonthlyDim ? (
            <p className="text-destructive text-xs">
              Este widget não tem dimensão de data mensal (Mês/ano, Nome do
              mês) — o alinhamento ficará sem efeito.
            </p>
          ) : null}
          <div className="flex flex-col gap-1.5">
            <Label>Dia útil de referência</Label>
            <Select
              value={bdAlign.reference ?? "today"}
              onValueChange={(v) =>
                patchAlign({
                  reference: v as BusinessDayAlignSettings["reference"],
                })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">
                  Hoje (limitado ao fim do período)
                </SelectItem>
                <SelectItem value="period_end">
                  Fim do período selecionado
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </>
      ) : null}

    </div>
  );
}
