-- BrainSystem multi-tenant organisation accounts.
-- Each organisation owns an isolated workspace. Super administrators receive read/audit visibility.

create table if not exists public.tenants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  status text not null default 'pending_review',
  owner_user_id uuid not null references auth.users(id),
  logo_url text,
  website text,
  contact_email text,
  country text default 'Ghana',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tenant_members (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null,
  status text not null default 'active',
  invited_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  unique (tenant_id, user_id)
);

create table if not exists public.tenant_invites (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  email text not null,
  role text not null,
  token_hash text unique not null,
  expires_at timestamptz not null,
  accepted_at timestamptz,
  invited_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

alter table public.tenants enable row level security;
alter table public.tenant_members enable row level security;
alter table public.tenant_invites enable row level security;

create or replace function public.is_tenant_member(p_tenant_id uuid)
returns boolean language sql security definer stable set search_path = public as $$
  select exists (
    select 1 from public.tenant_members
    where tenant_id = p_tenant_id
      and user_id = auth.uid()
      and status = 'active'
  );
$$;

create or replace function public.is_super_administrator()
returns boolean language sql security definer stable set search_path = public as $$
  select exists (
    select 1
    from public.user_roles ur
    join public.roles r on r.id = ur.role_id
    where ur.user_id = auth.uid()
      and r.name in ('super_administrator','platform_administrator')
  );
$$;

create policy tenants_owner_select on public.tenants for select using (
  owner_user_id = auth.uid() or public.is_tenant_member(id) or public.is_super_administrator()
);
create policy tenants_owner_insert on public.tenants for insert with check (owner_user_id = auth.uid());
create policy tenants_owner_update on public.tenants for update using (
  owner_user_id = auth.uid() or public.is_super_administrator()
);

create policy tenant_members_own_select on public.tenant_members for select using (
  user_id = auth.uid() or public.is_tenant_member(tenant_id) or public.is_super_administrator()
);
create policy tenant_members_owner_insert on public.tenant_members for insert with check (
  public.is_tenant_member(tenant_id) or exists (
    select 1 from public.tenants t where t.id = tenant_id and t.owner_user_id = auth.uid()
  )
);
create policy tenant_members_owner_update on public.tenant_members for update using (
  public.is_tenant_member(tenant_id) or public.is_super_administrator()
);

create policy tenant_invites_owner on public.tenant_invites for all using (
  public.is_tenant_member(tenant_id) or public.is_super_administrator()
) with check (
  public.is_tenant_member(tenant_id) or public.is_super_administrator()
);

create index if not exists idx_tenants_owner on public.tenants(owner_user_id);
create index if not exists idx_tenants_slug on public.tenants(slug);
create index if not exists idx_tenant_members_tenant on public.tenant_members(tenant_id);
create index if not exists idx_tenant_members_user on public.tenant_members(user_id);

-- Tenant ownership on core records. Existing rows may be assigned by a controlled migration before launch.
alter table public.schools add column if not exists tenant_id uuid references public.tenants(id);
alter table public.competition_editions add column if not exists tenant_id uuid references public.tenants(id);
alter table public.competition_registrations add column if not exists tenant_id uuid references public.tenants(id);
alter table public.audit_logs add column if not exists tenant_id uuid references public.tenants(id);

create index if not exists idx_schools_tenant on public.schools(tenant_id);
create index if not exists idx_editions_tenant on public.competition_editions(tenant_id);
create index if not exists idx_registrations_tenant on public.competition_registrations(tenant_id);
create index if not exists idx_audit_tenant on public.audit_logs(tenant_id);
