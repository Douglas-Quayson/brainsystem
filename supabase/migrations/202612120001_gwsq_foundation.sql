-- GWSQ foundation schema. Run in Supabase SQL editor or with the Supabase CLI.
-- This migration deliberately excludes real schools, officials, fees and competition dates.

create extension if not exists "pgcrypto";

create type gwsq_registration_status as enum ('draft','submitted','pending_documents','approved','rejected','withdrawn');
create type gwsq_payment_status as enum ('pending','processing','successful','failed','cancelled','refunded','under_review');

create table if not exists public.roles (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role_id uuid not null references public.roles(id) on delete cascade,
  primary key (user_id, role_id)
);

create table if not exists public.schools (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references auth.users(id),
  name text not null,
  official_reference text,
  school_type text,
  district text,
  address text,
  contact_email text,
  telephone text,
  headteacher_name text,
  coordinating_teacher_name text,
  coordinating_teacher_phone text,
  public_visible boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (owner_user_id, name)
);

create table if not exists public.competition_editions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  year integer not null,
  description text,
  status text not null default 'draft',
  registration_opens_at timestamptz,
  registration_closes_at timestamptz,
  registration_fee numeric(12,2),
  team_size_limit integer,
  rules jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (year, name)
);

create table if not exists public.competition_registrations (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid not null references public.competition_editions(id) on delete restrict,
  school_id uuid not null references public.schools(id) on delete restrict,
  status gwsq_registration_status not null default 'draft',
  submitted_at timestamptz,
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id),
  rejection_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (edition_id, school_id)
);

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  full_name text not null,
  class_level text,
  student_reference text,
  date_of_birth date,
  consent_status text not null default 'pending',
  publication_permission boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  registration_id uuid not null references public.competition_registrations(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete restrict,
  role text not null default 'contestant',
  is_reserve boolean not null default false,
  unique (registration_id, student_id)
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  registration_id uuid not null references public.competition_registrations(id) on delete cascade,
  document_type text not null,
  storage_path text not null,
  status text not null default 'pending',
  rejection_reason text,
  reviewed_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.payment_transactions (
  id uuid primary key default gen_random_uuid(),
  registration_id uuid references public.competition_registrations(id) on delete restrict,
  school_id uuid not null references public.schools(id) on delete restrict,
  provider text not null default 'paystack',
  provider_reference text unique,
  amount numeric(12,2) not null,
  currency text not null default 'GHS',
  status gwsq_payment_status not null default 'pending',
  is_test boolean not null default true,
  verified_at timestamptz,
  provider_payload jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid references auth.users(id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  old_values jsonb,
  new_values jsonb,
  reason text,
  ip_address inet,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.schools enable row level security;
alter table public.competition_registrations enable row level security;
alter table public.students enable row level security;
alter table public.team_members enable row level security;
alter table public.documents enable row level security;
alter table public.payment_transactions enable row level security;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.email));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

create index if not exists idx_schools_owner on public.schools(owner_user_id);
create index if not exists idx_registrations_school on public.competition_registrations(school_id);
create index if not exists idx_registrations_status on public.competition_registrations(status);
create index if not exists idx_students_school on public.students(school_id);
create index if not exists idx_payments_reference on public.payment_transactions(provider_reference);
create index if not exists idx_payments_status on public.payment_transactions(status);

-- Seed only local roles and no fictional people or organisations.
insert into public.roles(name, description) values
('super_administrator','Full platform access'),('platform_administrator','Platform operations'),('competition_director','Competition-wide authority'),('competition_coordinator','Operational fixture coordination'),('academic_coordinator','Question and examination management'),('finance_officer','Payment and reconciliation management'),('registration_officer','Registration and document review'),('content_manager','Website and news content'),('quiz_master','Assigned live competition operations'),('judge','Assigned score assessment'),('school_headteacher','Own school authority'),('school_coordinator','Own school registration operations'),('student','Approved student learning access'),('voter','Eligible campaign voter')
on conflict(name) do nothing;

-- Baseline owner-only policies. Administrator policies should be added by role helper functions.
create policy profiles_select_own on public.profiles for select using (auth.uid() = id);
create policy profiles_update_own on public.profiles for update using (auth.uid() = id);

create policy schools_select_own on public.schools for select using (auth.uid() = owner_user_id);
create policy schools_insert_own on public.schools for insert with check (auth.uid() = owner_user_id);
create policy schools_update_own on public.schools for update using (auth.uid() = owner_user_id);

create policy registrations_select_own on public.competition_registrations for select using (
  exists (select 1 from public.schools s where s.id = school_id and s.owner_user_id = auth.uid())
);
create policy registrations_insert_own on public.competition_registrations for insert with check (
  exists (select 1 from public.schools s where s.id = school_id and s.owner_user_id = auth.uid())
);
create policy registrations_update_own on public.competition_registrations for update using (
  exists (select 1 from public.schools s where s.id = school_id and s.owner_user_id = auth.uid())
);

create policy students_select_own on public.students for select using (
  exists (select 1 from public.schools s where s.id = school_id and s.owner_user_id = auth.uid())
);
create policy students_insert_own on public.students for insert with check (
  exists (select 1 from public.schools s where s.id = school_id and s.owner_user_id = auth.uid())
);

create policy payments_select_own on public.payment_transactions for select using (
  exists (select 1 from public.schools s where s.id = school_id and s.owner_user_id = auth.uid())
);

create policy team_members_select_own on public.team_members for select using (
  exists (
    select 1 from public.competition_registrations r
    join public.schools s on s.id = r.school_id
    where r.id = registration_id and s.owner_user_id = auth.uid()
  )
);
create policy team_members_insert_own on public.team_members for insert with check (
  exists (
    select 1 from public.competition_registrations r
    join public.schools s on s.id = r.school_id
    where r.id = registration_id and s.owner_user_id = auth.uid()
  )
);

create policy documents_select_own on public.documents for select using (
  exists (
    select 1 from public.competition_registrations r
    join public.schools s on s.id = r.school_id
    where r.id = registration_id and s.owner_user_id = auth.uid()
  )
);
create policy documents_insert_own on public.documents for insert with check (
  exists (
    select 1 from public.competition_registrations r
    join public.schools s on s.id = r.school_id
    where r.id = registration_id and s.owner_user_id = auth.uid()
  )
);
