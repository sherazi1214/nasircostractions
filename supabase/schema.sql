-- =====================================================================
-- Nasir Hayat Construction website: Supabase setup
-- Supabase Dashboard -> SQL Editor -> New query -> paste this -> Run
-- Safe to run more than once.
-- =====================================================================

-- 1) Website content (all text, projects, services, gallery, portfolio...) as one JSON row
create table if not exists public.site_content (
  id         text primary key default 'main',
  data       jsonb       not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2) Contact form enquiries
create table if not exists public.contact_messages (
  id         uuid primary key default gen_random_uuid(),
  name       text        not null,
  phone      text        not null,
  service    text,
  details    text,
  created_at timestamptz not null default now()
);
create index if not exists contact_messages_created_idx on public.contact_messages (created_at desc);

-- 3) Lock the tables. The website talks to them only from the server using the
--    secret service_role key (which bypasses RLS). With RLS on and no policies,
--    the public/anon key cannot read or write anything.
alter table public.site_content     enable row level security;
alter table public.contact_messages enable row level security;

-- 4) Storage bucket for uploaded images (8 MB limit, images only).
--    PUBLIC bucket: visitors load pictures straight from Supabase's CDN (fast).
--    Only your server (service_role key) can upload or delete files.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('uploads', 'uploads', true, 8388608,
        array['image/jpeg','image/png','image/webp','image/gif','image/avif'])
on conflict (id) do update
  set public = true,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;
