// Versão: 1.0 | Data: 28/11/2026
// Imagem ENVIADA do widget Imagem (substitui a URL externa — 28/11/2026).
// Módulo PURO e client-safe: limites, detecção de formato por BYTES (nunca
// pelo Content-Type do cliente) e montagem do endereço servido pela própria
// origem. O binário vive no bucket privado `widget-images` (0157).

export const IMAGE_MAX_BYTES = 2 * 1024 * 1024;

export type ImageMime = "image/png" | "image/jpeg" | "image/webp" | "image/gif";

export const IMAGE_EXT: Record<ImageMime, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
};

// SVG fica de fora de propósito: servido da própria origem e aberto direto numa
// aba executaria script.
export const IMAGE_ACCEPT = "image/png,image/jpeg,image/webp,image/gif";

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isImageAssetId(v: unknown): v is string {
  return typeof v === "string" && UUID_RE.test(v);
}

/** Formato real do arquivo pelos primeiros bytes; null = não suportado. */
export function sniffImageMime(b: Uint8Array): ImageMime | null {
  if (b.length < 16) return null;
  if (
    b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 &&
    b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a
  ) return "image/png";
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (
    b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x38 &&
    (b[4] === 0x37 || b[4] === 0x39) && b[5] === 0x61
  ) return "image/gif";
  if (
    b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 &&
    b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50
  ) return "image/webp";
  return null;
}

/** Endereço da imagem no app logado; o link público troca a base. */
export const WIDGET_IMAGE_BASE = "/api/widget-images";

export function widgetImageSrc(
  assetId: string | null | undefined,
  base: string = WIDGET_IMAGE_BASE
): string | null {
  return isImageAssetId(assetId) ? `${base}/${assetId}` : null;
}
