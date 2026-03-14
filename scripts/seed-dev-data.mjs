import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { createClient } from "@supabase/supabase-js";

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return;
  }
  const raw = fs.readFileSync(filePath, "utf8");
  raw.split(/\r?\n/).forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      return;
    }
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) {
      return;
    }
    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();
    if (
      (value.startsWith("\"") && value.endsWith("\"")) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = value;
    }
  });
}

const rootDir = process.cwd();
loadEnvFile(path.join(rootDir, ".env.local"));

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false },
});

const doctor = {
  email: "doctor1@yopmail.com",
  first_name: "Maya",
  last_name: "Patel",
  title: "Consultant",
};

const patients = [
  {
    email: "patient1@yopmail.com",
    first_name: "Ava",
    last_name: "Stone",
    date_of_birth: "1992-04-12",
    gender: "female",
  },
  {
    email: "patient2@yopmail.com",
    first_name: "Liam",
    last_name: "Carter",
    date_of_birth: "1988-09-21",
    gender: "male",
  },
  {
    email: "patient3@yopmail.com",
    first_name: "Noah",
    last_name: "Nguyen",
    date_of_birth: "1995-02-05",
    gender: "male",
  },
  {
    email: "patient4@yopmail.com",
    first_name: "Mia",
    last_name: "Patel",
    date_of_birth: "1990-07-18",
    gender: "female",
  },
  {
    email: "patient5@yopmail.com",
    first_name: "Zoe",
    last_name: "Reed",
    date_of_birth: "1998-11-02",
    gender: "female",
  },
];

async function findUserByEmail(email) {
  let page = 1;
  const perPage = 200;

  while (true) {
    const { data, error } = await supabase.auth.admin.listUsers({
      page,
      perPage,
    });

    if (error) {
      throw error;
    }

    const match = data?.users?.find((user) => user.email === email);
    if (match) {
      return match;
    }

    if (!data?.nextPage) {
      return null;
    }

    page = data.nextPage;
  }
}

async function ensureUser(email, userMetadata) {
  const existing = await findUserByEmail(email);
  if (existing) {
    return existing;
  }

  const { data, error } = await supabase.auth.admin.createUser({
    email,
    email_confirm: true,
    password: "Welcome@123",
    user_metadata: userMetadata,
  });

  if (error) {
    throw error;
  }
  return data.user;
}

async function main() {
  const orgName = "Telehealth Demo Clinic";

  const { data: orgs, error: orgError } = await supabase
    .from("organizations")
    .select("id")
    .eq("name", orgName)
    .limit(1);

  if (orgError) {
    throw orgError;
  }

  let organizationId = orgs?.[0]?.id;
  if (!organizationId) {
    const { data: orgInsert, error: orgInsertError } = await supabase
      .from("organizations")
      .insert({ name: orgName, type: "clinic" })
      .select("id")
      .single();

    if (orgInsertError) {
      throw orgInsertError;
    }
    organizationId = orgInsert.id;
  }

  const doctorUser = await ensureUser(doctor.email, {
    full_name: `${doctor.first_name} ${doctor.last_name}`,
  });

  const { error: doctorProfileError } = await supabase.from("profiles").upsert(
    {
      id: doctorUser.id,
      organization_id: organizationId,
      role: "provider",
      first_name: doctor.first_name,
      last_name: doctor.last_name,
      email: doctor.email,
    },
    { onConflict: "id" }
  );

  if (doctorProfileError) {
    throw doctorProfileError;
  }

  let providerId;
  const { data: providerExisting, error: providerFetchError } = await supabase
    .from("providers")
    .select("id")
    .eq("profile_id", doctorUser.id)
    .limit(1);

  if (providerFetchError) {
    throw providerFetchError;
  }

  if (providerExisting?.[0]?.id) {
    providerId = providerExisting[0].id;
  } else {
    const { data: providerInsert, error: providerInsertError } = await supabase
      .from("providers")
      .insert({
        profile_id: doctorUser.id,
        organization_id: organizationId,
        npi: "1234567890",
        title: doctor.title,
      })
      .select("id")
      .single();

    if (providerInsertError) {
      throw providerInsertError;
    }
    providerId = providerInsert.id;
  }

  const patientProfileIds = [];
  const patientIds = [];
  const appointmentIds = [];

  for (const patient of patients) {
    const patientUser = await ensureUser(patient.email, {
      full_name: `${patient.first_name} ${patient.last_name}`,
    });

    const { error: patientProfileError } = await supabase
      .from("profiles")
      .upsert(
        {
          id: patientUser.id,
          organization_id: organizationId,
          role: "patient",
          first_name: patient.first_name,
          last_name: patient.last_name,
          email: patient.email,
        },
        { onConflict: "id" }
      );

    if (patientProfileError) {
      throw patientProfileError;
    }

    const { data: patientExisting, error: patientFetchError } = await supabase
      .from("patients")
      .select("id")
      .eq("profile_id", patientUser.id)
      .limit(1);

    if (patientFetchError) {
      throw patientFetchError;
    }

    let patientId;
    if (patientExisting?.[0]?.id) {
      patientId = patientExisting[0].id;
    } else {
      const { data: patientInsert, error: patientInsertError } = await supabase
        .from("patients")
        .insert({
          profile_id: patientUser.id,
          organization_id: organizationId,
          date_of_birth: patient.date_of_birth,
          gender: patient.gender,
        })
        .select("id")
        .single();

      if (patientInsertError) {
        throw patientInsertError;
      }
      patientId = patientInsert.id;
    }

    patientProfileIds.push(patientUser.id);
    patientIds.push(patientId);
  }

  for (let i = 0; i < patientIds.length; i += 1) {
    const patientId = patientIds[i];
    const patientProfileId = patientProfileIds[i];
    const scheduledAt = new Date(Date.now() + (i + 1) * 24 * 60 * 60 * 1000)
      .toISOString();

    const { data: existingAppointments, error: appointmentFetchError } =
      await supabase
        .from("appointments")
        .select("id")
        .eq("patient_id", patientId)
        .eq("provider_id", providerId)
        .eq("scheduled_at", scheduledAt)
        .limit(1);

    if (appointmentFetchError) {
      throw appointmentFetchError;
    }

    let appointmentId = existingAppointments?.[0]?.id;

    if (!appointmentId) {
      const { data: appointmentInsert, error: appointmentInsertError } =
        await supabase
          .from("appointments")
          .insert({
            organization_id: organizationId,
            patient_id: patientId,
            provider_id: providerId,
            scheduled_at: scheduledAt,
            duration_minutes: 30,
            location: "Virtual",
          })
          .select("id")
          .single();

      if (appointmentInsertError) {
        throw appointmentInsertError;
      }
      appointmentId = appointmentInsert.id;
    }
    appointmentIds.push(appointmentId);

    const { data: existingMessages, error: messagesError } = await supabase
      .from("messages")
      .select("id")
      .or(
        `and(sender_id.eq.${doctorUser.id},recipient_id.eq.${patientProfileId}),and(sender_id.eq.${patientProfileId},recipient_id.eq.${doctorUser.id})`
      )
      .limit(1);

    if (messagesError) {
      throw messagesError;
    }

    if (!existingMessages?.length) {
      await supabase.from("messages").insert([
        {
          organization_id: organizationId,
          sender_id: doctorUser.id,
          recipient_id: patientProfileId,
          body: "Hello, your appointment is confirmed. Please complete the intake form.",
        },
        {
          organization_id: organizationId,
          sender_id: patientProfileId,
          recipient_id: doctorUser.id,
          body: "Thanks, doctor. Intake form completed and ready for review.",
        },
      ]);
    }

    const { data: existingVideo, error: videoError } = await supabase
      .from("video_sessions")
      .select("id")
      .eq("appointment_id", appointmentId)
      .limit(1);

    if (videoError) {
      throw videoError;
    }

    if (!existingVideo?.length) {
      await supabase.from("video_sessions").insert({
        appointment_id: appointmentId,
        provider_id: providerId,
        patient_id: patientId,
        vendor: "zoom",
        room_id: `zoom-demo-${i + 1}`,
        started_at: scheduledAt,
        ended_at: new Date(Date.parse(scheduledAt) + 25 * 60 * 1000).toISOString(),
      });
    }

    const { data: existingNotes, error: notesError } = await supabase
      .from("clinical_notes")
      .select("id")
      .eq("appointment_id", appointmentId)
      .limit(1);

    if (notesError) {
      throw notesError;
    }

    if (!existingNotes?.length) {
      await supabase.from("clinical_notes").insert({
        organization_id: organizationId,
        appointment_id: appointmentId,
        patient_id: patientId,
        provider_id: providerId,
        template_name: "SOAP Note",
        content:
          "Subjective: Patient reports mild symptoms. Objective: Vitals stable. Assessment: Stable condition. Plan: Follow up in 2 weeks.",
        coding_suggestions: { codes: ["Z00.00", "R53.83"] },
      });
    }
  }

  const countTable = async (table) => {
    const { count, error } = await supabase
      .from(table)
      .select("*", { count: "exact", head: true });
    if (error) {
      throw error;
    }
    return count ?? 0;
  };

  const insertIfEmpty = async (table, rows) => {
    const count = await countTable(table);
    if (count > 0) {
      return;
    }
    if (!rows || rows.length === 0) {
      return;
    }
    const { error } = await supabase.from(table).insert(rows);
    if (error) {
      throw error;
    }
  };

  const now = new Date();
  const upcoming = (offsetDays) =>
    new Date(now.getTime() + offsetDays * 24 * 60 * 60 * 1000).toISOString();

  const providerProfileId = doctorUser.id;
  const sampleProfileIds = [providerProfileId, ...patientProfileIds].slice(0, 5);

  await insertIfEmpty(
    "appointment_participants",
    appointmentIds.slice(0, 5).map((appointmentId, index) => ({
      appointment_id: appointmentId,
      profile_id: sampleProfileIds[index % sampleProfileIds.length],
      role: index === 0 ? "host" : "attendee",
    }))
  );

  await insertIfEmpty(
    "appointment_reminders",
    appointmentIds.slice(0, 5).map((appointmentId, index) => ({
      appointment_id: appointmentId,
      organization_id: organizationId,
      channel: index % 2 === 0 ? "email" : "sms",
      scheduled_at: upcoming(index + 1),
      message: "Reminder: upcoming appointment.",
      status: "scheduled",
    }))
  );

  await insertIfEmpty(
    "provider_availability",
    Array.from({ length: 5 }, (_, index) => ({
      provider_id: providerId,
      organization_id: organizationId,
      day_of_week: index,
      start_time: "09:00",
      end_time: "17:00",
      timezone: "UTC",
    }))
  );

  await insertIfEmpty(
    "provider_time_off",
    Array.from({ length: 5 }, (_, index) => ({
      provider_id: providerId,
      organization_id: organizationId,
      start_at: upcoming(index + 7),
      end_at: new Date(Date.parse(upcoming(index + 7)) + 8 * 60 * 60 * 1000).toISOString(),
      reason: "Personal",
    }))
  );

  await insertIfEmpty(
    "calendar_events",
    Array.from({ length: 5 }, (_, index) => ({
      provider_id: providerId,
      organization_id: organizationId,
      source: "manual",
      title: `Blocked slot ${index + 1}`,
      start_at: upcoming(index + 10),
      end_at: new Date(Date.parse(upcoming(index + 10)) + 60 * 60 * 1000).toISOString(),
    }))
  );

  await insertIfEmpty(
    "medical_records",
    patientIds.slice(0, 5).map((patientId) => ({
      patient_id: patientId,
      provider_id: providerId,
      record_type: "summary",
      summary: "Routine follow-up summary.",
    }))
  );

  await insertIfEmpty(
    "prescriptions",
    patientIds.slice(0, 5).map((patientId, index) => ({
      patient_id: patientId,
      provider_id: providerId,
      medication_name: `Medication ${index + 1}`,
      dosage: "10mg",
      instructions: "Take once daily",
      status: "active",
    }))
  );

  await insertIfEmpty(
    "lab_results",
    patientIds.slice(0, 5).map((patientId, index) => ({
      patient_id: patientId,
      record_date: upcoming(index - 1),
      summary: "Lab panel within normal range.",
    }))
  );

  await insertIfEmpty(
    "vital_signs",
    patientIds.slice(0, 5).map((patientId, index) => ({
      patient_id: patientId,
      measured_at: upcoming(index - 2),
      heart_rate: 70 + index,
      blood_pressure: "120/80",
      temperature: 36.6 + index * 0.1,
    }))
  );

  await insertIfEmpty(
    "insurance_plans",
    patientIds.slice(0, 5).map((patientId, index) => ({
      patient_id: patientId,
      payer_name: "HealthShield",
      member_id: `MEM-${index + 1001}`,
      group_number: `GRP-${index + 200}`,
      status: "active",
    }))
  );

  const { data: insurancePlans } = await supabase
    .from("insurance_plans")
    .select("id, patient_id");

  await insertIfEmpty(
    "insurance_verifications",
    (insurancePlans ?? []).slice(0, 5).map((plan, index) => ({
      organization_id: organizationId,
      patient_id: plan.patient_id,
      insurance_plan_id: plan.id,
      status: "verified",
      payload: { reference: `VER-${index + 1}` },
      checked_at: upcoming(index - 1),
    }))
  );

  await insertIfEmpty(
    "payments",
    appointmentIds.slice(0, 5).map((appointmentId, index) => ({
      appointment_id: appointmentId,
      patient_id: patientIds[index % patientIds.length],
      organization_id: organizationId,
      amount_cents: 15000 + index * 1000,
      currency: "usd",
      status: "paid",
      processor: "stripe",
      processor_payment_id: `pi_demo_${index + 1}`,
    }))
  );

  await insertIfEmpty(
    "documents",
    sampleProfileIds.map((profileId, index) => ({
      organization_id: organizationId,
      uploaded_by: profileId,
      file_name: `document_${index + 1}.pdf`,
      file_path: `documents/demo/document_${index + 1}.pdf`,
      mime_type: "application/pdf",
      version: 1,
    }))
  );

  const { data: messageRows } = await supabase
    .from("messages")
    .select("id")
    .limit(5);
  const { data: documentRows } = await supabase
    .from("documents")
    .select("id")
    .limit(5);

  await insertIfEmpty(
    "message_attachments",
    (messageRows ?? []).slice(0, 5).map((message, index) => ({
      message_id: message.id,
      document_id: documentRows?.[index % (documentRows?.length || 1)]?.id ?? null,
    }))
  );

  await insertIfEmpty(
    "health_assessments",
    Array.from({ length: 5 }, (_, index) => ({
      organization_id: organizationId,
      name: `Assessment ${index + 1}`,
      description: "Routine intake questionnaire.",
    }))
  );

  const { data: assessments } = await supabase
    .from("health_assessments")
    .select("id")
    .limit(5);

  await insertIfEmpty(
    "assessment_responses",
    (assessments ?? []).slice(0, 5).map((assessment, index) => ({
      assessment_id: assessment.id,
      patient_id: patientIds[index % patientIds.length],
      score: 80 + index,
      responses: { q1: "Yes", q2: "No" },
    }))
  );

  await insertIfEmpty(
    "care_plans",
    patientIds.slice(0, 5).map((patientId, index) => ({
      patient_id: patientId,
      provider_id: providerId,
      title: `Care Plan ${index + 1}`,
      status: "active",
    }))
  );

  await insertIfEmpty(
    "care_teams",
    Array.from({ length: 5 }, (_, index) => ({
      organization_id: organizationId,
      name: `Care Team ${index + 1}`,
    }))
  );

  const { data: careTeams } = await supabase
    .from("care_teams")
    .select("id")
    .limit(5);

  await insertIfEmpty(
    "care_team_members",
    (careTeams ?? []).slice(0, 5).map((team, index) => ({
      care_team_id: team.id,
      profile_id: sampleProfileIds[index % sampleProfileIds.length],
      role: index === 0 ? "lead" : "member",
    }))
  );

  await insertIfEmpty(
    "notifications",
    sampleProfileIds.map((profileId, index) => ({
      recipient_id: profileId,
      title: `Notification ${index + 1}`,
      body: "You have a new update in your care plan.",
      channel: "in_app",
      status: "unread",
    }))
  );

  await insertIfEmpty(
    "consents",
    patientIds.slice(0, 5).map((patientId, index) => ({
      patient_id: patientId,
      version: `v${index + 1}`,
      signed_at: upcoming(-index),
      status: "signed",
    }))
  );

  await insertIfEmpty(
    "emergency_contacts",
    patientIds.slice(0, 5).map((patientId, index) => ({
      patient_id: patientId,
      name: `Contact ${index + 1}`,
      relationship: "Parent",
      phone: `+1555000${index + 1}`,
    }))
  );

  await insertIfEmpty(
    "medications",
    Array.from({ length: 5 }, (_, index) => ({
      name: `Medication Reference ${index + 1}`,
    }))
  );

  await insertIfEmpty(
    "diagnoses",
    Array.from({ length: 5 }, (_, index) => ({
      code: `D-${index + 1}`,
      description: `Diagnosis ${index + 1}`,
    }))
  );

  await insertIfEmpty(
    "procedures",
    Array.from({ length: 5 }, (_, index) => ({
      code: `P-${index + 1}`,
      description: `Procedure ${index + 1}`,
    }))
  );

  await insertIfEmpty(
    "specialties",
    Array.from({ length: 5 }, (_, index) => ({
      name: `Specialty ${index + 1}`,
    }))
  );

  const { data: specialties } = await supabase
    .from("specialties")
    .select("id")
    .limit(5);

  await insertIfEmpty(
    "provider_specialties",
    (specialties ?? []).slice(0, 5).map((specialty) => ({
      provider_id: providerId,
      specialty_id: specialty.id,
    }))
  );

  await insertIfEmpty(
    "audit_logs",
    Array.from({ length: 5 }, (_, index) => ({
      organization_id: organizationId,
      actor_id: providerProfileId,
      action: "seed_insert",
      entity_type: "system",
      entity_id: null,
      metadata: { index },
    }))
  );
}

main()
  .then(() => {
    console.log("Seed completed.");
  })
  .catch((error) => {
    console.error("Seed failed:", error.message ?? error);
    process.exit(1);
  });
