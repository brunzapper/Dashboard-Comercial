// Versão: 1.0 | Data: 28/11/2026
// Serve a imagem enviada ao app LOGADO (RLS de widget_images + policy do
// Storage). O id é um UUID imutável (um arquivo novo = id novo), então o cache
// privado de 24h é seguro.
import { createClient } from "@/lib/supabase/server";
import { isImageAssetId } from "@/lib/widgets/image-asset";

const BUCKET = "widget-images";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!isImageAssetId(id)) return new Response(null, { status: 404 });
  const supabase = await createClient();
  const { data: row } = await supabase
    .from("widget_images")
    .select("object_path, mime_type")
    .eq("id", id)
    .maybeSingle();
  if (!row) return new Response(null, { status: 404 });
  const { data, error } = await supabase.storage.from(BUCKET).download(row.object_path as string);
  if (error || !data) return new Response(null, { status: 404 });
  return new Response(data, {
    headers: {
      "Content-Type": row.mime_type as string,
      "Cache-Control": "private, max-age=86400, immutable",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
    },
  });
}
