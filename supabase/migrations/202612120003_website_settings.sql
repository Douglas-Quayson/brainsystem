-- Central website customization settings for platform and organisation websites.

create table if not exists public.website_settings (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid unique references public.tenants(id) on delete cascade,
  name text not null,
  tagline text,
  primary_color text,
  accent_color text,
  hero_image text,
  sections jsonb not null default '{}'::jsonb,
  is_published boolean not null default false,
  published_at timestamptz,
  updated_by uuid references auth.users(id),
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (tenant_id, name)
);

alter table public.website_settings enable row level security;

create policy website_settings_read on public.website_settings for select using (
  tenant_id is null
  or public.is_tenant_member(tenant_id)
  or public.is_super_administrator()
);

create policy website_settings_write on public.website_settings for all using (
  (tenant_id is not null and public.is_tenant_member(tenant_id))
  or public.is_super_administrator()
) with check (
  (tenant_id is not null and public.is_tenant_member(tenant_id))
  or public.is_super_administrator()
);

create index if not exists idx_website_settings_tenant on public.website_settings(tenant_id);
create unique index if not exists idx_website_settings_platform_name on public.website_settings(name) where tenant_id is null;
