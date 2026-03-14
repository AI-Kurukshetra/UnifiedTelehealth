"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { authEmailSchema, authLoginWithPasswordSchema } from "@/lib/validations/auth";
import { createClient } from "@/lib/supabase/server";

export async function requestMagicLink(formData: FormData) {
  const parsed = authEmailSchema.safeParse({
    email: formData.get("email"),
  });

  if (!parsed.success) {
    redirect("/login?error=invalid_email");
  }

  const origin = headers().get("origin") ?? "";
  const redirectTo = origin ? `${origin}/auth/callback` : undefined;
  const supabase = createClient();

  const { error } = await supabase.auth.signInWithOtp({
    email: parsed.data.email,
    options: {
      emailRedirectTo: redirectTo,
    },
  });

  if (error) {
    redirect("/login?error=send_failed");
  }

  redirect("/login?sent=1");
}

export async function requestPasswordLogin(formData: FormData) {
  const parsed = authLoginWithPasswordSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    redirect("/login?error=invalid_input");
  }

  const supabase = createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    redirect("/login?error=login_failed");
  }

  redirect("/dashboard");
}
