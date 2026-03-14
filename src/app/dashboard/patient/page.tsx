import type { Metadata } from "next";
import { cookies } from "next/headers";
type Appointment = {
  id: string;
  scheduled_at: string;
  status: string;
};

type MedicalRecord = {
  id: string;
  record_type: string;
  summary: string | null;
  created_at: string;
};

type Prescription = {
  id: string;
  medication_name: string;
  dosage: string | null;
  instructions: string | null;
  status: string;
  created_at: string;
};

type LabResult = {
  id: string;
  record_date: string;
  summary: string | null;
};

type VitalSign = {
  id: string;
  measured_at: string;
  heart_rate: number | null;
  blood_pressure: string | null;
  temperature: number | null;
};

export const metadata: Metadata = {
  title: "Patient Portal",
};

function getCookieHeader() {
  const cookieStore = cookies();
  return cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join("; ");
}

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(path, {
    cache: "no-store",
    headers: {
      cookie: getCookieHeader(),
    },
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch ${path}`);
  }
  return response.json() as Promise<T>;
}

async function resolvePatientId(): Promise<string | undefined> {
  try {
    const patientRes = await fetchJson<{ data: { id: string } }>("/api/patients/me");
    return patientRes.data.id;
  } catch {
    // patient/me fails when the user is a provider, so fall back to the first patient in the org
  }

  try {
    const fallback = await fetchJson<{ data: { id: string }[] }>("/api/patients?limit=1");
    return fallback.data?.[0]?.id;
  } catch {
    return undefined;
  }
}

export default async function PatientPortalPage() {
  let appointments: Appointment[] = [];
  let messages: { id: string; body: string; created_at: string }[] = [];
  let records: MedicalRecord[] = [];
  let prescriptions: Prescription[] = [];
  let labs: LabResult[] = [];
  let vitals: VitalSign[] = [];

  const patientId = await resolvePatientId();

  if (patientId) {
    try {
      const [appointmentsRes, messagesRes, recordsRes, prescriptionsRes, labsRes, vitalsRes] =
        await Promise.all([
          fetchJson<{ data: Appointment[] }>("/api/appointments"),
          fetchJson<{ data: { id: string; body: string; created_at: string }[] }>(
            "/api/messages?limit=5"
          ),
          fetchJson<{ data: MedicalRecord[] }>(`/api/medical-records?patientId=${patientId}`),
          fetchJson<{ data: Prescription[] }>(`/api/prescriptions?patientId=${patientId}`),
          fetchJson<{ data: LabResult[] }>(`/api/lab-results?patientId=${patientId}`),
          fetchJson<{ data: VitalSign[] }>(`/api/vital-signs?patientId=${patientId}`),
        ]);

      appointments = appointmentsRes.data ?? [];
      messages = messagesRes.data ?? [];
      records = recordsRes.data ?? [];
      prescriptions = prescriptionsRes.data ?? [];
      labs = labsRes.data ?? [];
      vitals = vitalsRes.data ?? [];
    } catch {
      // leave empty states
    }
  }

  return (
    <section className="grid gap-6 lg:grid-cols-3">
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg lg:col-span-2 animate-float">
        <h1 className="flex items-center gap-2 text-2xl font-semibold text-neutral-900">
          <svg
            aria-hidden="true"
            className="h-5 w-5 text-neutral-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="12" cy="8" r="3" />
            <path d="M4 20c2-4 14-4 16 0" />
          </svg>
          Patient Portal
        </h1>
        <p className="mt-2 text-sm text-neutral-500">
          View records, prescriptions, appointments, and secure messages.
        </p>
      </div>

      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg animate-float">
        <h2 className="text-lg font-semibold text-neutral-900">Upcoming visits</h2>
        {appointments.length === 0 ? (
          <p className="mt-2 text-sm text-neutral-500">
            No upcoming appointments yet.
          </p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm text-neutral-700">
            {appointments.slice(0, 3).map((appt) => (
              <li key={appt.id} className="flex flex-col">
                <span className="font-medium">
                  {new Date(appt.scheduled_at).toLocaleString()}
                </span>
                <span className="text-xs uppercase tracking-wide text-neutral-500">
                  {appt.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg animate-float">
        <h2 className="text-lg font-semibold text-neutral-900">Medical records</h2>
        {records.length === 0 ? (
          <p className="mt-2 text-sm text-neutral-500">
            Recent test results and visit summaries will appear here.
          </p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm text-neutral-700">
            {records.slice(0, 3).map((record) => (
              <li key={record.id}>
                <p className="font-medium">{record.record_type}</p>
                <p className="text-xs text-neutral-500">
                  {record.summary ?? "No summary"}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg animate-float">
        <h2 className="text-lg font-semibold text-neutral-900">Prescriptions</h2>
        {prescriptions.length === 0 ? (
          <p className="mt-2 text-sm text-neutral-500">
            Active medications and refill status will appear here.
          </p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm text-neutral-700">
            {prescriptions.slice(0, 3).map((prescription) => (
              <li key={prescription.id}>
                <p className="font-medium">{prescription.medication_name}</p>
                <p className="text-xs text-neutral-500">
                  {prescription.dosage ?? ""} {prescription.status}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg animate-float">
        <h2 className="text-lg font-semibold text-neutral-900">Lab results</h2>
        {labs.length === 0 ? (
          <p className="mt-2 text-sm text-neutral-500">Lab summaries will appear here.</p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm text-neutral-700">
            {labs.slice(0, 3).map((lab) => (
              <li key={lab.id}>
                <p className="font-medium">
                  {new Date(lab.record_date).toLocaleDateString()}
                </p>
                <p className="text-xs text-neutral-500">{lab.summary ?? "No summary"}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg animate-float">
        <h2 className="text-lg font-semibold text-neutral-900">Vital signs</h2>
        {vitals.length === 0 ? (
          <p className="mt-2 text-sm text-neutral-500">Vitals will appear here.</p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm text-neutral-700">
            {vitals.slice(0, 3).map((vital) => (
              <li key={vital.id}>
                <p className="font-medium">
                  {new Date(vital.measured_at).toLocaleDateString()}
                </p>
                <p className="text-xs text-neutral-500">
                  HR {vital.heart_rate ?? "—"} • BP {vital.blood_pressure ?? "—"} •
                  Temp {vital.temperature ?? "—"}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg lg:col-span-2 animate-float">
        <h2 className="text-lg font-semibold text-neutral-900">Secure messages</h2>
        {messages.length === 0 ? (
          <p className="mt-2 text-sm text-neutral-500">
            Conversations with your care team will show here.
          </p>
        ) : (
          <ul className="mt-3 space-y-3 text-sm text-neutral-700">
            {messages.map((msg) => (
              <li key={msg.id} className="rounded-lg border border-neutral-200 px-3 py-2">
                <p className="line-clamp-2">{msg.body}</p>
                <p className="mt-1 text-xs text-neutral-500">
                  {new Date(msg.created_at).toLocaleString()}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}


