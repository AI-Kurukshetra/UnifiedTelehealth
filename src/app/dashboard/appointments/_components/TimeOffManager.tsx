"use client";

import { useState } from "react";

type TimeOffManagerProps = {
  providerId: string;
};

type TimeOff = {
  id: string;
  start_at: string;
  end_at: string;
  reason: string | null;
};

export function TimeOffManager({ providerId }: TimeOffManagerProps) {
  const [startAt, setStartAt] = useState("");
  const [endAt, setEndAt] = useState("");
  const [reason, setReason] = useState("");
  const [items, setItems] = useState<TimeOff[]>([]);
  const [status, setStatus] = useState<string | null>(null);

  async function loadTimeOff() {
    setStatus("Loading time off...");
    try {
      const res = await fetch(`/api/providers/${providerId}/time-off`);
      if (!res.ok) throw new Error("load_failed");
      const json = (await res.json()) as { data?: TimeOff[] };
      setItems(json.data ?? []);
      setStatus(null);
    } catch {
      setStatus("Failed to load time off.");
    }
  }

  async function addTimeOff() {
    if (!startAt || !endAt) return;
    setStatus("Saving...");
    try {
      const res = await fetch(`/api/providers/${providerId}/time-off`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          startAt: new Date(startAt).toISOString(),
          endAt: new Date(endAt).toISOString(),
          reason: reason.trim() || undefined,
        }),
      });
      if (!res.ok) throw new Error("save_failed");
      await loadTimeOff();
      setStatus("Saved.");
    } catch {
      setStatus("Failed to save time off.");
    }
  }

  return (
    <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg">
      <h3 className="text-lg font-semibold text-neutral-900">Time off</h3>
      <p className="mt-2 text-sm text-neutral-500">Block out unavailable windows.</p>
      <div className="mt-4 grid gap-3">
        <label className="text-xs font-semibold text-neutral-600">
          Start
          <input
            className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs"
            type="datetime-local"
            value={startAt}
            onChange={(event) => setStartAt(event.target.value)}
          />
        </label>
        <label className="text-xs font-semibold text-neutral-600">
          End
          <input
            className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs"
            type="datetime-local"
            value={endAt}
            onChange={(event) => setEndAt(event.target.value)}
          />
        </label>
        <label className="text-xs font-semibold text-neutral-600">
          Reason
          <input
            className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            placeholder="Vacation, training, etc."
          />
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            className="rounded-full bg-neutral-900 px-4 py-2 text-xs font-semibold text-white"
            type="button"
            onClick={addTimeOff}
          >
            Add time off
          </button>
          <button
            className="rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold text-neutral-700"
            type="button"
            onClick={loadTimeOff}
          >
            Refresh
          </button>
        </div>
        {status ? <p className="text-xs text-neutral-500">{status}</p> : null}
      </div>
      <div className="mt-4 space-y-2 text-xs text-neutral-700">
        {items.length === 0 ? (
          <p>No time off scheduled yet.</p>
        ) : (
          items.map((item) => (
            <div key={item.id} className="rounded-2xl border border-neutral-200 px-3 py-2">
              {new Date(item.start_at).toLocaleString()} ? {new Date(item.end_at).toLocaleString()}
              {item.reason ? ` (${item.reason})` : ""}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

