# Project Overview

This platform is a secure, HIPAA-compliant digital healthcare ecosystem designed to enable virtual consultations, clinical workflow automation, and patient engagement. It targets provider-to-patient engagement to improve healthcare delivery efficiency.

## Technical Stack (Canonical)
- Frontend Framework: Next.js 15 (App Router) using TypeScript 5 (Strict Mode)
- Database & Auth: Supabase (PostgreSQL) with mandatory Row Level Security (RLS)
- Styling & UI: Tailwind CSS v3 with shadcn/ui and Radix UI primitives
- Infrastructure: India region hosting for low-latency clinical operations
- Backend Logic: Node.js for API routes and Server Actions

## Core Functional Requirements (MVP)
- HD Video Consultations: HIPAA-compliant calls using Zoom SDK, supporting screen sharing and session recording
- Patient Portal: Secure access for patients to view medical records, lab results, prescriptions, and appointment history
- Electronic Health Records (EHR) Sync: Integration with Epic, Cerner, Allscripts via FHIR standards for real-time data synchronization
- Provider Dashboard: Clinician interface featuring patient queues, clinical note-taking with templates, and workflow management
- Secure Messaging: End-to-end encrypted messaging between patients and providers with support for file attachments
- Appointment Scheduling: Calendar system with automated SMS/Email reminders and provider availability management
- Billing & Payment Processing: Integrated insurance verification, copay collection, and payment plan management

## Data Model & Security
- Key Entities: Users, Patients, Providers, Appointments, Medical Records, Prescriptions, Lab Results, Payments
- Audit Logging: Mandatory Audit_Logs table tracking access or modification to sensitive data
- Row Level Security (RLS): Enforce patient access to own data and providers to assigned patients
- Data Validation: Validate all inputs with Zod schemas before processing or storage

## Non-Functional Requirements
- HIPAA Compliance: Encrypt data at rest and in transit
- Performance: Default to React Server Components (RSC)
- Mobile Responsiveness: Seamless experience across web, iOS, and Android devices
- Interoperability: Universal API gateway (Interoperability Hub) for external healthcare devices/systems

## Development & Deployment
- Package Manager: pnpm exclusively
- Version Control: Conventional Commits (e.g., feat(ui):, fix(db):)
- Documentation: Real-time updates to TASKS.md, SCHEMA.md, PROGRESS.md throughout lifecycle




