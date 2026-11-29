"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { INVOICE_COOKIE, invoiceToken } from "@/lib/invoice-auth";

export async function signIn(_: { error: string }, formData: FormData) {
  const ok =
    process.env.INVOICE_USER &&
    process.env.INVOICE_PASSWORD &&
    formData.get("username") === process.env.INVOICE_USER &&
    formData.get("password") === process.env.INVOICE_PASSWORD;

  if (!ok) {
    await new Promise((r) => setTimeout(r, 800)); // slow down guessing
    return { error: "Wrong username or password." };
  }

  (await cookies()).set(INVOICE_COOKIE, (await invoiceToken())!, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect("/invoice");
}

export async function signOut() {
  (await cookies()).delete(INVOICE_COOKIE);
  redirect("/invoice-login");
}
