"use client";

import { useState } from "react";

type AvailabilityManagerProps = {
  providerId: string;
};

type AvailabilitySlot = {
  id: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  timezone: string;
};

const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function AvailabilityManager({ providerId }: AvailabilityManagerProps) {
  const [dayOfWeek, setDayOfWeek] = useState(1);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("17:00");
  const [timezone, setTimezone] = useState("UTC");
  const [slots, setSlots] = useState<AvailabilitySlot[]>([]);
  const [status, setStatus] = useState<string | null>(null);

  async function loadSlots() {
    setStatus("Loading availability...");
    try {
      const res = await fetch(`/api/providers/${providerId}/availability`);
      if (!res.ok) throw new Error("load_failed");
      const json = (await res.json()) as { data?: AvailabilitySlot[] };
      setSlots(json.data ?? []);
      setStatus(null);
    } catch {
      setStatus("Failed to load availability.");
    }
  }

  async function addSlot() {
    setStatus("Saving...");
    try {
      const res = await fetch(`/api/providers/${providerId}/availability`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dayOfWeek,
          startTime,
          endTime,
          timezone,
        }),
      });
      if (!res.ok) throw new Error("save_failed");
      await loadSlots();
      setStatus("Saved.");
    } catch {
      setStatus("Failed to save availability.");
    }
  }

  return (
    <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg">
      <h3 className="text-lg font-semibold text-neutral-900">Provider availability</h3>
      <p className="mt-2 text-sm text-neutral-500">
        Set weekly hours for the selected provider.
      </p>
      <div className="mt-4 grid gap-3">
        <label className="text-xs font-semibold text-neutral-600">
          Day of week
          <select
            className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs"
            value={dayOfWeek}
            onChange={(event) => setDayOfWeek(Number(event.target.value))}
          >
            {dayLabels.map((label, index) => (
              <option key={label} value={index}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs font-semibold text-neutral-600">
          Start time
          <input
            className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs"
            type="time"
            value={startTime}
            onChange={(event) => setStartTime(event.target.value)}
          />
        </label>
        <label className="text-xs font-semibold text-neutral-600">
          End time
          <input
            className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs"
            type="time"
            value={endTime}
            onChange={(event) => setEndTime(event.target.value)}
          />
        </label>
        <label className="text-xs font-semibold text-neutral-600">
          Timezone
          <input
            className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs"
            value={timezone}
            onChange={(event) => setTimezone(event.target.value)}
            placeholder="UTC"
          />
        </label>
        <button
          className="rounded-full bg-neutral-900 px-4 py-2 text-xs font-semibold text-white"
          type="button"
          onClick={addSlot}
        >
          Add availability
        </button>
        <button
          className="rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold text-neutral-700"
          type="button"
          onClick={loadSlots}
        >
          Refresh slots
        </button>
        {status ? <p className="text-xs text-neutral-500">{status}</p> : null}
      </div>
      <div className="mt-4 space-y-2 text-xs text-neutral-700">
        {slots.length === 0 ? (
          <p>No availability defined yet.</p>
        ) : (
          slots.map((slot) => (
            <div key={slot.id} className="rounded-2xl border border-neutral-200 px-3 py-2">
              {dayLabels[slot.day_of_week]} {slot.start_time} - {slot.end_time} ({slot.timezone})
            </div>
          ))
        )}
      </div>
    </div>
  );
}

