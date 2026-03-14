"use client";

import { useState } from "react";

type ClinicalNote = {
  id: string;
  template_name: string | null;
  content: string;
  created_at: string;
};

const templates = [
  "General SOAP",
  "Follow-up Visit",
  "Mental Health",
  "Chronic Care",
];

export default function ClinicalNotesPage() {
  const [patientId, setPatientId] = useState("");
  const [templateName, setTemplateName] = useState(templates[0]);
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState<ClinicalNote[]>([]);
  const [status, setStatus] = useState<string | null>(null);

  async function loadNotes() {
    if (!patientId) return;
    setStatus("Loading notes...");
    try {
      const res = await fetch(`/api/clinical-notes?patientId=${patientId}`);
      if (!res.ok) throw new Error("load_failed");
      const json = (await res.json()) as { data?: ClinicalNote[] };
      setNotes(json.data ?? []);
      setStatus(null);
    } catch {
      setStatus("Failed to load notes.");
    }
  }

  async function saveNote() {
    if (!patientId || !content.trim()) return;
    setStatus("Saving note...");
    try {
      const res = await fetch("/api/clinical-notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId,
          templateName,
          content: content.trim(),
        }),
      });
      if (!res.ok) throw new Error("save_failed");
      setContent("");
      await loadNotes();
      setStatus("Saved.");
    } catch {
      setStatus("Failed to save note.");
    }
  }

  return (
    <section className="grid gap-6 lg:grid-cols-3">
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg lg:col-span-2">
        <h1 className="text-2xl font-semibold text-neutral-900">Clinical Documentation</h1>
        <p className="mt-2 text-sm text-neutral-500">
          Structured notes with templates and coding suggestions.
        </p>
        <div className="mt-4 grid gap-3">
          <label className="text-xs font-semibold text-neutral-600">
            Patient ID
            <input
              className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs"
              value={patientId}
              onChange={(event) => setPatientId(event.target.value)}
              placeholder="Patient UUID"
            />
          </label>
          <label className="text-xs font-semibold text-neutral-600">
            Template
            <select
              className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs"
              value={templateName}
              onChange={(event) => setTemplateName(event.target.value)}
            >
              {templates.map((template) => (
                <option key={template} value={template}>
                  {template}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-semibold text-neutral-600">
            Note
            <textarea
              className="mt-1 min-h-[180px] w-full rounded-lg border border-neutral-200 px-3 py-2 text-xs"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              placeholder="Start dictating or typing your note..."
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              className="rounded-full bg-neutral-900 px-4 py-2 text-xs font-semibold text-white"
              type="button"
              onClick={saveNote}
            >
              Save note
            </button>
            <button
              className="rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold text-neutral-700"
              type="button"
              onClick={loadNotes}
            >
              Refresh notes
            </button>
          </div>
          {status ? <p className="text-xs text-neutral-500">{status}</p> : null}
        </div>
      </div>
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg">
        <h2 className="text-lg font-semibold text-neutral-900">Coding suggestions</h2>
        <p className="mt-2 text-sm text-neutral-500">
          ICD-10/CPT suggestions will appear here.
        </p>
        <div className="mt-4 space-y-2 text-xs text-neutral-700">
          <div className="rounded-2xl border border-neutral-200 px-3 py-2">
            Example: Z00.00 — General adult medical exam
          </div>
          <div className="rounded-2xl border border-neutral-200 px-3 py-2">
            Example: 99213 — Office visit, established patient
          </div>
        </div>
      </div>
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg lg:col-span-3">
        <h2 className="text-lg font-semibold text-neutral-900">Recent notes</h2>
        {notes.length === 0 ? (
          <p className="mt-2 text-sm text-neutral-500">No notes yet.</p>
        ) : (
          <div className="mt-4 grid gap-3">
            {notes.map((note) => (
              <div key={note.id} className="rounded-2xl border border-neutral-200 p-3">
                <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
                  {note.template_name ?? "General"}
                </p>
                <p className="mt-2 text-sm text-neutral-700">{note.content}</p>
                <p className="mt-2 text-xs text-neutral-500">
                  {new Date(note.created_at).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

