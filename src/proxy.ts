import { NextResponse, type NextRequest } from "next/server";
import { INVOICE_COOKIE, invoiceToken } from "@/lib/invoice-auth";

// Only someone signed in at /invoice-login can open the invoice generator.
// Set INVOICE_USER and INVOICE_PASSWORD in Vercel; without them nobody can sign in.
export async function proxy(request: NextRequest) {
  const expected = await invoiceToken();
  if (expected && request.cookies.get(INVOICE_COOKIE)?.value === expected) {
    return NextResponse.next();
  }
  return NextResponse.redirect(new URL("/invoice-login", request.url));
}

export const config = {
  matcher: ["/invoice", "/invoice/:path*"],
};
