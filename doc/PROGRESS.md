[2026-03-14 11:29] codex â€” Created Read.md
[2026-03-14 11:30] codex â€” Renamed Read.md to README.md[2026-03-14 11:34] codex â€” Connected origin and attempted pull; remote has no branches/commits.
[2026-03-14 12:21] codex â€” Recreated doc/ folder and moved context files. Added magic-link auth, API stubs, and initial Supabase schema migration.
[2026-03-14 12:50] codex â€” Added core API handlers for appointments, messages, and patients; added RLS policies migration; created tenant helper.
[2026-03-14 12:31] codex â€” Added providers API route with org scoping and Zod validation.
[2026-03-14 12:34] codex â€” Added appointment PATCH endpoint for reschedule/cancel.
[2026-03-14 12:36] codex â€” Added Patient Portal UI shell under dashboard.
[2026-03-14 12:37] codex â€” Wired Patient Portal page to appointments/messages API data.
[2026-03-14 12:39] codex â€” Added secure messaging UI shell with message list and composer.
[2026-03-14 12:41] codex â€” Added documents API + message attachment hook; updated messaging UI to send attachments.
[2026-03-14 12:44] codex â€” Added documents upload endpoint (Supabase Storage) and provider patient queue UI.
[2026-03-14 12:46] codex â€” Added signed URL download endpoint for documents.
[2026-03-14 12:46] codex â€” Added file size/type validation to document uploads.
[2026-03-14 13:53] codex - Added dev-with-browser script so pnpm dev auto-opens Chrome.
[2026-03-14 14:12] codex â€” Updated auth and dashboard pages to match new visual style.
[2026-03-14 14:15] codex â€” Moved dashboard route group to real /dashboard segment and restored README content.
[2026-03-14 14:24] codex â€” Added icons, shadows, and subtle animations across UI.
[2026-03-14 14:30] codex â€” Added video session creation, appointment reminder APIs, and UI actions in appointments page.
[2026-03-14 14:36] codex â€” Integrated Twilio Video session creation and updated env/docs.
[2026-03-14 14:40] codex â€” Added Twilio Video client UI and appointment join flow.
[2026-03-14 14:43] codex â€” Removed Twilio integration and replaced with Zoom stub.
[2026-03-14 14:45] codex â€” Enhanced Zoom meeting UI with details card.
[2026-03-14 14:47] codex â€” Enhanced Zoom meeting card with time, participants, and copy link.
[2026-03-14 14:52] codex â€” Added patient portal full data endpoints and updated UI.
[2026-03-14 14:56] codex â€” Added scheduling availability API, provider availability/time off/calendar events, and UI scheduler.
[2026-03-14 14:58] codex â€” Added provider availability management UI.
[2026-03-14 15:01] codex â€” Added provider time-off management UI and API listing.
[2026-03-14 15:12] codex â€” Added Stripe payment intent API + webhook and insurance verification stub.
[2026-03-14 15:15] codex â€” Added Stripe PaymentElement UI and payments dashboard page.
[2026-03-14 15:16] codex â€” Added insurance verification form UI on payments page.
[2026-03-14 15:17] codex â€” Auto-filled insurance verification form with logged-in patient ID.
[2026-03-14 15:24] codex â€” Added clinical documentation schema, API, and UI.




[2026-03-14 15:47] codex — Wired register form to magic link signup action.
[2026-03-14 16:05] codex — Added password-based signup/login alongside magic links to bypass email rate limits.

[2026-03-14 16:18] codex — Added doctor overview and feedback section on landing page with new image placeholder.
[2026-03-14 16:27] codex — Swapped landing doctor image to 1.jpg from doctors folder.
[2026-03-14 16:35] codex — Added 10 doctor profile cards on landing page using images 1-10.jpg.
[2026-03-14 16:43] codex — Added doctors grid to dashboard overview page using 10 profile images.
[2026-03-14 16:50] codex — Adjusted dashboard doctor grid to 2 columns and added specialty descriptions.
[2026-03-14 16:54] codex — Updated landing page doctors grid to 2 columns and added specialty descriptions.
[2026-03-14 17:02] codex — Added seed script to create demo patients, appointments, messages, video sessions, and clinical notes.
[2026-03-14 17:05] codex — Updated seed script admin lookup to use listUsers pagination and seeded remote Supabase data.
[2026-03-14 17:10] codex — Seeded all empty tables with at least five rows via updated seed script.
[2026-03-14 17:18] codex — Reset all Supabase auth user passwords to Test@123.
[2026-03-14 17:20] codex — Added dashboard profile page for updating details, password reset, and logout; added nav link.
[2026-03-14 17:22] codex — Fixed Patient Portal server fetch to forward auth cookies.
[2026-03-14 17:28] codex — Patient Portal now falls back to the first patient record when a provider is logged in.
[2026-03-14 17:36] codex — Rebuilt Messages page into a conversation list + chat layout with composer.
[2026-03-14 17:47] codex — Appointment page now has interactive status buttons with dedicated data and color coding.
[2026-03-14 17:50] codex — Messages panel now looks up profile names so the conversation list shows actual users instead of generic titles.
[2026-03-14 17:53] codex — Messages timestamps now use UTC formatting so server/client markup can't diverge.
[2026-03-14 18:02] codex — Messages left column now pulls profile names + roles from the server so each thread shows the correct participant.
[2026-03-14 18:08] codex — Messages now rely solely on profile names/roles so each chat entry shows the correct participant.
[2026-03-14 18:15] codex — Composer now targets the active thread automatically; recipient input removed.
[2026-03-14 18:25] codex — Added video/call icons to the chat header and swapped the composer button for a send-only icon.
[2026-03-14 18:40] codex — Authored MCP-aligned Playwright E2E suite plus test-plan manifest, covering marketing, auth, dashboard, appointments, messaging, patient portal, payments, queue, clinical notes, and profile; recorded `pnpm test:e2e --list`.
