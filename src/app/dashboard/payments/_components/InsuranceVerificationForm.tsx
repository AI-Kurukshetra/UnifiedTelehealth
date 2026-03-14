"use client";

import { useEffect, useState } from "react";

type InsuranceVerificationFormProps = {
  defaultPatientId?: string;
};

export function InsuranceVerificationForm({
  defaultPatientId = "",
}: InsuranceVerificationFormProps) {
  const [patientId, setPatientId] = useState(defaultPatientId);
  const [insurancePlanId, setInsurancePlanId] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [loadingPatient, setLoadingPatient] = useState(false);

  useEffect(() => {
    if (patientId) return;
    let active = true;

    async function loadPatient() {
      setLoadingPatient(true);
      try {
        const res = await fetch("/api/patients/me");
        if (!res.ok) return;
        const json = (await res.json()) as { data?: { id?: string } };
        if (active && json.data?.id) {
          setPatientId(json.data.id);
        }
      } finally {
        if (active) setLoadingPatient(false);
      }
    }

    loadPatient();

    return () => {
      active = false;
    };
  }, [patientId]);

  async function submit() {
    if (!patientId) return;
    setStatus("Submitting...");
    try {
      const res = await fetch("/api/insurance/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId,
          insurancePlanId: insurancePlanId || undefined,
        }),
      });

      if (!res.ok) {
        throw new Error("verify_failed");
      }

      setStatus("Verification request created.");
    } catch {
      setStatus("Failed to submit verification.");
    }
  }

  return (
    <div className="space-y-3">
      <label className="block text-xs font-semibold text-neutral-600">
        Patient ID
        <input
          className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs"
          value={patientId}
          onChange={(event) => setPatientId(event.target.value)}
          placeholder={loadingPatient ? "Loading patient..." : "Patient UUID"}
          disabled={loadingPatient}
        />
      </label>
      <label className="block text-xs font-semibold text-neutral-600">
        Insurance Plan ID (optional)
        <input
          className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs"
          value={insurancePlanId}
          onChange={(event) => setInsurancePlanId(event.target.value)}
          placeholder="Insurance plan UUID"
        />
      </label>
      <button
        className="w-full rounded-full bg-neutral-900 px-4 py-2 text-xs font-semibold text-white"
        type="button"
        onClick={submit}
        disabled={loadingPatient}
      >
        {loadingPatient ? "Loading..." : "Request verification"}
      </button>
      {status ? <p className="text-xs text-neutral-500">{status}</p> : null}
    </div>
  );
}

