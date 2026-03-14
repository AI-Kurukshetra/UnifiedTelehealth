# TASKS.md

ðŸš© Phase 0: Context Initialization
[ ] Create folder and stub all context files (PRD, PROGRESS, etc.)
[ ] Initialize Git repository with Conventional Commit hooks

ðŸ—ï¸ Phase 1: Environment & Infrastructure Setup
[ ] Initialize project structure (/app, /lib, /supabase)
[ ] Configure .codex/config.toml with multi-agent roles
[ ] Set up Supabase project (India region) and .env.local
[ ] Install dependencies: next@15, supabase, tailwind, shadcn/ui, zod, pnpm

ðŸ” Phase 2: Core Database & HIPAA Compliance
[ ] $db-migration: Create 'audit_logs' table for HIPAA compliance
[cite_start][ ] $db-migration: Create 'profiles' (auth), 'patients', and 'providers' tables 
[cite_start][ ] $db-migration: Create 'appointments', 'medical_records', and 'prescriptions' 
[ ] $db-migration: Implement mandatory RLS policies on ALL tables

ðŸŽ¥ Phase 3: Zoom SDK & Video Integration
[ ] $api-endpoint: Implement Server Action for Zoom meeting creation
[ ] $frontend-design: Build HIPAA-compliant HD Video consultation UI
[cite_start][ ] $api-endpoint: Log session metadata to 'audit_logs' on start/end [cite: 13]

ðŸ¥ Phase 4: Patient Portal & EHR Hub
[cite_start][ ] $frontend-design: Build Patient Dashboard (Records, Results, Prescriptions) [cite: 2]
[cite_start][ ] $api-endpoint: Create Interoperability Hub for Epic, Cerner, and Allscripts [cite: 12]
[cite_start][ ] $frontend-design: Build Provider Dashboard with patient queue [cite: 12]

ðŸ“… Phase 5: Scheduling & Messaging
[cite_start][ ] $api-endpoint: Appointment booking logic with automated reminders [cite: 12]
[cite_start][ ] $frontend-design: Secure Messaging interface with file attachments [cite: 12]

ðŸ’³ Phase 6: Billing & Insurance
[cite_start][ ] $api-endpoint: Real-time insurance eligibility checking (Change Healthcare) [cite: 12]
[cite_start][ ] $api-endpoint: Integrate Stripe for copay collection and payment plans [cite: 12]

âœ… Phase 7: Verification & Testing
[ ] $tester: Write Vitest unit tests for Zod schemas and Server Actions
[ ] $agent-browser: Run E2E Playwright tests for patient video journey
[ ] $pr-review: Final security audit for PII/PHI leaks
- [x] 2026-03-14 18:20 Added MCP-driven Playwright coverage for auth, dashboard, scheduling, messaging, payments, and profile modules.
- [x] 2026-03-14 12:21 Recreated doc/ folder and moved context files
- [x] 2026-03-14 12:21 Added Supabase schema migration with core entities
- [x] 2026-03-14 12:21 Implemented magic-link auth flow (login + callback)
- [x] 2026-03-14 12:21 Added API route stubs for core resource groups
# Tasks
- [x] 2026-03-14 12:50 Implemented appointments, messages, and patients APIs with validation
- [x] 2026-03-14 12:50 Added RLS policies for core tables
- [x] 2026-03-14 12:31 Implemented providers API (list/create) with validation
- [x] 2026-03-14 12:34 Added appointment reschedule/cancel endpoint (PATCH)
- [x] 2026-03-14 12:36 Added Patient Portal page shell
- [x] 2026-03-14 12:37 Wired Patient Portal to appointments and messages APIs
- [x] 2026-03-14 12:39 Added secure messaging UI with composer and attachment placeholder
- [x] 2026-03-14 12:41 Added documents upload stub + message attachment support
- [x] 2026-03-14 12:44 Added real file upload endpoint using Supabase Storage
- [x] 2026-03-14 12:44 Added provider queue UI stub and linked in nav
- [x] 2026-03-14 12:46 Added documents signed download endpoint
- [x] 2026-03-14 12:46 Added file size/type validation to document uploads
- [x] 2026-03-14 14:12 Applied landing/dashboard styling across auth and dashboard screens
- [x] 2026-03-14 14:15 Moved dashboard routes to /dashboard segment and restored README
- [x] 2026-03-14 14:24 Added icons, shadows, and subtle animations across UI
- [x] 2026-03-14 14:30 Added HD video session stub and appointment reminder scheduling
- [x] 2026-03-14 14:36 Integrated Twilio Video session creation and tokens
- [x] 2026-03-14 14:40 Added Twilio Video client UI for joining rooms
- [x] 2026-03-14 14:43 Switched video calling from Twilio to Zoom stub
- [x] 2026-03-14 14:45 Added Zoom meeting details UI block
- [x] 2026-03-14 14:47 Added meeting time, participants list, and copy-link button
- [x] 2026-03-14 14:52 Added patient portal data APIs and UI sections
- [x] 2026-03-14 14:56 Added provider availability, time off, and calendar events with scheduling UI
- [x] 2026-03-14 14:58 Added provider availability management UI
- [x] 2026-03-14 15:01 Added time-off management UI for providers
- [x] 2026-03-14 15:12 Added payment processing (Stripe PaymentIntents) and insurance verification stub
- [x] 2026-03-14 15:15 Added Stripe client checkout UI and payments page
- [x] 2026-03-14 15:16 Added insurance verification form UI
- [x] 2026-03-14 15:17 Auto-filled insurance verification patient ID from /api/patients/me
- [x] 2026-03-14 15:24 Added clinical documentation feature (templates + notes)




- [x] 2026-03-14 15:47 Fixed register flow to send magic link signup
- [x] 2026-03-14 17:05 Updated seed script admin lookup and seeded remote Supabase demo data
- [x] 2026-03-14 17:10 Seeded all empty tables with at least 5 rows each
- [x] 2026-03-14 17:18 Reset all Supabase auth user passwords to Test@123
- [x] 2026-03-14 17:22 Fixed Patient Portal server fetch to forward auth cookies
- [x] 2026-03-14 17:28 Doctor portal now falls back to the first patient record for providers
- [x] 2026-03-14 17:36 Reworked Messages module into a two-column conversation + chat layout
- [x] 2026-03-14 17:47 Made Appointment status buttons interactive with unique data per tab and colorful states
- [x] 2026-03-14 17:50 Message list now resolves real profile names instead of generic "Patient" labels
- [x] 2026-03-14 17:53 Added stable UTC-based timestamp formatting to Messages list to prevent hydration drift
- [x] 2026-03-14 18:02 Messages page now renders profile names/roles per thread instead of the static “Patient” title
- [x] 2026-03-14 18:08 Messages list now uses profile name/role metadata only (patient metadata fetch removed)
- [x] 2026-03-14 18:15 Message composer now auto-targets the selected thread, no longer exposes recipient ID field
- [x] 2026-03-14 18:25 Added header video/call icons and replaced composer send button with icon-only action
