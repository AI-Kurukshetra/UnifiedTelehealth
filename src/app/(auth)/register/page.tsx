import type { Metadata } from "next";
import Link from "next/link";
import { requestSignupMagicLink, requestSignupWithPassword } from "./actions";

export const metadata: Metadata = {
  title: "Register",
};

type RegisterPageProps = {
  searchParams?: {
    sent?: string;
    error?: string;
  };
};

export default function RegisterPage({ searchParams }: RegisterPageProps) {
  const isSent = searchParams?.sent === "1";
  const error = searchParams?.error;
  const hasError = Boolean(error);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--primary)] text-xs font-semibold text-neutral-900">
            T
          </div>
          <p className="text-xs uppercase tracking-[0.35em] text-neutral-400">
            Telehealth
          </p>
        </div>
        <h1 className="text-2xl font-semibold text-neutral-900">Create account</h1>
        <p className="text-sm text-neutral-500">
          Create your account with a password or use a magic link.
        </p>
      </div>

      {isSent ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Magic link sent. Check your inbox to finish signing up.
        </div>
      ) : null}

      {hasError ? (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error === "invalid_input"
            ? "Please complete all fields with a valid password."
            : error === "signup_failed"
              ? "We could not create your account. Please try again."
              : "We could not send the magic link. Please try again."}
        </div>
      ) : null}

      <form className="space-y-4" action={requestSignupWithPassword}>
        <label className="block text-sm font-medium text-neutral-700">
          Full name
          <input
            className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
            name="name"
            type="text"
            placeholder="Dr. Jordan Lee"
            required
          />
        </label>
        <label className="block text-sm font-medium text-neutral-700">
          Email
          <input
            className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
            name="email"
            type="email"
            placeholder="you@clinic.com"
            required
          />
        </label>
        <label className="block text-sm font-medium text-neutral-700">
          Password
          <input
            className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
            name="password"
            type="password"
            placeholder="At least 8 characters"
            minLength={8}
            required
          />
        </label>
        <button
          className="w-full rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white"
          type="submit"
        >
          Create account
        </button>
      </form>

      <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-neutral-400">
        <span className="h-px flex-1 bg-neutral-200" />
        Or use magic link
        <span className="h-px flex-1 bg-neutral-200" />
      </div>

      <form className="space-y-4" action={requestSignupMagicLink}>
        <label className="block text-sm font-medium text-neutral-700">
          Full name
          <input
            className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
            name="name"
            type="text"
            placeholder="Dr. Jordan Lee"
            required
          />
        </label>
        <label className="block text-sm font-medium text-neutral-700">
          Email
          <input
            className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
            name="email"
            type="email"
            placeholder="you@clinic.com"
            required
          />
        </label>
        <button
          className="w-full rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white"
          type="submit"
        >
          Send magic link
        </button>
      </form>
      <p className="text-sm text-neutral-500">
        Already have an account?{" "}
        <Link className="text-neutral-700 underline" href="/login">
          Sign in
        </Link>
      </p>
    </div>
  );
}
