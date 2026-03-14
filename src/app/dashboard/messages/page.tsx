import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { MessageShell } from "./_components/MessageShell";

export const metadata: Metadata = {
  title: "Messages",
};

type ParticipantDisplay = {
  id: string;
  name: string;
  role: string;
};

export default async function MessagesPage() {
  const supabase = createClient();
  const { data: sessionData } = await supabase.auth.getSession();
  const userId = sessionData.session?.user?.id ?? null;

  const { data: messageRows } = await supabase
    .from("messages")
    .select("id, body, created_at, sender_id, recipient_id")
    .order("created_at", { ascending: false })
    .limit(20);

  const messages = messageRows ?? [];
  const participantIds = Array.from(
    new Set(
      messages
        .flatMap((message) => [message.sender_id, message.recipient_id])
        .filter(Boolean)
    ) as string[]
  );

  const participantQuery =
    participantIds.length === 0
      ? { data: [] as ParticipantDisplay[] }
      : await supabase
          .from("profiles")
          .select("id, first_name, last_name, email, role")
          .in("id", participantIds);

  const participantsMap =
    (participantQuery.data ?? []).reduce<Record<string, ParticipantDisplay>>(
      (acc, profile) => {
        const name =
          [profile.first_name, profile.last_name].filter(Boolean).join(" ") ||
          profile.email ||
          "Unknown";
        acc[profile.id] = { ...profile, name, role: profile.role ?? "patient" };
        return acc;
      },
      {}
    );

  return (
    <section className="grid gap-6">
      <MessageShell
        messages={messages}
        participants={participantsMap}
        currentUserId={userId}
      />
    </section>
  );
}

