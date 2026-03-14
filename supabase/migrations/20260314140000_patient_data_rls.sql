-- RLS policies for patient clinical data

create policy "medical_records_patient_access"
  on public.medical_records for select
  using (
    patient_id in (
      select id from public.patients
      where profile_id = (select auth.uid())
      or organization_id = (select organization_id from public.profiles where id = (select auth.uid()))
    )
  );

create policy "prescriptions_patient_access"
  on public.prescriptions for select
  using (
    patient_id in (
      select id from public.patients
      where profile_id = (select auth.uid())
      or organization_id = (select organization_id from public.profiles where id = (select auth.uid()))
    )
  );

create policy "lab_results_patient_access"
  on public.lab_results for select
  using (
    patient_id in (
      select id from public.patients
      where profile_id = (select auth.uid())
      or organization_id = (select organization_id from public.profiles where id = (select auth.uid()))
    )
  );

create policy "vital_signs_patient_access"
  on public.vital_signs for select
  using (
    patient_id in (
      select id from public.patients
      where profile_id = (select auth.uid())
      or organization_id = (select organization_id from public.profiles where id = (select auth.uid()))
    )
  );
