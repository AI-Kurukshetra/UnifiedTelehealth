import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/supabase/auth";
import { getOrganizationId } from "@/lib/supabase/tenant";

export async function POST(request: Request) {
  try {
    const { userId } = await requireUser();
    const orgId = await getOrganizationId(userId);

    if (!orgId) {
      return NextResponse.json({ error: "profile_not_found" }, { status: 404 });
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "file_required" }, { status: 400 });
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const MAX_FILE_BYTES = 5 * 1024 * 1024;
    const allowedTypes = [
      "application/pdf",
      "image/png",
      "image/jpeg",
      "text/plain",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json({ error: "file_too_large" }, { status: 413 });
    }

    if (file.type && !allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: "unsupported_type" }, { status: 415 });
    }

    const filePath = `${orgId}/${randomUUID()}-${safeName}`;

    const supabase = createClient();
    const { error: uploadError } = await supabase.storage
      .from("documents")
      .upload(filePath, file, {
        contentType: file.type || undefined,
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json({ error: "upload_failed" }, { status: 500 });
    }

    const { data, error } = await supabase
      .from("documents")
      .insert({
        organization_id: orgId,
        uploaded_by: userId,
        file_name: file.name,
        file_path: filePath,
        mime_type: file.type || null,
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

