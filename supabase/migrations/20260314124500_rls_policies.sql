-- RLS policies for core tables

create policy "profiles_select_own"
  on public.profiles for select
  using (id = (select auth.uid()));

create policy "profiles_update_own"
  on public.profiles for update
  using (id = (select auth.uid()));

create policy "profiles_insert_self"
  on public.profiles for insert
  with check (id = (select auth.uid()));

create policy "patients_org_access"
  on public.patients for all
  using (organization_id = (select organization_id from public.profiles where id = (select auth.uid())));

create policy "providers_org_access"
  on public.providers for all
  using (organization_id = (select organization_id from public.profiles where id = (select auth.uid())));

create policy "appointments_org_access"
  on public.appointments for all
  using (organization_id = (select organization_id from public.profiles where id = (select auth.uid())));

create policy "messages_org_access"
  on public.messages for all
  using (organization_id = (select organization_id from public.profiles where id = (select auth.uid())));