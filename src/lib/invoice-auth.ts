// Shared by the proxy (lock) and the sign-in action. Uses Web Crypto so it runs anywhere.
export const INVOICE_COOKIE = "certo_invoice";

export async function invoiceToken(): Promise<string | null> {
  const user = process.env.INVOICE_USER;
  const pass = process.env.INVOICE_PASSWORD;
  if (!user || !pass) return null;
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`certo-invoice:${user}:${pass}`));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}
