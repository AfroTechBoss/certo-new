import { site } from "./site";

export type Policy = {
  slug: string;
  title: string;
  summary: string;
  sections: { heading: string; body: string[] }[];
};

export const policiesUpdated = "6 December 2026";

export const policies: Policy[] = [
  {
    slug: "shipping",
    title: "Shipping Policy",
    summary: "How we get your order to you, anywhere in Nigeria.",
    sections: [
      {
        heading: "Where we deliver",
        body: [
          "We deliver to every state in Nigeria. You can also pick up your order from our store at " + site.address + ".",
        ],
      },
      {
        heading: "Our delivery partners",
        body: [
          `${site.legalName} officially uses FEZ Delivery and GIG Logistics for deliveries in and outside of Lagos, within Nigeria.`,
          "We book the delivery once your payment is confirmed and send you the tracking details on WhatsApp.",
        ],
      },
      {
        heading: "Using your own rider or courier",
        body: [
          "You are welcome to use your own dispatch rider and/or delivery company. Send us the rider's name and phone number on WhatsApp before pickup so we can release the order safely.",
          "Once we hand your order to your own rider or courier, the order is in their care. We are not responsible for loss or damage after that handover.",
        ],
      },
      {
        heading: "Delivery times",
        body: [
          "Lagos: usually 1 to 2 working days after payment is confirmed.",
          "Outside Lagos: usually 2 to 5 working days, depending on your city.",
          "These are estimates. Public holidays, weather and courier delays can affect them, and we will keep you updated on WhatsApp.",
        ],
      },
      {
        heading: "Large appliances",
        body: [
          "Bulky items such as fridges, freezers, washing machines, air conditioners and large TVs may need a van or a dedicated delivery instead of our usual courier partners.",
          "For items we source on request, the delivery time depends on the supplier. We confirm the expected delivery date and fee on WhatsApp before you pay.",
          "Please tell us in advance about stairs, lifts or narrow access at the delivery address, so we can plan the delivery.",
        ],
      },
      {
        heading: "Delivery fees",
        body: [
          "Delivery fees depend on your location and the size of the order. We confirm the exact fee on WhatsApp before you pay.",
        ],
      },
      {
        heading: "When your order arrives",
        body: [
          "Please check the package in front of the rider. If the box is damaged or anything is missing, take photos and message us on WhatsApp within 24 hours.",
        ],
      },
    ],
  },
  {
    slug: "refunds",
    title: "Refund & Returns Policy",
    summary: "What you can return, how refunds work, and how long they take.",
    sections: [
      {
        heading: "Items you can return",
        body: [
          "You can return an item within 24 hours of delivery if it is faulty, damaged on arrival, or not what you ordered.",
          "Items must come back in their original packaging with all accessories, manuals and free gifts.",
        ],
      },
      {
        heading: "Items we cannot accept",
        body: [
          "Items that have been activated, registered or linked to an account (for example, drones bound to a DJI account), unless they are faulty.",
          "Items with physical damage, water damage, or signs of misuse.",
          "Memory cards, batteries and other consumables once the seal is broken, unless faulty.",
          "Change-of-mind returns on opened items.",
        ],
      },
      {
        heading: "Home appliances and sourced items",
        body: [
          "Home appliances and other items we source on request follow the same 24-hour window if they are faulty, damaged on arrival or not what you ordered.",
          "Because these items are ordered specially for you, we cannot accept change-of-mind returns, or cancellations once the supplier has released the item.",
          "This does not apply to gadgets we get directly from the brand's own warehouse, such as Samsung, which come with the manufacturer's warranty. These follow our normal returns rules above.",
          "Please check the appliance when it arrives, including the box, the body and, where possible, that it powers on.",
          "Damage caused by incorrect installation, power surges or an unsuitable power supply is not covered.",
        ],
      },
      {
        heading: "How to start a return",
        body: [
          "Message us on WhatsApp with your order details, photos or a short video of the problem, and the reason for the return.",
          "We will reply with return instructions. Please do not send items back without speaking to us first.",
        ],
      },
      {
        heading: "Inspection",
        body: [
          "We inspect every returned item within 3 working days of receiving it and let you know the outcome on WhatsApp.",
        ],
      },
      {
        heading: "Refunds, repairs and replacements",
        body: [
          "If the return is approved, we will repair or replace the item or give you a refund, depending on stock and what you prefer.",
          "Refunds go back to the account you paid from, within 7 working days of approval.",
          "Delivery fees are not refundable unless the item was faulty or we sent the wrong item.",
        ],
      },
      {
        heading: "Manufacturer warranty",
        body: [
          "Many products also carry a manufacturer warranty. After the 24-hour return window, we will help you make a warranty claim with the brand.",
        ],
      },
    ],
  },
  {
    slug: "payment",
    title: "Payment Policy",
    summary: "How to pay safely for your order.",
    sections: [
      {
        heading: "How to pay",
        body: [
          `Bank transfer to our Kuda business account in the name of ${site.legalName}.`,
          `A Flutterwave payment link that shows the business name ${site.legalName}.`,
          "Cryptocurrency, sent to our wallet address, if you prefer to pay that way.",
          "We send the account details, payment link or wallet address on WhatsApp once your order is confirmed.",
        ],
      },
      {
        heading: "Paying in our store",
        body: [
          "If you are paying in person at our store in Computer Village, Ikeja, you can also pay by card (POS) or transfer at the counter.",
        ],
      },
      {
        heading: "These are the only ways we accept payment",
        body: [
          `Unless you are in our physical store, we will only ever send you our Kuda account, a Flutterwave link in the name of ${site.legalName}, or our crypto wallet address. We will never ask you to pay into a personal account or any other bank.`,
          "Before you pay through a Flutterwave link, check that the business name shown is " + site.legalName + ".",
          "Crypto payments cannot be reversed. Copy the wallet address exactly as we send it, and confirm the coin and network with us before you send.",
          `If anyone asks you to pay any other way, do not pay. Confirm with us first on WhatsApp at ${site.whatsappDisplay}.`,
        ],
      },
      {
        heading: "Confirming your payment",
        body: [
          "Send your payment receipt on WhatsApp. We confirm payment, then prepare and ship your order.",
          "We process orders only after payment has been received.",
          "For items we source on request, we may ask for a deposit before we order the item and the balance before delivery. We confirm this on WhatsApp before you pay.",
        ],
      },
      {
        heading: "Prices",
        body: [
          "All prices are in Nigerian Naira (₦). Prices can change with exchange rates and supply, so we confirm the final price on WhatsApp before you pay.",
          "Once you have paid for a confirmed order, the price is locked in.",
        ],
      },
      {
        heading: "Receipts",
        body: ["We issue a receipt for every completed order. Ask us on WhatsApp if you need an invoice for your company."],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms & Conditions",
    summary: "The terms that apply when you shop with CERTO.",
    sections: [
      {
        heading: "About us",
        body: [
          `This website is run by ${site.legalName}, a business registered in Nigeria (business number ${site.businessNumber}), located at ${site.address}.`,
          "By using this website or placing an order, you agree to these terms.",
        ],
      },
      {
        heading: "Orders",
        body: [
          "Orders are placed on WhatsApp. An order is confirmed only when we have confirmed stock and price and received your payment.",
          "We may decline or cancel an order, for example if an item is out of stock or a price was shown in error. If you have already paid, we will refund you in full.",
        ],
      },
      {
        heading: "Sourcing requests",
        body: [
          "When you ask us to source an item, such as a home appliance, we confirm availability, price and the expected delivery time on WhatsApp.",
          "A sourcing order is confirmed when you accept our quote and pay, either in full or the deposit we ask for.",
          "If we cannot get the item within the time we agreed, you can choose to wait, pick an alternative, or get a full refund of what you paid.",
          "Installation, for example for an air conditioner, is not included in the item price. If you need it, ask us and we will quote it separately before you pay.",
        ],
      },
      {
        heading: "Product information",
        body: [
          "We work hard to keep product details, photos and prices accurate. Small differences in colour or packaging can happen. Images are for illustration.",
          "Brand names and trademarks belong to their owners. We are an independent retailer.",
        ],
      },
      {
        heading: "Delivery, returns and payment",
        body: [
          "Delivery, returns and payment are covered by our Shipping Policy, Refund & Returns Policy and Payment Policy, which form part of these terms.",
          "How we handle your personal information is covered by our Privacy Policy.",
        ],
      },
      {
        heading: "Use of products",
        body: [
          "You are responsible for using products safely and legally. Drone pilots must follow the rules of the Nigerian Civil Aviation Authority (NCAA) and any local restrictions.",
        ],
      },
      {
        heading: "Liability",
        body: [
          "To the extent the law allows, our liability for any order is limited to the amount you paid for it. Nothing in these terms limits your rights under Nigerian consumer protection law.",
        ],
      },
      {
        heading: "Changes and governing law",
        body: [
          "We may update these terms from time to time. The version on this page applies to orders placed after it is published.",
          "These terms are governed by the laws of the Federal Republic of Nigeria.",
        ],
      },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    summary: "What personal information we collect, why, and your rights over it.",
    sections: [
      {
        heading: "Who we are",
        body: [
          `${site.legalName} (business number ${site.businessNumber}), located at ${site.address}, is responsible for the personal information described here.`,
          "This policy explains how we handle your information under the Nigeria Data Protection Act 2023.",
        ],
      },
      {
        heading: "What we collect",
        body: [
          "Your name, phone or WhatsApp number and delivery address.",
          "Details of what you order or ask us to source, and our messages with you on WhatsApp, including photos or videos you send us, for example for a return.",
          "Payment receipts you send us, and for crypto payments, the wallet address you paid from. We never see or store your card details; card payments are handled by Flutterwave.",
          "This website does not use analytics, advertising or tracking cookies.",
        ],
      },
      {
        heading: "Why we use it",
        body: [
          "To confirm, prepare and deliver your order, confirm your payment, and send receipts or invoices.",
          "To handle returns, repairs and warranty claims.",
          "To meet our legal, tax and accounting obligations, and to prevent fraud.",
          "We only send you offers or updates if you have asked for them, and you can ask us to stop at any time.",
        ],
      },
      {
        heading: "Who we share it with",
        body: [
          "Delivery partners (FEZ Delivery, GIG Logistics or another courier you or we arrange) receive your name, phone number and delivery address.",
          "Payment providers (Flutterwave and Kuda) process your payment.",
          "We talk to you on WhatsApp, which is run by Meta.",
          "Brands or authorised service centres receive what they need when we make a warranty claim for you.",
          "Government authorities, where the law requires it.",
          "We never sell your personal information.",
        ],
      },
      {
        heading: "How long we keep it",
        body: [
          "We keep order and payment records for as long as tax and accounting law requires. Other information, such as photos sent for a return, is deleted once it is no longer needed.",
        ],
      },
      {
        heading: "Keeping it safe",
        body: [
          "Only our staff who need your information to serve you can see it, and we take reasonable steps to protect it from loss or misuse.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "You can ask us for a copy of your information, ask us to correct or delete it, or object to how we use it. Some records must be kept by law even if you ask us to delete them.",
          `To make a request, message us on WhatsApp at ${site.whatsappDisplay}.`,
          "If you are not happy with how we handled your information, you can complain to the Nigeria Data Protection Commission (NDPC).",
        ],
      },
      {
        heading: "Cookies",
        body: [
          "The website uses one strictly necessary cookie, only for our staff to sign in to the invoice tool. It is not used for customers and does not track you.",
        ],
      },
      {
        heading: "Changes",
        body: ["We may update this policy from time to time. The date at the top shows when it last changed."],
      },
    ],
  },
];

export function getPolicy(slug: string) {
  return policies.find((p) => p.slug === slug);
}
