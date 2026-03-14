# Decisions
- 2026-03-14 11:29 Added a minimal `Read.md` to document setup and scripts for quick onboarding.
- 2026-03-14 11:30 Standardized documentation filename to `README.md`.- 2026-03-14 12:21 Selected magic-link auth via Supabase OTP.
- 2026-03-14 12:21 Defaulted video_sessions vendor to 'daily' for easy WebRTC integration.
- 2026-03-14 12:21 Adopted multi-tenant organizations with profiles/providers/patients mapping.
- 2026-03-14 12:50 Enforced org-scoped access patterns in API handlers.
- 2026-03-14 12:50 Added minimal RLS policies for core tables to unblock API usage.
- 2026-03-14 12:31 Providers API aligns with org-scoped access model.
- 2026-03-14 12:34 Appointment updates use PATCH with org-scoped access.
- 2026-03-14 12:36 Patient Portal route added under dashboard.
- 2026-03-14 12:37 Patient Portal uses API fetches for live data.
- 2026-03-14 12:39 Messaging UI built with list + composer placeholder.
- 2026-03-14 12:41 Attachment support uses document metadata + message_attachments.
- 2026-03-14 12:44 Document uploads now go to Supabase Storage bucket documents.
- 2026-03-14 12:44 Added patient queue route to provider dashboard navigation.
- 2026-03-14 12:46 Document access now supports signed URL downloads.
- 2026-03-14 12:46 Document uploads restricted by size and MIME type.
- 2026-03-14 14:12 Standardized UI styling across core screens.
- 2026-03-14 14:15 Converted dashboard route group to a real route segment.
- 2026-03-14 14:24 Introduced simple UI iconography and motion for polish.
- 2026-03-14 14:30 Video sessions default to vendor 'daily' with stubbed join URL.
- 2026-03-14 14:30 Appointment reminders stored per appointment and channel.
- 2026-03-14 14:36 Video calls use Twilio Video with room + token creation.
- 2026-03-14 14:40 Video join UI is now available in appointments.
- 2026-03-14 14:43 Video calling now uses Zoom meeting URL stub.
- 2026-03-14 14:45 Meeting details show host and meeting id in UI.
- 2026-03-14 14:47 Meeting details now include time and copy-link action.
- 2026-03-14 14:52 Patient portal driven by API data for clinical records.
- 2026-03-14 14:56 Appointment scheduling now considers provider availability and calendar blocks.
- 2026-03-14 14:58 Availability management UI now available in appointments.
- 2026-03-14 15:01 Provider time-off can be viewed and managed in UI.
- 2026-03-14 15:12 Payment processing uses Stripe PaymentIntents; insurance verification stored in DB.
- 2026-03-14 15:15 Payments page now renders Stripe checkout when configured.
- 2026-03-14 15:16 Payment page includes insurance verification form.
- 2026-03-14 15:17 Insurance verification uses logged-in patient context when available.
- 2026-03-14 15:24 Clinical documentation now supported via clinical_notes.




- 2026-03-14 15:47 Register flow aligned with magic link auth.


[2026-03-14 16:05] Added password auth alongside magic links to avoid email rate limits in dev.


[2026-03-14 16:18] Added static doctor overview + feedback form on landing page; placeholder SVG stored in public/images/doctors.


[2026-03-14 17:02] Added a Node seed script to insert demo data via Supabase service role key.
[2026-03-14 17:05] Seed script now uses admin listUsers pagination instead of getUserByEmail for auth lookups.
[2026-03-14 17:10] Seed script now fills every empty table with a minimum of five rows.
[2026-03-14 17:28] Providers landing on Patient Portal see the first patient record for the org so that vitals/records/prescriptions render even though they lack a patient profile.
[2026-03-14 17:36] Messaging layout now splits into a conversation list + chat timeline so providers can see users on the left and the thread with composer on the right.
[2026-03-14 17:47] Appointment status buttons now load dataset-specific cards and use color gradients so each filter feels distinct.
[2026-03-14 17:50] Messaging conversation list now constructs display names from profile first/last or email instead of falling back to "patient".
[2026-03-14 17:53] Messages timestamps now use deterministic UTC formatting to keep SSR and hydration outputs aligned.
[2026-03-14 18:02] Messaging conversation list now maps profile names and roles from the server so providers see the correct participant instead of “Patient”.
[2026-03-14 18:08] Messaging now uses profile metadata only, so the thread cards display the actual participant name/role without extra patient details.
[2026-03-14 18:15] Composer now targets the active thread and hides the recipient ID input so doctors simply reply to the open conversation.
[2026-03-14 18:25] Chat header exposes quick-access video/call icons, and the composer uses an icon-only send action for a tighter footer layout.
[2026-03-14 17:22] Patient Portal keeps API-driven data but forwards auth cookies from server components to avoid anonymous fetches.
- 2026-03-14 18:40 Locked in Playwright + MCP manifest for regression coverage; UI tests intercept mutating API calls so shared Supabase data stays pristine while validation/error paths are still exercised.
