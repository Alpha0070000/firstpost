-- FirstPost backend schema: public playbook library, owner-only cloud projects,
-- read-only share snapshots. Reviewed against the aws-amplify skill's grants/RLS rules.

-- 1. Public playbook library
create table public.playbooks (
  id text primary key,
  track_id text not null
    check (track_id in ('editing', 'wechat', 'comic', 'persona', 'local')),
  locale text not null
    check (locale in ('en', 'zh')),
  industry text
    check (
      industry is null or (
        track_id = 'local'
        and industry in ('restaurant', 'beauty', 'retail', 'repair')
      )
    ),
  version integer not null default 1 check (version >= 1),
  is_active boolean not null default true,
  title text not null,
  summary text not null,
  content jsonb not null check (jsonb_typeof(content) = 'object'),
  updated_at timestamptz not null default now()
);

create index playbooks_track_idx
  on public.playbooks (track_id, locale, is_active);

alter table public.playbooks enable row level security;

create policy "playbooks_select_active"
  on public.playbooks for select
  to anon, authenticated
  using (is_active = true);

grant select on public.playbooks to anon, authenticated;

-- 2. Owner-only cloud projects
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  owner_id text not null default auth.uid()
    references auth."user"(id) on delete cascade,
  slot text not null default 'default',
  schema_version integer not null default 1,
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (owner_id, slot)
);

create index projects_owner_id_idx
  on public.projects (owner_id);

alter table public.projects enable row level security;

create policy "projects_select_own"
  on public.projects for select
  to authenticated
  using ((select auth.uid()) = owner_id);

create policy "projects_insert_own"
  on public.projects for insert
  to authenticated
  with check ((select auth.uid()) = owner_id);

create policy "projects_update_own"
  on public.projects for update
  to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

create policy "projects_delete_own"
  on public.projects for delete
  to authenticated
  using ((select auth.uid()) = owner_id);

grant select, insert, update, delete
  on public.projects to authenticated;

-- 3. Public share snapshots with owner-only writes
create table public.shares (
  id uuid primary key default gen_random_uuid(),
  owner_id text not null default auth.uid()
    references auth."user"(id) on delete cascade,
  slug text not null unique
    check (slug ~ '^[A-Za-z0-9_-]{16,64}$'),
  snapshot jsonb not null,
  revoked boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (owner_id)
);

create index shares_owner_id_idx
  on public.shares (owner_id);

alter table public.shares enable row level security;

create policy "shares_select_public_or_own"
  on public.shares for select
  to anon, authenticated
  using (revoked = false or owner_id = (select auth.uid()));

create policy "shares_insert_own"
  on public.shares for insert
  to authenticated
  with check ((select auth.uid()) = owner_id);

create policy "shares_update_own"
  on public.shares for update
  to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

create policy "shares_delete_own"
  on public.shares for delete
  to authenticated
  using ((select auth.uid()) = owner_id);

grant select (id, slug, snapshot, revoked, updated_at)
  on public.shares to anon;

grant select on public.shares to authenticated;
grant insert, update, delete on public.shares to authenticated;
