import { NextResponse } from "next/server";
import { requireUser } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";
import { getProfileContext, getPatientIdForUser } from "@/lib/supabase/tenant";

export async function GET(request: Request) {
  try {
    const { userId } = await requireUser();
    const context = await getProfileContext(userId);

    const url = new URL(request.url);
    const patientIdParam = url.searchParams.get("patientId") ?? undefined;

    let patientId = patientIdParam;

    if (context.role === "patient") {
      patientId = await getPatientIdForUser(userId);
    }

    if (!patientId) {
      return NextResponse.json({ error: "patient_required" }, { status: 400 });
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from("medical_records")
      .select("id, record_type, summary, created_at")
      .eq("patient_id", patientId)
      .order("created_at", { ascending: false });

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

