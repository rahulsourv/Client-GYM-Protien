"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import { setupReveals } from "@/components/motion/reveal";
import Lines from "@/components/motion/Lines";
import { Mail, Phone, Truck } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { store } from "@/data/catalog";
import FssaiBadge from "@/components/ui/FssaiBadge";
import SourceFlags from "@/components/ui/SourceFlags";

const link = "text-warm underline decoration-lime underline-offset-4 transition-colors hover:text-lime";
const buyHref = `mailto:${store.email}?subject=${encodeURIComponent("Order enquiry")}&body=${encodeURIComponent(
  "Hi HV Nutrition,\n\nI'd like to buy:\nProduct:\nQuantity:\n\nName:\nPhone:\nDelivery address (city, PIN):\n"
)}`;

/** 09 — Trust. Straight answers to what people ask before they buy. */
const rows = [
  {
    k: "FSSAI registered",
    v: `${store.legalName} is registered with the Food Safety and Standards Authority of India as a food retailer.`,
    extra: <FssaiBadge className="w-full max-w-xl" />,
  },
  {
    k: "Shipping",
    v: "We deliver Pan India — order from anywhere in the country and we’ll ship it to your door.",
    extra: (
      <span className="inline-flex items-center gap-2 bg-lime px-3 py-1.5 font-mono text-[0.7rem] font-bold uppercase tracking-[0.14em] text-ink">
        <Truck className="size-4" aria-hidden /> Pan India delivery
      </span>
    ),
  },
  {
    k: "Talk to a person",
    v: "A real team on the other end — reach us directly.",
    extra: (
      <div className="grid w-full max-w-xl gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <ContactTile icon={Phone} label={store.phoneLabel} value={store.phone} href={store.phoneHref} />
        <ContactTile icon={Mail} label="Email" value={store.email} href={`mailto:${store.email}`} />
      </div>
    ),
  },
  {
    k: "Product sourcing",
    v: "Only imported raw material goes into what we sell — no Chinese product, ever.",
    extra: <SourceFlags />,
  },
  {
    k: "How to buy",
    v: (
      <>
        Email to buy. We don’t take payments online — every product shows its price, so just email us the product and quantity at{" "}
        <a href={buyHref} className={`break-all ${link}`}>{store.email}</a> and we’ll confirm your order.
      </>
    ),
    extra: (
      <LinkButton href={buyHref} arrow>
        Email to buy
      </LinkButton>
    ),
  },
];

function ContactTile({ icon: Icon, label, value, href }) {
  return (
    <a href={href} className="group flex flex-col gap-2 bg-obsidian p-5 transition-colors hover:bg-graphite">
      <span className="eyebrow flex items-center gap-2 text-mute">
        <Icon className="size-4 text-lime" aria-hidden /> {label}
      </span>
      <span className={`text-[1.05rem] text-warm transition-colors group-hover:text-lime ${value.includes("@") ? "break-all" : "whitespace-nowrap"}`}>{value}</span>
    </a>
  );
}

export default function Trust() {
  const root = useRef(null);
  useGSAP(() => setupReveals(), { scope: root });
  return (
    <section ref={root} aria-labelledby="trust-title" className="bg-obsidian py-10 md:py-36">
      <div className="shell grid gap-6 md:gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <span className="eyebrow text-mute">(06) Shopping with us</span>
            <Lines as="h2" id="trust-title" className="display mt-4 text-[15vw] md:text-[10vw] lg:text-[6vw]" lines={["Straight", "answers."]} />
          </div>
        </div>
        <dl className="lg:col-span-8">
          {rows.map((r, i) => (
            <div key={r.k} className="relative grid gap-3 py-6 md:py-8 md:grid-cols-[80px_200px_1fr] md:gap-6">
              <span data-reveal="rule" aria-hidden className="absolute inset-x-0 top-0 h-px bg-line" />
              <span className="font-mono text-xs text-mute">{String(i + 1).padStart(2, "0")}</span>
              <dt className="display text-3xl">{r.k}</dt>
              <dd data-reveal="fade" className="flex flex-col items-start gap-3 text-[1rem] leading-relaxed text-soft/85">
                <span>{r.v}</span>
                {r.note && <span className="text-xs text-mute">{r.note}</span>}
                {r.extra}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
