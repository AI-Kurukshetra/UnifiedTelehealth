-- RLS policies for documents and message attachments

create policy "documents_org_access"
  on public.documents for all
  using (organization_id = (select organization_id from public.profiles where id = (select auth.uid())));

create policy "message_attachments_org_access"
  on public.message_attachments for all
  using (
    exists (
      select 1
      from public.messages
      where public.messages.id = message_attachments.message_id
        and public.messages.organization_id = (select organization_id from public.profiles where id = (select auth.uid()))
    )
  );