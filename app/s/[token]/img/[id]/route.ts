// Versão: 1.0 | Data: 28/11/2026
// Imagem do widget Imagem no LINK PÚBLICO de um snapshot. Sem policy anon: o
// token é validado como na page (hash, ativo, não expirado, board fora da
// lixeira) e SÓ serve o arquivo que o settings CONGELADO do snapshot
// referencia, da MESMA organização. Qualquer falha = 404 uniforme.
import { createServiceClient } from "@/lib/supabase/service";
import { hashToken, isTokenShaped } from "@/lib/snapshots/token";
import { isSnapshotExpired } from "@/lib/snapshots/expiry";
import { isImageAssetId } from "@/lib/widgets/image-asset";
import type { SnapshotConfig } from "@/lib/snapshots/types";

const BUCKET = "widget-images";
const notFound = () => new Response(null, { status: 404 });

export async function GET(
  _request: Request,
  context: { params: Promise<{ token: string; id: string }> }
) {
  const { token, id } = await context.params;
  if (!isTokenShaped(token) || !isImageAssetId(id)) return notFound();

  const service = createServiceClient();
  const { data: snap } = await service
    .from("snapshots")
    .select("status, expires_at, dashboard_id, config")
    .eq("token_hash", hashToken(token))
    .maybeSingle();
  if (!snap || snap.status !== "active") return notFound();
  if (isSnapshotExpired(snap.expires_at as string | null)) return notFound();

  const cfg = snap.config as SnapshotConfig | null;
  const referenced = (cfg?.widgets ?? []).some(
    (w) => w.settings?.image?.assetId === id
  );
  if (!referenced) return notFound();

  const { data: dash } = await service
    .from("dashboards")
    .select("status, organization_id")
    .eq("id", snap.dashboard_id as string)
    .maybeSingle();
  if (!dash || dash.status === "trashed") return notFound();

  const { data: row } = await service
    .from("widget_images")
    .select("object_path, mime_type")
    .eq("id", id)
    .eq("organization_id", dash.organization_id as string)
    .maybeSingle();
  if (!row) return notFound();
  const { data, error } = await service.storage.from(BUCKET).download(row.object_path as string);
  if (error || !data) return notFound();
  return new Response(data, {
    headers: {
      "Content-Type": row.mime_type as string,
      "Cache-Control": "private, max-age=300",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
    },
  });
}
