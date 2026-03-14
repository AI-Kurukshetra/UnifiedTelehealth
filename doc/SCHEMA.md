# Schema Overview

Primary entities and relationships (initial):
- organizations: multi-tenant container for clinics or practices
- profiles: user profile linked to auth.users with role and org membership
- providers: provider profile linked to profiles
- patients: patient profile linked to profiles
- appointments: scheduled visits between patients and providers
- appointment_reminders: scheduled reminders by channel for appointments
- appointment_participants: additional attendees per appointment
- video_sessions: video call metadata per appointment
- medical_records: summarized clinical records
- prescriptions: medication orders and status
- lab_results: lab summaries per patient
- vital_signs: captured vitals over time
- insurance_plans: payer info for patients
- payments: billing records for appointments
- insurance_verifications: eligibility checks per patient
- messages: secure messaging between profiles
- documents: uploaded files and metadata
- message_attachments: files attached to messages
- health_assessments: questionnaire definitions
- assessment_responses: patient responses and scoring
- care_plans: patient care plans
- care_teams / care_team_members: collaboration groups
- clinical_notes: structured clinical documentation per patient
- provider_availability: weekly availability blocks per provider
- provider_time_off: time off blocks per provider
- calendar_events: external or manual calendar busy blocks
- notifications: reminders and alerts
- consents: patient consent tracking
- emergency_contacts: crisis and escalation contacts
- lab_results: lab summaries
- vital_signs: vitals capture
- medications, diagnoses, procedures: reference data
- specialties, provider_specialties: provider taxonomy
- audit_logs: compliance and access logging

All tables have RLS enabled in the initial migration.




