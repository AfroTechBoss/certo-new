"use client";

import { useEffect, useState } from "react";
import { products } from "@/data/products";
import { formatNaira, site } from "@/data/site";
import { signOut } from "../invoice-login/actions";

type Line = { id: string; description: string; qty: number; price: number };
type Doc = {
  kind: "Invoice" | "Quote" | "Receipt";
  number: string;
  date: string;
  customer: string;
  phone: string;
  address: string;
  lines: Line[];
  discount: number;
  delivery: number;
  notes: string;
  paid?: boolean;
  paidMethod?: string;
  paidDate?: string;
};

const paymentMethods = [
  "Kuda transfer",
  "Flutterwave payment link",
  "Crypto",
  "Cash (in store)",
  "POS (in store)",
  "Bank transfer (in store)",
];

const fmtDate = (iso?: string) =>
  iso ? new Date(iso + "T00:00:00").toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" }) : "";

const STORAGE_KEY = "certo-invoice-draft";

const defaultNotes =
  "Pay only by Kuda transfer, a Flutterwave payment link in the name CERTO TECHNOLOGIES, or our crypto wallet. " +
  "Any other payment method is accepted only in our store. Prices are valid for 24 hours and subject to stock.";

const uid = () => Math.random().toString(36).slice(2, 9);
const today = () => new Date().toISOString().slice(0, 10);
const newNumber = () => {
  const d = new Date();
  const ymd = `${d.getFullYear() % 100}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  return `CERTO-${ymd}-${Math.floor(100 + Math.random() * 900)}`;
};

const blankDoc = (): Doc => ({
  kind: "Invoice",
  number: "",
  date: "",
  customer: "",
  phone: "",
  address: "",
  lines: [],
  discount: 0,
  delivery: 0,
  notes: defaultNotes,
});

const num = (v: string) => {
  const n = Number(v.replace(/[^\d.]/g, ""));
  return Number.isFinite(n) ? n : 0;
};

export function InvoiceGenerator() {
  const [doc, setDoc] = useState<Doc>(blankDoc);
  const [loaded, setLoaded] = useState(false);
  const [pick, setPick] = useState("");

  // Load the saved draft (or start a fresh one) in the browser only.
  useEffect(() => {
    let saved: Doc | null = null;
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    } catch {}
    setDoc(saved ?? { ...blankDoc(), number: newNumber(), date: today() });
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(doc));
  }, [doc, loaded]);

  const set = <K extends keyof Doc>(key: K, value: Doc[K]) => setDoc((d) => ({ ...d, [key]: value }));
  const setLine = (id: string, patch: Partial<Line>) =>
    setDoc((d) => ({ ...d, lines: d.lines.map((l) => (l.id === id ? { ...l, ...patch } : l)) }));
  const removeLine = (id: string) => setDoc((d) => ({ ...d, lines: d.lines.filter((l) => l.id !== id) }));
  const addLine = (line: Omit<Line, "id">) => setDoc((d) => ({ ...d, lines: [...d.lines, { id: uid(), ...line }] }));

  const addPicked = () => {
    const [slug, variantId] = pick.split("|");
    const p = products.find((x) => x.slug === slug);
    const v = p?.variants.find((x) => x.id === variantId);
    if (!p || !v) return;
    const description = p.variants.length > 1 ? `${p.name} (${v.name})` : p.name;
    addLine({ description, qty: 1, price: v.price });
    setPick("");
  };

  const startNew = () => {
    if (!confirm("Clear this invoice and start a new one?")) return;
    setDoc({ ...blankDoc(), number: newNumber(), date: today() });
  };

  const togglePaid = () =>
    setDoc((d) =>
      d.paid
        ? { ...d, paid: false, kind: d.kind === "Receipt" ? "Invoice" : d.kind }
        : {
            ...d,
            paid: true,
            kind: "Receipt",
            paidDate: d.paidDate || today(),
            paidMethod: d.paidMethod || paymentMethods[0],
          },
    );

  const subtotal = doc.lines.reduce((s, l) => s + l.qty * l.price, 0);
  const total = Math.max(0, subtotal - doc.discount + doc.delivery);
  const prettyDate = doc.date
    ? new Date(doc.date + "T00:00:00").toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" })
    : "";

  return (
    <div className="mx-auto max-w-4xl px-5 py-10">
      {/* Controls (hidden when printing) */}
      <div className="no-print mb-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display text-3xl font-semibold">Invoice generator</h1>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => signOut()} className="rounded-full px-4 py-2 text-sm text-muted hover:text-foreground">
              Sign out
            </button>
            <button type="button" onClick={startNew} className="rounded-full border border-line px-4 py-2 text-sm hover:border-foreground">
              New invoice
            </button>
            <button
              type="button"
              onClick={togglePaid}
              aria-pressed={!!doc.paid}
              className={`rounded-full border px-4 py-2 text-sm font-medium ${
                doc.paid ? "border-emerald-500 bg-emerald-500/15 text-emerald-400" : "border-line hover:border-foreground"
              }`}
            >
              {doc.paid ? "✓ Paid" : "Mark as paid"}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
            >
              Print / Save PDF
            </button>
          </div>
        </div>
        <p className="text-sm text-muted">
          Click any text or price on the sheet to edit it. Your draft is saved in this browser.
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <select
            value={pick}
            onChange={(e) => setPick(e.target.value)}
            className="min-w-0 flex-1 rounded-xl border border-line bg-surface px-3 py-2.5 text-sm"
            aria-label="Choose a product"
          >
            <option value="">Add a product from the store…</option>
            {products.map((p) => (
              <optgroup key={p.slug} label={p.name}>
                {p.variants.map((v) => (
                  <option key={v.id} value={`${p.slug}|${v.id}`}>
                    {v.name} — {formatNaira(v.price)}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <button
            type="button"
            onClick={addPicked}
            disabled={!pick}
            className="rounded-xl bg-foreground px-4 py-2.5 text-sm font-medium text-background disabled:opacity-40"
          >
            Add product
          </button>
          <button
            type="button"
            onClick={() => addLine({ description: "", qty: 1, price: 0 })}
            className="rounded-xl border border-line px-4 py-2.5 text-sm hover:border-foreground"
          >
            Add custom item
          </button>
        </div>
      </div>

      {/* The sheet */}
      <div className="inv-sheet relative overflow-hidden rounded-2xl bg-white p-6 text-[13px] text-neutral-900 shadow-xl sm:p-10">
        {doc.paid && (
          <div
            aria-label="Paid"
            className="pointer-events-none absolute left-1/2 top-40 -translate-x-1/2 -rotate-12 rounded-xl border-[5px] border-emerald-600 px-8 py-2 text-center text-emerald-600 opacity-80"
          >
            <p className="font-display text-6xl font-bold tracking-[0.15em]">PAID</p>
            <p className="text-xs font-semibold uppercase tracking-[0.2em]">{fmtDate(doc.paidDate)}</p>
          </div>
        )}
        <div className="flex flex-col justify-between gap-6 sm:flex-row">
          <div>
            <p className="font-display text-3xl font-bold tracking-[-0.04em]">{site.name}</p>
            <p className="mt-2 font-medium">{site.legalName}</p>
            <p className="text-neutral-600">Business name no. {site.businessNumber}</p>
            <p className="mt-1 max-w-xs text-neutral-600">{site.address}</p>
            <p className="text-neutral-600">
              WhatsApp {site.whatsappDisplay} · {site.url.replace(/^https?:\/\//, "")}
            </p>
          </div>
          <div className="sm:text-right">
            <select
              value={doc.kind}
              onChange={(e) => set("kind", e.target.value as Doc["kind"])}
              className="inv-field w-auto appearance-none font-display text-2xl font-semibold uppercase tracking-wide sm:text-right"
              aria-label="Document type"
            >
              <option>Invoice</option>
              <option>Quote</option>
              <option>Receipt</option>
            </select>
            <label className="mt-2 flex items-center gap-2 sm:justify-end">
              <span className="text-neutral-500">No.</span>
              <input value={doc.number} onChange={(e) => set("number", e.target.value)} className="inv-field w-44 sm:text-right" />
            </label>
            <label className="flex items-center gap-2 sm:justify-end">
              <span className="text-neutral-500">Date</span>
              <input
                type="date"
                value={doc.date}
                onChange={(e) => set("date", e.target.value)}
                className="inv-field no-print w-44 sm:text-right"
              />
              <span className="hidden w-44 print:inline sm:text-right">{prettyDate}</span>
            </label>
          </div>
        </div>

        <div className="mt-8 border-t border-neutral-200 pt-5">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">Bill to</p>
          <input
            value={doc.customer}
            onChange={(e) => set("customer", e.target.value)}
            placeholder="Customer name"
            className="inv-field mt-1 text-base font-medium placeholder:text-neutral-400"
          />
          <input
            value={doc.phone}
            onChange={(e) => set("phone", e.target.value)}
            placeholder="Phone number"
            className="inv-field placeholder:text-neutral-400"
          />
          <textarea
            value={doc.address}
            onChange={(e) => set("address", e.target.value)}
            placeholder="Delivery address"
            rows={2}
            className="inv-field placeholder:text-neutral-400"
          />
        </div>

        <table className="mt-6 w-full border-collapse">
          <thead>
            <tr className="border-b-2 border-neutral-900 text-left text-xs uppercase tracking-wider text-neutral-500">
              <th className="py-2 pr-2 font-medium">Item</th>
              <th className="w-14 px-2 py-2 text-center font-medium">Qty</th>
              <th className="w-32 px-2 py-2 text-right font-medium">Unit price (₦)</th>
              <th className="w-32 py-2 pl-2 text-right font-medium">Amount</th>
              <th className="no-print w-8" />
            </tr>
          </thead>
          <tbody>
            {doc.lines.length === 0 && (
              <tr>
                <td colSpan={5} className="py-8 text-center text-neutral-400">
                  No items yet. Add a product or a custom item above.
                </td>
              </tr>
            )}
            {doc.lines.map((l) => (
              <tr key={l.id} className="border-b border-neutral-200 align-top">
                <td className="py-1.5 pr-2">
                  <textarea
                    value={l.description}
                    onChange={(e) => setLine(l.id, { description: e.target.value })}
                    placeholder="Item description"
                    rows={1}
                    className="inv-field resize-y placeholder:text-neutral-400"
                  />
                </td>
                <td className="px-2 py-1.5">
                  <input
                    type="number"
                    min={1}
                    value={l.qty}
                    onChange={(e) => setLine(l.id, { qty: Math.max(0, Math.floor(num(e.target.value))) })}
                    className="inv-field text-center"
                    aria-label="Quantity"
                  />
                </td>
                <td className="px-2 py-1.5">
                  <input
                    inputMode="numeric"
                    value={l.price.toLocaleString("en-NG")}
                    onChange={(e) => setLine(l.id, { price: num(e.target.value) })}
                    className="inv-field text-right"
                    aria-label="Unit price"
                  />
                </td>
                <td className="py-1.5 pl-2 pt-2 text-right font-medium">{formatNaira(l.qty * l.price)}</td>
                <td className="no-print pt-1.5 text-right">
                  <button
                    type="button"
                    onClick={() => removeLine(l.id)}
                    aria-label="Remove item"
                    className="rounded px-1.5 text-neutral-400 hover:bg-red-50 hover:text-red-600"
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-4 ml-auto w-full max-w-xs space-y-1">
          <div className="flex justify-between">
            <span className="text-neutral-500">Subtotal</span>
            <span>{formatNaira(subtotal)}</span>
          </div>
          <MoneyRow label="Discount" value={doc.discount} onChange={(v) => set("discount", v)} minus />
          <MoneyRow label="Delivery" value={doc.delivery} onChange={(v) => set("delivery", v)} />
          <div className="flex justify-between border-t-2 border-neutral-900 pt-2 text-base font-semibold">
            <span>Total</span>
            <span>{formatNaira(total)}</span>
          </div>
          {doc.paid && (
            <>
              <div className="flex justify-between text-emerald-700">
                <span>Amount paid</span>
                <span>{formatNaira(total)}</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span>Balance due</span>
                <span>{formatNaira(0)}</span>
              </div>
            </>
          )}
        </div>

        {doc.paid && (
          <div className="mt-8 rounded-xl border border-emerald-600/40 bg-emerald-50 p-4">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-700">Payment received in full</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <label className="flex items-center gap-2">
                <span className="text-neutral-500">Paid by</span>
                <select
                  value={doc.paidMethod}
                  onChange={(e) => set("paidMethod", e.target.value)}
                  className="inv-field w-auto appearance-none font-medium"
                >
                  {paymentMethods.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </label>
              <label className="flex items-center gap-2">
                <span className="text-neutral-500">Date paid</span>
                <input
                  type="date"
                  value={doc.paidDate}
                  onChange={(e) => set("paidDate", e.target.value)}
                  className="inv-field no-print w-auto font-medium"
                />
                <span className="hidden font-medium print:inline">{fmtDate(doc.paidDate)}</span>
              </label>
            </div>
          </div>
        )}

        <div className="mt-8 border-t border-neutral-200 pt-4">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{doc.paid ? "Notes" : "Payment and notes"}</p>
          <textarea
            value={doc.notes}
            onChange={(e) => set("notes", e.target.value)}
            rows={3}
            className="inv-field mt-1 text-neutral-700"
          />
        </div>

        <p className="mt-8 text-center text-xs text-neutral-500">Thank you for shopping with {site.name}.</p>
      </div>
    </div>
  );
}

function MoneyRow({
  label,
  value,
  onChange,
  minus,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  minus?: boolean;
}) {
  return (
    <label className={`flex items-center justify-between gap-2 ${value === 0 ? "print:hidden" : ""}`}>
      <span className="text-neutral-500">{label}</span>
      <span className="flex items-center">
        {minus && value > 0 && <span>−</span>}₦
        <input
          inputMode="numeric"
          value={value.toLocaleString("en-NG")}
          onChange={(e) => onChange(num(e.target.value))}
          className="inv-field w-28 text-right"
          aria-label={label}
        />
      </span>
    </label>
  );
}
