import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Reset Password",
};

export default function ResetPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold text-neutral-900">Reset password</h1>
        <p className="text-sm text-neutral-500">
          We will email you a secure reset link.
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
        <button
          className="w-full rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white"
          type="button"
        >
          Send reset link
        </button>
      </form>
      <p className="text-sm text-neutral-500">
        Remembered your password?{" "}
        <Link className="text-neutral-700 underline" href="/login">
          Back to login
        </Link>
      </p>
    </div>
  );
}