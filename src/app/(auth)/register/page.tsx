import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Register",
};

export default function RegisterPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold text-neutral-900">Create account</h1>
        <p className="text-sm text-neutral-500">
          Set up your clinic or patient profile to get started.
        </p>
      </div>
      <form className="space-y-4">
        <label className="block text-sm font-medium text-neutral-700">
          Full name
          <input
            className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm"
            name="name"
            type="text"
            placeholder="Dr. Jordan Lee"
          />
        </label>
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
            placeholder="Create a secure password"
          />
        </label>
        <button
          className="w-full rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white"
          type="button"
        >
          Create account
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