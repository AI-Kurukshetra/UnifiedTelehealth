import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/supabase/auth";
import { documentCreateSchema } from "@/lib/validations/documents";
import { getOrganizationId } from "@/lib/supabase/tenant";

export async function POST(request: Request) {
  try {
    const { userId } = await requireUser();
    const orgId = await getOrganizationId(userId);

    if (!orgId) {
      return NextResponse.json({ error: "profile_not_found" }, { status: 404 });
    }

    const payload = await request.json();
    const parsed = documentCreateSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
    }

    const filePath =
      parsed.data.filePath ?? `uploads/${randomUUID()}-${parsed.data.fileName}`;

    const supabase = createClient();
    const { data, error } = await supabase
      .from("documents")
      .insert({
        organization_id: orgId,
        uploaded_by: userId,
        file_name: parsed.data.fileName,
        file_path: filePath,
        mime_type: parsed.data.mimeType ?? null,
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
