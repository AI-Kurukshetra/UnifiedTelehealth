import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/supabase/auth";
import { getOrganizationId } from "@/lib/supabase/tenant";
import { videoSessionCreateSchema } from "@/lib/validations/video";

export async function POST(request: Request) {
  try {
    const { userId } = await requireUser();
    const orgId = await getOrganizationId(userId);

    if (!orgId) {
      return NextResponse.json({ error: "profile_not_found" }, { status: 404 });
    }

    const payload = await request.json();
    const parsed = videoSessionCreateSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
    }

    const meetingId = randomUUID();
    const joinUrl = `https://zoom.us/j/${meetingId}`;

    const supabase = createClient();
    const { data, error } = await supabase
      .from("video_sessions")
      .insert({
        appointment_id: parsed.data.appointmentId,
        vendor: "zoom",
        room_id: meetingId,
        started_at: null,
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: "insert_failed" }, { status: 500 });
    }

    return NextResponse.json({ data: { ...data, join_url: joinUrl } }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "unauthorized") {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ error: "unexpected_error" }, { status: 500 });
  }
}

