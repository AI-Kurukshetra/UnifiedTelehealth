create table if not exists public.clinical_notes (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  appointment_id uuid references public.appointments(id) on delete set null,
  patient_id uuid not null references public.patients(id) on delete cascade,
  provider_id uuid references public.providers(id) on delete set null,
  template_name text,
  content text not null,
  coding_suggestions jsonb,
  created_at timestamptz not null default now()
);

alter table public.clinical_notes enable row level security;

create policy "clinical_notes_org_access"
  on public.clinical_notes for all
  using (organization_id = (select organization_id from public.profiles where id = (select auth.uid())));
