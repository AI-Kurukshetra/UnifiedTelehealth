import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { logout, updatePassword, updateProfile } from "./actions";

export const metadata: Metadata = {
  title: "Profile Settings",
};

type ProfilePageProps = {
  searchParams?: {
    updated?: string;
    password?: string;
    error?: string;
  };
};

export default async function ProfilePage({ searchParams }: ProfilePageProps) {
  const supabase = createClient();
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;

  const { data: profile } = await supabase
    .from("profiles")
    .select("first_name,last_name,email,role")
    .eq("id", user?.id ?? "")
    .maybeSingle();

  const hasUpdated = searchParams?.updated === "1";
  const hasPassword = searchParams?.password === "1";
  const error = searchParams?.error;

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg">
        <h1 className="text-2xl font-semibold text-neutral-900">Profile</h1>
        <p className="mt-2 text-sm text-neutral-500">
          Update your personal details, reset your password, or sign out.
        </p>
      </div>

      {hasUpdated ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Profile updated successfully.
        </div>
      ) : null}

      {hasPassword ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Password updated successfully.
        </div>
      ) : null}

      {error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error === "invalid_profile"
            ? "Please enter a valid first and last name."
            : error === "invalid_password"
              ? "Please enter matching passwords (min 8 characters)."
              : error === "password_failed"
                ? "We could not update your password. Try again."
                : "We could not update your profile. Try again."}
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg">
          <h2 className="text-lg font-semibold text-neutral-900">
            Personal details
          </h2>
          <form className="mt-4 grid gap-4" action={updateProfile}>
            <label className="text-sm font-medium text-neutral-700">
              First name
              <input
                className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
                name="firstName"
                defaultValue={profile?.first_name ?? ""}
                required
              />
            </label>
            <label className="text-sm font-medium text-neutral-700">
              Last name
              <input
                className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
                name="lastName"
                defaultValue={profile?.last_name ?? ""}
                required
              />
            </label>
            <label className="text-sm font-medium text-neutral-700">
              Email
              <input
                className="mt-1 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm text-neutral-500"
                value={profile?.email ?? user?.email ?? ""}
                readOnly
              />
            </label>
            <label className="text-sm font-medium text-neutral-700">
              Role
              <input
                className="mt-1 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm text-neutral-500"
                value={profile?.role ?? "patient"}
                readOnly
              />
            </label>
            <button
              className="w-full rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white"
              type="submit"
            >
              Save changes
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg">
            <h2 className="text-lg font-semibold text-neutral-900">
              Reset password
            </h2>
            <form className="mt-4 grid gap-4" action={updatePassword}>
              <label className="text-sm font-medium text-neutral-700">
                New password
                <input
                  className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
                  name="password"
                  type="password"
                  minLength={8}
                  required
                />
              </label>
              <label className="text-sm font-medium text-neutral-700">
                Confirm password
                <input
                  className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
                  name="confirmPassword"
                  type="password"
                  minLength={8}
                  required
                />
              </label>
              <button
                className="w-full rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white"
                type="submit"
              >
                Update password
              </button>
            </form>
          </div>

          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg">
            <h2 className="text-lg font-semibold text-neutral-900">Session</h2>
            <p className="mt-2 text-sm text-neutral-500">
              Sign out of your current session.
            </p>
            <form className="mt-4" action={logout}>
              <button
                className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-neutral-900"
                type="submit"
              >
                Log out
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
