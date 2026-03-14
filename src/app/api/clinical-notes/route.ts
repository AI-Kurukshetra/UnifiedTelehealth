import { NextResponse } from "next/server";
import { requireUser } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";
import { getOrganizationId } from "@/lib/supabase/tenant";
import {
  clinicalNoteCreateSchema,
  clinicalNoteListSchema,
} from "@/lib/validations/clinical-notes";

export async function GET(request: Request) {
  try {
    const { userId } = await requireUser();
    const orgId = await getOrganizationId(userId);

    if (!orgId) {
      return NextResponse.json({ error: "profile_not_found" }, { status: 404 });
    }

    const url = new URL(request.url);
    const parsed = clinicalNoteListSchema.safeParse({
      patientId: url.searchParams.get("patientId") ?? undefined,
    });

    if (!parsed.success) {
      return NextResponse.json({ error: "invalid_query" }, { status: 400 });
    }

    const supabase = createClient();
    let query = supabase
      .from("clinical_notes")
      .select("*")
      .eq("organization_id", orgId)
      .order("created_at", { ascending: false });

    if (parsed.data.patientId) {
      query = query.eq("patient_id", parsed.data.patientId);
    }

    const { data, error } = await query;

    if (error) {
      return NextResponse.json({ error: "query_failed" }, { status: 500 });
    }

    return NextResponse.json({ data });
  } catch (error) {
    if (error instanceof Error && error.message === "unauthorized") {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ error: "unexpected_error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { userId } = await requireUser();
    const orgId = await getOrganizationId(userId);

    if (!orgId) {
      return NextResponse.json({ error: "profile_not_found" }, { status: 404 });
    }

    const payload = await request.json();
    const parsed = clinicalNoteCreateSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from("clinical_notes")
      .insert({
        organization_id: orgId,
        appointment_id: parsed.data.appointmentId ?? null,
        patient_id: parsed.data.patientId,
        provider_id: parsed.data.providerId ?? null,
        template_name: parsed.data.templateName ?? null,
        content: parsed.data.content,
        coding_suggestions: [],
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: "insert_failed" }, { status: 500 });
    }

    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "unauthorized") {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ error: "unexpected_error" }, { status: 500 });
  }
}

