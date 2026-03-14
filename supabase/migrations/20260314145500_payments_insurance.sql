create table if not exists public.insurance_verifications (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  patient_id uuid not null references public.patients(id) on delete cascade,
  insurance_plan_id uuid references public.insurance_plans(id) on delete set null,
  status text not null default 'pending',
  payload jsonb,
  checked_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.insurance_verifications enable row level security;

create policy "insurance_verifications_org_access"
  on public.insurance_verifications for all
  using (organization_id = (select organization_id from public.profiles where id = (select auth.uid())));

alter table public.payments add column if not exists organization_id uuid references public.organizations(id) on delete set null;
alter table public.payments add column if not exists processor_payment_id text;

create policy "payments_org_access"
  on public.payments for all
  using (organization_id = (select organization_id from public.profiles where id = (select auth.uid())));
