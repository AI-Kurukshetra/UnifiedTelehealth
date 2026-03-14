# TASKS.md

🚩 Phase 0: Context Initialization
[ ] Create folder and stub all context files (PRD, PROGRESS, etc.)
[ ] Initialize Git repository with Conventional Commit hooks

🏗️ Phase 1: Environment & Infrastructure Setup
[ ] Initialize project structure (/app, /lib, /supabase)
[ ] Configure .codex/config.toml with multi-agent roles
[ ] Set up Supabase project (India region) and .env.local
[ ] Install dependencies: next@15, supabase, tailwind, shadcn/ui, zod, pnpm

🔐 Phase 2: Core Database & HIPAA Compliance
[ ] $db-migration: Create 'audit_logs' table for HIPAA compliance
[cite_start][ ] $db-migration: Create 'profiles' (auth), 'patients', and 'providers' tables 
[cite_start][ ] $db-migration: Create 'appointments', 'medical_records', and 'prescriptions' 
[ ] $db-migration: Implement mandatory RLS policies on ALL tables

🎥 Phase 3: Zoom SDK & Video Integration
[ ] $api-endpoint: Implement Server Action for Zoom meeting creation
[ ] $frontend-design: Build HIPAA-compliant HD Video consultation UI
[cite_start][ ] $api-endpoint: Log session metadata to 'audit_logs' on start/end [cite: 13]

🏥 Phase 4: Patient Portal & EHR Hub
[cite_start][ ] $frontend-design: Build Patient Dashboard (Records, Results, Prescriptions) [cite: 2]
[cite_start][ ] $api-endpoint: Create Interoperability Hub for Epic, Cerner, and Allscripts [cite: 12]
[cite_start][ ] $frontend-design: Build Provider Dashboard with patient queue [cite: 12]

📅 Phase 5: Scheduling & Messaging
[cite_start][ ] $api-endpoint: Appointment booking logic with automated reminders [cite: 12]
[cite_start][ ] $frontend-design: Secure Messaging interface with file attachments [cite: 12]

💳 Phase 6: Billing & Insurance
[cite_start][ ] $api-endpoint: Real-time insurance eligibility checking (Change Healthcare) [cite: 12]
[cite_start][ ] $api-endpoint: Integrate Stripe for copay collection and payment plans [cite: 12]

✅ Phase 7: Verification & Testing
[ ] $tester: Write Vitest unit tests for Zod schemas and Server Actions
[ ] $agent-browser: Run E2E Playwright tests for patient video journey
[ ] $pr-review: Final security audit for PII/PHI leaks