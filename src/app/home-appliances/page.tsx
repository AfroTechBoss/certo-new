import type { Metadata } from "next";
import { site, whatsappLink } from "@/data/site";
import { WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Home appliances",
  description:
    "Fridges, freezers, TVs, air conditioners, washing machines, cookers and more, sourced for you in Lagos. Tell us what you need on WhatsApp.",
  alternates: { canonical: "/home-appliances" },
};

const appliances = [
  { name: "Fridges & freezers", item: "a fridge or freezer", body: "Single and double door, side-by-side and chest freezers." },
  { name: "Televisions", item: "a TV", body: "Smart, LED, QLED and OLED TVs in every size." },
  { name: "Air conditioners", item: "an air conditioner", body: "Split, standing and inverter ACs, with installation on request." },
  { name: "Washing machines", item: "a washing machine", body: "Front and top loaders, twin tubs and washer-dryers." },
  { name: "Cookers & ovens", item: "a cooker or oven", body: "Gas, electric and standing cookers, built-in ovens and hobs." },
  { name: "Microwaves", item: "a microwave", body: "Solo, grill and convection microwaves." },
  { name: "Small kitchen appliances", item: "a kitchen appliance", body: "Blenders, air fryers, kettles, toasters and food processors." },
  { name: "Sound & home theatre", item: "a sound system", body: "Soundbars, home theatre systems and speakers." },
  { name: "Water dispensers", item: "a water dispenser", body: "Hot and cold dispensers, top and bottom load." },
  { name: "Fans & cooling", item: "a fan", body: "Standing, ceiling and rechargeable fans." },
  { name: "Generators & power", item: "a generator or inverter", body: "Generators, inverters, batteries and stabilisers." },
  { name: "Something else", item: "a home appliance", body: "Irons, vacuum cleaners, heaters and more. Just ask." },
];

const steps = [
  { title: "Tell us what you need", body: "Send the appliance, brand, size or budget on WhatsApp. A photo or link helps." },
  { title: "We find it and quote", body: "We check our suppliers for genuine stock and send you the price and options." },
  { title: "Pay and receive", body: "Confirm the order, then pick up in Computer Village or get it delivered." },
];

export default function HomeAppliancesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">Home appliances</p>
      <h1 className="mt-6 text-4xl font-semibold sm:text-6xl">We&apos;ll source it for you.</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        Need a fridge, TV, AC or washing machine? Tell us what you want and we&apos;ll find genuine stock at a fair price,
        with delivery across Lagos and Nigeria.
      </p>
      <a
        href={whatsappLink("Hi Certo, I'd like help sourcing a home appliance.")}
        target="_blank"
        rel="noopener"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-wa px-5 py-2.5 text-sm font-medium text-black transition hover:opacity-90"
      >
        <WhatsAppIcon className="size-4" /> Request an appliance
      </a>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {appliances.map((a) => (
          <a
            key={a.name}
            href={whatsappLink(`Hi Certo, I'd like to source ${a.item}.`)}
            target="_blank"
            rel="noopener"
            className="group flex flex-col rounded-3xl border border-line bg-surface p-6 transition hover:border-wa"
          >
            <p className="font-display text-xl font-semibold">{a.name}</p>
            <p className="mt-2 flex-1 text-sm text-muted">{a.body}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm text-muted transition group-hover:text-wa">
              <WhatsAppIcon className="size-4" /> Ask →
            </span>
          </a>
        ))}
      </div>

      <h2 className="mt-20 text-2xl font-semibold sm:text-3xl">How sourcing works</h2>
      <ol className="mt-8 grid gap-4 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="rounded-3xl border border-line bg-surface p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-muted">Step {i + 1}</p>
            <p className="mt-3 text-lg font-semibold">{s.title}</p>
            <p className="mt-2 text-sm text-muted">{s.body}</p>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-sm text-muted">
        Questions? Chat with us on WhatsApp at {site.whatsappDisplay}, open {site.onlineHours}.
      </p>
    </div>
  );
}
