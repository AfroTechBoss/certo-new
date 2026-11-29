import type { Metadata } from "next";
import { InvoiceGenerator } from "./invoice-generator";

export const metadata: Metadata = {
  title: "Invoice generator",
  robots: { index: false, follow: false },
};

export default function InvoicePage() {
  return <InvoiceGenerator />;
}
