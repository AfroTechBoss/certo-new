import type { Metadata } from "next";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Staff sign in",
  robots: { index: false, follow: false },
};

export default function InvoiceLoginPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-5 py-16">
      <div className="w-full max-w-sm rounded-3xl border border-line bg-surface p-8 shadow-xl">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">Staff only</p>
        <h1 className="mt-3 font-display text-3xl font-semibold">Sign in</h1>
        <p className="mt-2 text-sm text-muted">Sign in to open the invoice generator.</p>
        <LoginForm />
      </div>
    </div>
  );
}
