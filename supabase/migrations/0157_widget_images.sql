-- Imagens ENVIADAS para o widget Imagem (substitui a URL externa).
-- O binário vive em bucket PRIVADO; o app serve pela própria origem
-- (/api/widget-images/<id> logado, /s/<token>/img/<id> no link público —
-- este via service role após validar o token). NUNCA criar policy `to anon`
-- nem tornar o bucket público (invariante dos Snapshots).
create table public.widget_images (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  dashboard_id uuid references public.dashboards(id) on delete set null,
  object_path text not null unique,
  mime_type text not null check (mime_type in ('image/png','image/jpeg','image/webp','image/gif')),
  byte_size integer not null check (byte_size between 16 and 2097152),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
create index widget_images_org_idx on public.widget_images (organization_id);
create index widget_images_dashboard_idx on public.widget_images (dashboard_id);
alter table public.widget_images enable row level security;

-- Leitura: qualquer membro da org (o id é um UUID que só aparece no settings
-- de um widget que a pessoa já consegue ler; cópias de board referenciam o
-- MESMO arquivo, então não amarramos à visibilidade do board de origem).
create policy widget_images_read on public.widget_images
  for select to authenticated using (
    organization_id in (select public.auth_org_ids())
  );
-- Escrita: só quem EDITA o board, sempre em nome próprio e na org do board.
create policy widget_images_insert on public.widget_images
  for insert to authenticated with check (
    created_by = (select auth.uid())
    and organization_id in (select public.auth_org_ids())
    and dashboard_id is not null
    and public.auth_board_editable(dashboard_id)
    and exists (select 1 from public.dashboards d
      where d.id = widget_images.dashboard_id
        and d.organization_id = widget_images.organization_id)
  );
create policy widget_images_delete on public.widget_images
  for delete to authenticated using (created_by = (select auth.uid()));
grant select, insert, delete on public.widget_images to authenticated;

insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
values ('widget-images', 'widget-images', false, 2097152,
  array['image/png','image/jpeg','image/webp','image/gif']);
create policy widget_images_object_read on storage.objects for select to authenticated using (
  bucket_id = 'widget-images' and exists (
    select 1 from public.widget_images w where w.object_path = name
  )
);
-- path: <org>/<usuário>/<dashboard>/<uuid>.<ext>
create policy widget_images_object_insert on storage.objects for insert to authenticated with check (
  bucket_id = 'widget-images'
  and (storage.foldername(name))[2] = (select auth.uid())::text
  and exists (select 1 from public.dashboards d
    where d.id::text = (storage.foldername(name))[3]
      and d.organization_id::text = (storage.foldername(name))[1]
      and d.status <> 'trashed' and public.auth_board_editable(d.id))
);
create policy widget_images_object_delete on storage.objects for delete to authenticated using (
  bucket_id = 'widget-images' and (storage.foldername(name))[2] = (select auth.uid())::text
);
