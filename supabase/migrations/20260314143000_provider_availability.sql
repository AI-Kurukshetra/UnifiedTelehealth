create table if not exists public.provider_availability (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references public.providers(id) on delete cascade,
  organization_id uuid not null references public.organizations(id) on delete cascade,
  day_of_week int not null,
  start_time time not null,
  end_time time not null,
  timezone text not null default 'UTC',
  created_at timestamptz not null default now()
);

create table if not exists public.provider_time_off (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references public.providers(id) on delete cascade,
  organization_id uuid not null references public.organizations(id) on delete cascade,
  start_at timestamptz not null,
  end_at timestamptz not null,
  reason text,
  created_at timestamptz not null default now()
);

create table if not exists public.calendar_events (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references public.providers(id) on delete cascade,
  organization_id uuid not null references public.organizations(id) on delete cascade,
  source text not null default 'manual',
  external_id text,
  title text,
  start_at timestamptz not null,
  end_at timestamptz not null,
  created_at timestamptz not null default now()
);

alter table public.provider_availability enable row level security;
alter table public.provider_time_off enable row level security;
alter table public.calendar_events enable row level security;

create policy "provider_availability_org_access"
  on public.provider_availability for all
  using (organization_id = (select organization_id from public.profiles where id = (select auth.uid())));

create policy "provider_time_off_org_access"
  on public.provider_time_off for all
  using (organization_id = (select organization_id from public.profiles where id = (select auth.uid())));

create policy "calendar_events_org_access"
  on public.calendar_events for all
  using (organization_id = (select organization_id from public.profiles where id = (select auth.uid())));
