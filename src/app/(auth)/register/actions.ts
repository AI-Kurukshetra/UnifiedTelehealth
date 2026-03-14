"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  authSignupSchema,
  authSignupWithPasswordSchema,
} from "@/lib/validations/auth";
import { createClient } from "@/lib/supabase/server";

export async function requestSignupMagicLink(formData: FormData) {
  const parsed = authSignupSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
  });

  if (!parsed.success) {
    redirect("/register?error=invalid_input");
  }

  const origin = headers().get("origin") ?? "";
  const redirectTo = origin ? `${origin}/auth/callback` : undefined;
  const supabase = createClient();

  const { error } = await supabase.auth.signInWithOtp({
    email: parsed.data.email,
    options: {
      emailRedirectTo: redirectTo,
      data: {
        full_name: parsed.data.name,
      },
    },
  });

  if (error) {
    redirect("/register?error=send_failed");
  }

  redirect("/register?sent=1");
}

export async function requestSignupWithPassword(formData: FormData) {
  const parsed = authSignupWithPasswordSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    redirect("/register?error=invalid_input");
  }

  const supabase = createClient();
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: {
        full_name: parsed.data.name,
      },
    },
  });

  if (error) {
    redirect("/register?error=signup_failed");
  }

  redirect("/dashboard");
}
