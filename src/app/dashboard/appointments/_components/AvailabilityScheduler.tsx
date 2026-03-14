"use client";

import { useState } from "react";

type AvailabilitySchedulerProps = {
  onScheduled?: () => void;
};

export function AvailabilityScheduler({ onScheduled }: AvailabilitySchedulerProps) {
  const [providerId, setProviderId] = useState("");
  const [patientId, setPatientId] = useState("");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState(30);
  const [slots, setSlots] = useState<string[]>([]);
  const [status, setStatus] = useState<string | null>(null);

  async function fetchAvailability() {
    if (!providerId || !date) return;
    setStatus("Loading availability...");
    try {
      const res = await fetch(
        `/api/appointments/availability?providerId=${providerId}&date=${date}&duration=${duration}`
      );
      if (!res.ok) {
        throw new Error("availability_failed");
      }
      const json = (await res.json()) as { data?: string[] };
      setSlots(json.data ?? []);
      setStatus(json.data?.length ? null : "No slots available.");
    } catch {
      setStatus("Failed to load availability.");
    }
  }

  async function schedule(slot: string) {
    if (!providerId || !patientId) return;
    setStatus("Scheduling appointment...");
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId,
          providerId,
          scheduledAt: slot,
          durationMinutes: duration,
        }),
      });
      if (!res.ok) {
        throw new Error("schedule_failed");
      }
      setStatus("Appointment scheduled.");
      onScheduled?.();
    } catch {
      setStatus("Failed to schedule appointment.");
    }
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="block text-xs font-semibold text-neutral-600">
          Provider ID
          <input
            className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs"
            value={providerId}
            onChange={(event) => setProviderId(event.target.value)}
            placeholder="Provider UUID"
          />
        </label>
        <label className="block text-xs font-semibold text-neutral-600">
          Patient ID
          <input
            className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs"
            value={patientId}
            onChange={(event) => setPatientId(event.target.value)}
            placeholder="Patient UUID"
          />
        </label>
        <label className="block text-xs font-semibold text-neutral-600">
          Date
          <input
            className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </label>
        <label className="block text-xs font-semibold text-neutral-600">
          Duration (minutes)
          <select
            className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs"
            value={duration}
            onChange={(event) => setDuration(Number(event.target.value))}
          >
            <option value={15}>15</option>
            <option value={30}>30</option>
            <option value={45}>45</option>
            <option value={60}>60</option>
          </select>
        </label>
        <button
          className="w-full rounded-full bg-neutral-900 px-4 py-2 text-xs font-semibold text-white"
          type="button"
          onClick={fetchAvailability}
        >
          Check availability
        </button>
      </div>
      {status ? <p className="text-xs text-neutral-500">{status}</p> : null}
      {slots.length ? (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-neutral-600">Available slots</p>
          <div className="flex flex-wrap gap-2">
            {slots.map((slot) => (
              <button
                key={slot}
                className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-[10px] font-semibold text-neutral-700"
                type="button"
                onClick={() => schedule(slot)}
              >
                {new Date(slot).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

