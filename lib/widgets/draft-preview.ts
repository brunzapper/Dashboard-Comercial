// Versão: 1.0 | Data: 28/11/2026
// Prévia ao vivo do construtor (auditoria UX 28/11/2026, U4/B2): quais visuais
// têm prévia. Módulo comum (cliente + server action — arquivo "use server" só
// pode exportar funções assíncronas).
import type { VisualType, WidgetSettings } from "@/lib/widgets/types";

export const PREVIEWABLE_VISUALS: readonly VisualType[] = [
  "barra",
  "barra_horizontal",
  "linha",
  "pizza",
  "funil",
  "kpi",
  "tabela",
];

export function supportsDraftPreview(
  visualType: VisualType,
  settings?: WidgetSettings
): boolean {
  if (!PREVIEWABLE_VISUALS.includes(visualType)) return false;
  return !(visualType === "tabela" && settings?.rowMode === "records");
}
