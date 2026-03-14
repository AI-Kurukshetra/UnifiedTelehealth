create table if not exists public.appointment_reminders (
  id uuid primary key default gen_random_uuid(),
  appointment_id uuid not null references public.appointments(id) on delete cascade,
  organization_id uuid not null references public.organizations(id) on delete cascade,
  channel text not null,
  scheduled_at timestamptz not null,
  message text,
  status text not null default 'scheduled',
  created_at timestamptz not null default now()
);

alter table public.appointment_reminders enable row level security;

create policy "appointment_reminders_org_access"
  on public.appointment_reminders for all
  using (organization_id = (select organization_id from public.profiles where id = (select auth.uid())));
