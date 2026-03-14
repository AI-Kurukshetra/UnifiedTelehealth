# Unified Telehealth & Patient Engagement Platform

Unified Telehealth & Patient Engagement Platform built with Next.js and Supabase. It includes authentication scaffolding, a provider dashboard shell, and baseline API/middleware wiring.

## Install
1. Install dependencies: `pnpm install`
2. Create `.env.local` from `.env.example`
3. Run the dev server: `pnpm dev`

## Scripts
- `pnpm dev` � start development server
- `pnpm build` � production build
- `pnpm start` � start production server
- `pnpm lint` � lint
- `pnpm typecheck` � typecheck
- `pnpm test` � unit tests (Vitest)
- `pnpm test:e2e` � e2e tests (Playwright)

## Environment
Required in `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `TWILIO_ACCOUNT_SID`
- `TWILIO_API_KEY`
- `TWILIO_API_SECRET`

## Tech Stack
- Frontend: React.js (via Next.js)
- Backend: Next.js (App Router)
- UI: Tailwind CSS v3
- DB/Auth: Supabase (Postgres, Auth, RLS)
- TypeScript 5 (strict)
- shadcn/ui
- TanStack Query v5

## Project Structure
```
/
+-- src/
�   +-- app/
�   �   +-- (auth)/                # login/register/reset routes
�   �   +-- dashboard/             # protected dashboard routes
�   �   +-- api/                   # API routes
�   �   +-- layout.tsx             # root layout
�   +-- components/                # shared UI components
�   +-- hooks/                     # client hooks
�   +-- lib/
�   �   +-- supabase/              # Supabase client/server helpers
�   �   +-- validations/           # Zod schemas
�   �   +-- utils.ts               # cn() utility
�   +-- types/                     # TS env declarations
+-- middleware.ts                  # Supabase session refresh
+-- public/
+-- tests/
�   +-- e2e/                        # Playwright specs
�   +-- fixtures/                   # Test fixtures
�   +-- mcp/                        # MCP-driven QA helpers
�   +-- utils/                      # Shared test utilities
+-- .env.example
+-- package.json
```

## Supabase Storage Setup (manual)
Create a storage bucket named `documents` in Supabase.
Recommended settings:
- Public: disabled (private)
- Max file size: 5 MB
- Allowed MIME types: pdf, png, jpg, docx, txt

Access is controlled via RLS on `documents` table and signed URLs when needed.

## Notes
- See `doc/PRD.md` for requirements.
- See `doc/TASKS.md` for task status.



# Payments & Insurance (Stripe)

Payment flow uses Stripe PaymentIntents created server-side.
Required env vars:
- STRIPE_SECRET_KEY
- STRIPE_WEBHOOK_SECRET
- NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY

Insurance verification is a stub and records requests in `insurance_verifications`.
