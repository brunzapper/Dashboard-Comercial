// Versão: 1.0 | Data: 28/11/2026
// Upload de imagem do widget Imagem (0157). Rota (não Server Action): o corpo é
// binário e uma action serializaria a fila do cliente. Proteções: anti-CSRF por
// origin, sessão, teto de tamanho ANTES de ler o corpo, formato por BYTES
// (nunca pelo Content-Type do cliente; SVG recusado) e escrita pelo client RLS
// do usuário (a policy exige edição do board e path com a identidade dele).
import { createClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/service";
import { getSessionInfo } from "@/lib/auth/session";
import {
  IMAGE_EXT,
  IMAGE_MAX_BYTES,
  isImageAssetId,
  sniffImageMime,
} from "@/lib/widgets/image-asset";

const BUCKET = "widget-images";
const json = (body: unknown, status: number) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return new Response(null, { status: 403 });
  }
  const session = await getSessionInfo();
  if (!session) return new Response(null, { status: 401 });

  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > IMAGE_MAX_BYTES + 64 * 1024) {
    return json({ error: "Imagem acima de 2 MB." }, 413);
  }
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ error: "Envio inválido." }, 400);
  }
  const file = form.get("file");
  const dashboardId = form.get("dashboardId");
  if (!(file instanceof File) || !isImageAssetId(dashboardId)) {
    return json({ error: "Envio inválido." }, 400);
  }
  if (file.size > IMAGE_MAX_BYTES) {
    return json({ error: "Imagem acima de 2 MB." }, 413);
  }
  const bytes = new Uint8Array(await file.arrayBuffer());
  const mime = sniffImageMime(bytes);
  if (!mime) {
    return json({ error: "Formato não suportado. Use PNG, JPG, WebP ou GIF." }, 415);
  }

  const supabase = await createClient();
  const { data: dashboard } = await supabase
    .from("dashboards")
    .select("organization_id, status")
    .eq("id", dashboardId)
    .maybeSingle();
  if (!dashboard || dashboard.status === "trashed") {
    return json({ error: "Dashboard não encontrado." }, 404);
  }
  const orgId = dashboard.organization_id as string;
  const path = `${orgId}/${session.user.id}/${dashboardId}/${crypto.randomUUID()}.${IMAGE_EXT[mime]}`;

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(path, bytes, { contentType: mime, upsert: false });
  if (uploadError) {
    console.error("[widget-images] upload rejeitado", {
      dashboard: dashboardId,
      bytes: bytes.length,
      error: uploadError.message,
    });
    return json({ error: "Sem permissão para enviar imagem neste dashboard." }, 403);
  }
  const { data: row, error } = await supabase
    .from("widget_images")
    .insert({
      organization_id: orgId,
      dashboard_id: dashboardId,
      object_path: path,
      mime_type: mime,
      byte_size: bytes.length,
      created_by: session.user.id,
    })
    .select("id")
    .single();
  if (error || !row) {
    // Sem a linha o arquivo ficaria órfão: remove (service role — o delete do
    // Storage exige SELECT, que depende da linha que não existe).
    try {
      await createServiceClient().storage.from(BUCKET).remove([path]);
    } catch {
      /* órfão sem referência: inofensivo */
    }
    return json({ error: "Não foi possível registrar a imagem." }, 500);
  }
  return json({ id: row.id as string }, 201);
}
