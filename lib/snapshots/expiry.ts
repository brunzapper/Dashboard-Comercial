// Versão: 1.0 | Data: 28/11/2026
// TTL do link público (0097): passado ⇒ expirado. Dono ÚNICO — a page e a rota
// de imagem do viewer público (/s/<token>/img/<id>) o usam.
export function isSnapshotExpired(expiresAt: string | null): boolean {
  return Boolean(expiresAt) && new Date(expiresAt as string).getTime() <= Date.now();
}
