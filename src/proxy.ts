import { NextResponse, type NextRequest } from "next/server";

// Locks the invoice generator behind HTTP Basic Auth.
// Set INVOICE_USER and INVOICE_PASSWORD in the Vercel project's environment variables.
// If they are not set, the page is locked for everyone.
export function proxy(request: NextRequest) {
  const user = process.env.INVOICE_USER;
  const pass = process.env.INVOICE_PASSWORD;
  const header = request.headers.get("authorization") ?? "";

  if (user && pass && header.startsWith("Basic ")) {
    const decoded = atob(header.slice(6));
    const i = decoded.indexOf(":");
    if (i > -1 && decoded.slice(0, i) === user && decoded.slice(i + 1) === pass) {
      return NextResponse.next();
    }
  }

  return new NextResponse("Authentication required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="CERTO invoices", charset="UTF-8"', "Cache-Control": "no-store" },
  });
}

export const config = {
  matcher: ["/invoice", "/invoice/:path*"],
};
