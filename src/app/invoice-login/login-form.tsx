"use client";

import { useActionState } from "react";
import { signIn } from "./actions";

const field =
  "mt-1.5 w-full rounded-xl border border-line bg-background px-4 py-3 text-sm outline-none transition focus:border-foreground";

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, { error: "" });

  return (
    <form action={action} className="mt-7 space-y-4">
      <label className="block text-sm">
        Username
        <input name="username" autoComplete="username" required autoFocus className={field} />
      </label>
      <label className="block text-sm">
        Password
        <input name="password" type="password" autoComplete="current-password" required className={field} />
      </label>
      {state.error && (
        <p aria-live="polite" className="rounded-xl border border-rec/40 bg-rec/10 px-4 py-2.5 text-sm text-rec">
          {state.error}
        </p>
      )}
      <button
        disabled={pending}
        className="w-full rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition disabled:opacity-50"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
