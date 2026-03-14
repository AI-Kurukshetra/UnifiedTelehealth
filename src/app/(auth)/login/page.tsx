import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Login",
};

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold text-neutral-900">Welcome back</h1>
        <p className="text-sm text-neutral-500">
          Sign in to continue to your telehealth workspace.
        </p>
      </div>
      <form className="space-y-4">
        <label className="block text-sm font-medium text-neutral-700">
          Email
          <input
            className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm"
            name="email"
            type="email"
            placeholder="you@clinic.com"
          />
        </label>
        <label className="block text-sm font-medium text-neutral-700">
          Password
          <input
            className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm"
            name="password"
            type="password"
            placeholder="••••••••"
          />
        </label>
        <button
          className="w-full rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white"
          type="button"
        >
          Sign in
        </button>
      </form>
      <div className="flex justify-between text-sm text-neutral-500">
        <Link className="text-neutral-700 underline" href="/reset">
          Forgot password?
        </Link>
        <Link className="text-neutral-700 underline" href="/register">
          Create account
        </Link>
      </div>
    </div>
  );
}