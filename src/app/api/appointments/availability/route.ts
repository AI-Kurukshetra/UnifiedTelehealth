import { NextResponse } from "next/server";
import { requireUser } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";
import { getOrganizationId } from "@/lib/supabase/tenant";

function parseDateTime(date: string, time: string) {
  return new Date(`${date}T${time}:00Z`);
}

function addMinutes(date: Date, minutes: number) {
  return new Date(date.getTime() + minutes * 60000);
}

export async function GET(request: Request) {
  try {
    const { userId } = await requireUser();
    const orgId = await getOrganizationId(userId);

    if (!orgId) {
      return NextResponse.json({ error: "profile_not_found" }, { status: 404 });
    }

    const url = new URL(request.url);
    const providerId = url.searchParams.get("providerId") ?? undefined;
    const date = url.searchParams.get("date") ?? undefined;
    const duration = Number(url.searchParams.get("duration") ?? "30");

    if (!providerId || !date || Number.isNaN(duration)) {
      return NextResponse.json({ error: "invalid_query" }, { status: 400 });
    }

    const supabase = createClient();

    const { data: availability } = await supabase
      .from("provider_availability")
      .select("day_of_week, start_time, end_time")
      .eq("provider_id", providerId);

    const dayOfWeek = new Date(`${date}T00:00:00Z`).getUTCDay();
    const daySlots = (availability ?? []).filter(
      (slot) => slot.day_of_week === dayOfWeek
    );

    const { data: appointments } = await supabase
      .from("appointments")
      .select("scheduled_at, duration_minutes")
      .eq("provider_id", providerId)
      .gte("scheduled_at", `${date}T00:00:00Z`)
      .lt("scheduled_at", `${date}T23:59:59Z`);

    const { data: timeOff } = await supabase
      .from("provider_time_off")
      .select("start_at, end_at")
      .eq("provider_id", providerId)
      .gte("start_at", `${date}T00:00:00Z`)
      .lt("start_at", `${date}T23:59:59Z`);

    const { data: calendarEvents } = await supabase
      .from("calendar_events")
      .select("start_at, end_at")
      .eq("provider_id", providerId)
      .gte("start_at", `${date}T00:00:00Z`)
      .lt("start_at", `${date}T23:59:59Z`);

    const blocks = [
      ...(appointments ?? []).map((appt) => ({
        start: new Date(appt.scheduled_at),
        end: addMinutes(new Date(appt.scheduled_at), appt.duration_minutes ?? duration),
      })),
      ...(timeOff ?? []).map((block) => ({
        start: new Date(block.start_at),
        end: new Date(block.end_at),
      })),
      ...(calendarEvents ?? []).map((block) => ({
        start: new Date(block.start_at),
        end: new Date(block.end_at),
      })),
    ];

    const slots: string[] = [];

    daySlots.forEach((slot) => {
      const start = parseDateTime(date, slot.start_time);
      const end = parseDateTime(date, slot.end_time);
      let cursor = new Date(start);

      while (cursor < end) {
        const next = addMinutes(cursor, duration);
        if (next > end) break;

        const isBlocked = blocks.some((block) =>
          (cursor >= block.start && cursor < block.end) ||
          (next > block.start && next <= block.end) ||
          (cursor <= block.start && next >= block.end)
        );

        if (!isBlocked) {
          slots.push(cursor.toISOString());
        }

        cursor = next;
      }
    });

    return NextResponse.json({ data: slots });
  } catch (error) {
    if (error instanceof Error && error.message === "unauthorized") {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ error: "unexpected_error" }, { status: 500 });
  }
}

