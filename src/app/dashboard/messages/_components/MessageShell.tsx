"use client";

import { useEffect, useMemo, useState } from "react";

type Message = {
  id: string;
  body: string;
  created_at: string;
  sender_id: string;
  recipient_id: string;
};

type ParticipantDisplay = {
  id: string;
  name: string;
  role: string;
};

type MessageShellProps = {
  messages: Message[];
  participants: Record<string, ParticipantDisplay>;
  currentUserId: string | null;
};

type MessageComposerProps = {
  recipientId?: string;
  recipientName?: string;
};

type ConversationState = {
  map: Record<string, Message[]>;
  sortedKeys: string[];
};

export function MessageShell({
  messages,
  participants,
  currentUserId,
}: MessageShellProps) {

  const conversationState = useMemo<ConversationState>(() => {
    const map: Record<string, Message[]> = {};
    messages.forEach((message) => {
      const otherId =
        message.sender_id === currentUserId ? message.recipient_id : message.sender_id;
      if (!otherId) return;
      if (!map[otherId]) {
        map[otherId] = [];
      }
      map[otherId].push(message);
    });

    const sortedKeys = Object.keys(map).sort((a, b) => {
      const aTime = new Date(map[a][0]?.created_at).getTime();
      const bTime = new Date(map[b][0]?.created_at).getTime();
      return bTime - aTime;
    });

    return { map, sortedKeys };
  }, [messages, currentUserId]);

  const defaultConversationId =
    conversationState.sortedKeys.length > 0 ? conversationState.sortedKeys[0] : null;
  const [activeConversationId, setActiveConversationId] = useState<string | null>(
    defaultConversationId
  );

  useEffect(() => {
    setActiveConversationId(defaultConversationId);
  }, [defaultConversationId]);

  const activeMessages =
    (activeConversationId && conversationState.map[activeConversationId]) ?? messages;
  const activeRecipientName =
    activeConversationId
      ? participants[activeConversationId]?.name ?? "Secure channel"
      : "Secure channel";

  return (
    <div className="grid h-full min-h-[600px] overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-2xl lg:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="flex flex-col border-r border-neutral-100 bg-[linear-gradient(180deg,_#f8fafc,_#e2e8f0)] p-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
            Conversations
          </p>
          <h2 className="mt-2 text-lg font-semibold text-slate-900">
            Care team threads
          </h2>
        </div>
        <div className="mt-6 flex-1 space-y-3 overflow-y-auto pr-1">
          {conversationState.sortedKeys.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white/60 p-4 text-sm text-slate-500">
              No threads yet. Start a secure conversation to let patients know you’re awake.
            </div>
          ) : (
            conversationState.sortedKeys.map((otherId) => {
              const threadMessages = conversationState.map[otherId];
              const lastMessage = threadMessages[0];
              const isActive = activeConversationId === otherId;
              const meta = participants[otherId];
              const detailLine = meta?.role ?? "Participant";
              const name = meta?.name ?? "Unknown";
              return (
                <button
                  key={otherId}
                  type="button"
                  className={`flex w-full items-start justify-between rounded-2xl p-3 text-left transition ${
                    isActive
                      ? "bg-slate-900 text-white shadow-xl"
                      : "bg-white hover:bg-slate-50"
                  }`}
                  onClick={() => setActiveConversationId(otherId)}
                >
                  <div className="flex-1">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em]">
                      {name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400 uppercase tracking-[0.3em]">
                      {detailLine}
                    </p>
                    <p className="mt-1 text-xs text-slate-300 line-clamp-2">
                      {lastMessage.body}
                    </p>
                  </div>
                  <span className="ml-3 text-[11px] text-slate-400">
                    {formatUTCShortDate(lastMessage.created_at)}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </aside>

      <div className="flex flex-col">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 px-6 py-5">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Chat</p>
            <h2 className="mt-1 text-xl font-semibold text-slate-900">
              {activeRecipientName}
            </h2>
            <p className="text-sm text-slate-500">
              Secure encrypted channel · messages auto-synced across devices
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-slate-600 shadow-sm transition hover:border-neutral-300"
            >
              <span className="sr-only">Video call</span>
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M4 6h10v12H4z" />
                <path d="M14 9l6-3v12l-6-3" />
              </svg>
            </button>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-slate-600 shadow-sm transition hover:border-neutral-300"
            >
              <span className="sr-only">Start call</span>
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M7 4h3l2 5-2 2 2 5h-3l-2-5-2 2v-4l2-3zm9 3h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-3" />
              </svg>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-6">
        <ChatThread
          messages={activeMessages}
          participants={participants}
          currentUserId={currentUserId}
        />
        </div>

        <div className="border-t border-neutral-100 px-6 py-6">
        <MessageComposer
          recipientId={activeConversationId ?? ""}
          recipientName={activeConversationId ? activeRecipientName : undefined}
        />
        </div>
      </div>
    </div>
  );
}

type ChatThreadProps = {
  messages: Message[];
  participants: Record<string, ParticipantDisplay>;
  currentUserId: string | null;
};

function ChatThread({ messages, participants, currentUserId }: ChatThreadProps) {
  const history = useMemo(() => {
    return [...messages].sort(
      (a, b) =>
        new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
    );
  }, [messages]);

  if (history.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-sm text-slate-500">
        Your secure conversation will appear here as soon as you start typing.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {history.map((message) => {
        const isMine = message.sender_id === currentUserId;
        const senderName =
          isMine ? "You" : participants[message.sender_id]?.name ?? "Care team";
        return (
          <div
            key={message.id}
            className={`flex ${isMine ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                isMine
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-900 border border-slate-100"
              }`}
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400">
                {senderName}
              </p>
              <p className="mt-1 whitespace-pre-line">{message.body}</p>
              <p className="mt-2 text-[10px] text-slate-400">
                {formatUTCShortTime(message.created_at)}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function MessageComposer({
  recipientId,
  recipientName,
}: MessageComposerProps) {
  const [body, setBody] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!body.trim() || !recipientId?.trim() || sending) return;
    setSending(true);
    setStatus(null);
    try {
      let documentId: string | undefined;

      if (file) {
        const formData = new FormData();
        formData.append("file", file);

        const docRes = await fetch("/api/documents/upload", {
          method: "POST",
          body: formData,
        });

        if (!docRes.ok) {
          throw new Error("upload_failed");
        }

        const docJson = (await docRes.json()) as { data?: { id: string } };
        documentId = docJson.data?.id;
      }

      const msgRes = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipientId: recipientId.trim(),
          body: body.trim(),
          documentId,
        }),
      });

      if (!msgRes.ok) {
        throw new Error("send_failed");
      }

      setBody("");
      setFile(null);
      setStatus("Message sent.");
    } catch (error) {
      setStatus("Failed to send message.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      className="grid gap-4 rounded-3xl border border-neutral-200 bg-slate-900/95 p-6 text-white shadow-lg"
      onSubmit={handleSubmit}
    >
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-slate-300">
          Compose
        </p>
        <h2 className="mt-2 text-lg font-semibold">
          {recipientName ? `Replying to ${recipientName}` : "Select a conversation"}
        </h2>
        <p className="text-xs text-slate-400">
          Messages are encrypted in transit and stored for audits.
        </p>
        {!recipientId ? (
          <p className="mt-1 text-xs text-amber-200">
            Pick a thread on the left to enable the composer.
          </p>
        ) : null}
      </div>
      <textarea
        className="min-h-[140px] w-full rounded-2xl bg-white/10 px-3 py-3 text-sm text-white placeholder:text-slate-400 focus:border-white focus:outline-none"
        placeholder="Type your message..."
        value={body}
        onChange={(event) => setBody(event.target.value)}
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="text-xs text-slate-300">
          Attachment
          <input
            className="mt-1 block text-xs text-slate-400"
            type="file"
            onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          />
        </label>
        <button
          type="submit"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white transition hover:bg-emerald-400 disabled:bg-emerald-500/70 disabled:opacity-70"
          disabled={sending || !recipientId?.trim()}
        >
          <span className="sr-only">{sending ? "Sending…" : "Send secure message"}</span>
          <svg
            aria-hidden="true"
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M22 12L4 3l6 9-6 9 18-9z" />
          </svg>
        </button>
      </div>
      {status ? (
        <p className="text-xs text-slate-300">{status}</p>
      ) : null}
    </form>
  );
}

function formatUTCShortTime(value: string) {
  const parsed = Date.parse(value);
  if (Number.isNaN(parsed)) {
    return value;
  }
  const date = new Date(parsed);
  return `${date.getUTCHours().toString().padStart(2, "0")}:${date
    .getUTCMinutes()
    .toString()
    .padStart(2, "0")} UTC`;
}

function formatUTCShortDate(value: string) {
  const parsed = Date.parse(value);
  if (Number.isNaN(parsed)) {
    return value;
  }
  const date = new Date(parsed);
  return `${(date.getUTCMonth() + 1)
    .toString()
    .padStart(2, "0")}/${date.getUTCDate().toString().padStart(2, "0")}/${date
    .getUTCFullYear()
    .toString()
    .slice(-2)}`;
}
