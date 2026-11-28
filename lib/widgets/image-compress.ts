// Versão: 1.0 | Data: 28/11/2026
// Prepara a imagem ESCOLHIDA pelo usuário para caber no teto do upload
// (IMAGE_MAX_BYTES): reduz as dimensões e recodifica no NAVEGADOR antes do
// envio. Tem de ser no cliente — a Vercel corta o corpo da requisição em
// ~4,5 MB, então um arquivo grande nem chegaria à rota.
// Parte PURA (planejamento) testável em jsdom; a parte de canvas só roda no
// browser. O servidor continua validando tudo (bytes + 2 MB): isto é conforto,
// não segurança.
import { IMAGE_MAX_BYTES } from "@/lib/widgets/image-asset";

/** Maior lado aceito depois de reduzir (px). Sobra de resolução p/ um card. */
export const IMAGE_MAX_SIDE = 2560;
/** Menor lado aceitável ao insistir na redução (px). */
export const IMAGE_MIN_SIDE = 320;
/** Arquivo de entrada acima disto nem é decodificado (memória do navegador). */
export const IMAGE_INPUT_LIMIT = 40 * 1024 * 1024;

const PASS_THROUGH = new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);
export const QUALITY_STEPS = [0.9, 0.8, 0.7, 0.6, 0.5];

/** Mantém o arquivo como está? (formato aceito, cabe no teto e na dimensão) */
export function canKeepOriginal(
  type: string,
  bytes: number,
  width: number,
  height: number
): boolean {
  return (
    PASS_THROUGH.has(type) &&
    bytes <= IMAGE_MAX_BYTES &&
    Math.max(width, height) <= IMAGE_MAX_SIDE
  );
}

/** Dimensões após limitar o maior lado a `maxSide` (nunca amplia). */
export function fitDimensions(
  width: number,
  height: number,
  maxSide: number
): { width: number; height: number } {
  const scale = Math.min(1, maxSide / Math.max(width, height));
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

export interface PreparedImage {
  file: File;
  /** Texto curto p/ a tela quando houve conversão/redução. */
  note: string | null;
}

export class ImagePrepareError extends Error {}

function fmtMb(n: number): string {
  return `${(n / (1024 * 1024)).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} MB`;
}

async function decode(file: File): Promise<{
  source: CanvasImageSource;
  width: number;
  height: number;
  close: () => void;
}> {
  try {
    const bmp = await createImageBitmap(file);
    return { source: bmp, width: bmp.width, height: bmp.height, close: () => bmp.close() };
  } catch {
    // Fallback (ex.: SVG, que createImageBitmap não decodifica): <img> via
    // blob URL — rasterizar num <img> não executa script.
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      const width = img.naturalWidth || 1024;
      const height = img.naturalHeight || 1024;
      return { source: img, width, height, close: () => {} };
    } catch {
      throw new ImagePrepareError(
        "Não foi possível abrir este arquivo como imagem. Tente PNG, JPG ou WebP."
      );
    } finally {
      URL.revokeObjectURL(url);
    }
  }
}

function toBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

/**
 * Devolve um arquivo que o servidor aceita (png/jpg/webp/gif ≤ 2 MB) ou lança
 * ImagePrepareError com mensagem amigável. GIF pequeno passa intacto (preserva
 * animação); GIF grande vira imagem estática (1º quadro).
 */
export async function prepareImageForUpload(file: File): Promise<PreparedImage> {
  if (file.size > IMAGE_INPUT_LIMIT) {
    throw new ImagePrepareError(
      `Arquivo muito grande (${fmtMb(file.size)}). Use uma imagem de até ${fmtMb(IMAGE_INPUT_LIMIT)}.`
    );
  }
  const dec = await decode(file);
  try {
    if (canKeepOriginal(file.type, file.size, dec.width, dec.height)) {
      return { file, note: null };
    }
    let side = Math.min(IMAGE_MAX_SIDE, Math.max(dec.width, dec.height));
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new ImagePrepareError("Seu navegador não conseguiu processar a imagem.");

    for (;;) {
      const { width, height } = fitDimensions(dec.width, dec.height, side);
      canvas.width = width;
      canvas.height = height;
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(dec.source, 0, 0, width, height);
      for (const q of QUALITY_STEPS) {
        // WebP guarda transparência; navegador sem encoder WebP devolve PNG
        // (type difere) e então tentamos JPEG sobre fundo branco.
        let blob = await toBlob(canvas, "image/webp", q);
        if (blob && blob.type !== "image/webp") blob = null;
        if (!blob) {
          ctx.globalCompositeOperation = "destination-over";
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, width, height);
          ctx.globalCompositeOperation = "source-over";
          blob = await toBlob(canvas, "image/jpeg", q);
        }
        if (blob && blob.size <= IMAGE_MAX_BYTES) {
          const ext = blob.type === "image/webp" ? "webp" : "jpg";
          const base = file.name.replace(/\.[^.]+$/, "") || "imagem";
          const out = new File([blob], `${base}.${ext}`, { type: blob.type });
          const animated = file.type === "image/gif";
          return {
            file: out,
            note:
              `Imagem otimizada: ${fmtMb(file.size)} → ${fmtMb(out.size)}` +
              ` (${width}×${height})` +
              (animated ? ". A animação do GIF não foi mantida." : "."),
          };
        }
      }
      if (side <= IMAGE_MIN_SIDE) break;
      side = Math.max(IMAGE_MIN_SIDE, Math.round(side * 0.75));
    }
    throw new ImagePrepareError(
      "Não consegui reduzir esta imagem para menos de 2 MB. Tente outra versão do arquivo."
    );
  } finally {
    dec.close();
  }
}
