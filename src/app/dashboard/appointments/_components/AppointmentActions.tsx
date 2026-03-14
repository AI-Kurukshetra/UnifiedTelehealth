"use client";

import { useState } from "react";

type Appointment = {
  id: string;
  scheduled_at: string;
  status: string;
};

type AppointmentActionsProps = {
  appointment: Appointment;
};

export function AppointmentActions({ appointment }: AppointmentActionsProps) {
  const [creating, setCreating] = useState(false);
  const [reminderSending, setReminderSending] = useState(false);
  const [reminderAt, setReminderAt] = useState("");
  const [channel, setChannel] = useState("email");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [joinUrl, setJoinUrl] = useState<string | null>(null);
  const [meetingMeta, setMeetingMeta] = useState<{
    meetingId: string;
    host: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const participantNames = ["Patient", "Care Coordinator", "Nurse"];

  async function createVideoSession() {
    setCreating(true);
    setResult(null);
    setCopied(false);
    try {
      const res = await fetch("/api/video-sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ appointmentId: appointment.id }),
      });
      if (!res.ok) {
        throw new Error("video_failed");
      }
      const json = (await res.json()) as { data?: { join_url?: string } };
      if (json.data?.join_url) {
        setJoinUrl(json.data.join_url);
        setMeetingMeta({
          meetingId: appointment.id.slice(0, 8),
          host: "Dr. Harper Malik",
        });
        setResult("Zoom meeting created.");
      } else {
        setResult("Meeting created.");
      }
    } catch {
      setResult("Failed to create video session.");
    } finally {
      setCreating(false);
    }
  }

  async function scheduleReminder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!reminderAt) return;
    setReminderSending(true);
    setResult(null);
    try {
      const res = await fetch(`/api/appointments/${appointment.id}/reminders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channel,
          scheduledAt: new Date(reminderAt).toISOString(),
          message: message.trim() || undefined,
        }),
      });
      if (!res.ok) {
        throw new Error("reminder_failed");
      }
      setResult("Reminder scheduled.");
      setMessage("");
    } catch {
      setResult("Failed to schedule reminder.");
    } finally {
      setReminderSending(false);
    }
  }

  async function copyLink() {
    if (!joinUrl) return;
    await navigator.clipboard.writeText(joinUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-neutral-900">Appointment</p>
          <p className="text-xs text-neutral-500">
            {new Date(appointment.scheduled_at).toLocaleString()} • {appointment.status}
          </p>
        </div>
        <button
          className="rounded-full bg-neutral-900 px-4 py-2 text-xs font-semibold text-white"
          type="button"
          onClick={createVideoSession}
          disabled={creating}
        >
          {creating ? "Creating..." : "Create Zoom"}
        </button>
      </div>
      {joinUrl ? (
        <div className="mt-3 rounded-2xl border border-neutral-200 bg-[var(--primary)] p-3 text-xs text-neutral-700">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-semibold text-neutral-900">Zoom meeting ready</p>
              <p className="mt-1">Meeting ID: {meetingMeta?.meetingId}</p>
              <p>Host: {meetingMeta?.host}</p>
              <p>
                Time: {new Date(appointment.scheduled_at).toLocaleString()}
              </p>
            </div>
            <button
              className="rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-neutral-900"
              type="button"
              onClick={copyLink}
            >
              {copied ? "Copied" : "Copy link"}
            </button>
          </div>
          <div className="mt-2">
            <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500">
              Participants
            </p>
            <div className="mt-1 flex flex-wrap gap-2">
              {participantNames.map((name) => (
                <span
                  key={name}
                  className="rounded-full border border-neutral-200 bg-white px-2 py-1 text-[10px] font-semibold text-neutral-700"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
          <a
            className="mt-2 inline-flex items-center gap-2 font-semibold underline"
            href={joinUrl}
            target="_blank"
            rel="noreferrer"
          >
            Join Zoom meeting
          </a>
        </div>
      ) : null}
      <form className="mt-4 space-y-2" onSubmit={scheduleReminder}>
        <div className="flex flex-wrap gap-2">
          <select
            className="rounded-lg border border-neutral-200 px-2 py-1 text-xs"
            value={channel}
            onChange={(event) => setChannel(event.target.value)}
          >
            <option value="email">Email</option>
            <option value="sms">SMS</option>
            <option value="push">Push</option>
          </select>
          <input
            className="rounded-lg border border-neutral-200 px-2 py-1 text-xs"
            type="datetime-local"
            value={reminderAt}
            onChange={(event) => setReminderAt(event.target.value)}
          />
        </div>
        <input
          className="w-full rounded-lg border border-neutral-200 px-2 py-1 text-xs"
          placeholder="Optional reminder message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
        <button
          className="rounded-full bg-[var(--primary)] px-3 py-1 text-xs font-semibold text-neutral-900"
          type="submit"
          disabled={reminderSending}
        >
          {reminderSending ? "Scheduling..." : "Schedule reminder"}
        </button>
      </form>
      {result ? <p className="mt-2 text-xs text-neutral-600">{result}</p> : null}
    </div>
  );
}


