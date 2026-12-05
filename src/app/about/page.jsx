import Image from "next/image";
import PageHeader from "@/components/layout/PageHeader";
import StoryPillars from "@/components/sections/StoryPillars";
import { storyIntro } from "@/data/story";
import { LinkButton } from "@/components/ui/Button";
import { store } from "@/data/catalog";
import FssaiBadge from "@/components/ui/FssaiBadge";
import { brands } from "@/lib/catalog";

export const metadata = {
  title: "About HV Nutrition",
  description: `${store.legalName} (HV Nutrition) — sports nutrition from ${store.city}: our own whey, trusted brands and imported raw whey & creatine in bulk. Pan India delivery. FSSAI Reg. No. ${store.fssai.number}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        lines={["Our Story"]}
        description="Sports nutrition with its own whey, imported raw material and Pan India delivery — retail and wholesale."
        crumbs={[{ label: "About" }]}
      />

      <section className="shell grid gap-12 pb-24 md:grid-cols-12" aria-labelledby="founder">
        <div className="grain relative aspect-[4/5] overflow-hidden border border-line bg-graphite md:col-span-5">
          <Image
            src="/assets/wholesale/warehouse.png"
            alt="Pallets of HV Nutrition 25 kg whey protein sacks in a warehouse"
            fill
            sizes="(min-width:768px) 40vw, 100vw"
            className="object-cover object-[58%_center]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
          <span className="eyebrow absolute bottom-4 left-4 text-[#f3f2ed]/80">Bulk stock · 25 kg sacks</span>
        </div>
        <div className="flex flex-col gap-8 md:col-span-6 md:col-start-7">
          <h2 id="founder" className="display text-6xl md:text-7xl">
            {store.name}
            <span className="mt-2 block text-2xl text-mute">Sports nutrition · Retail &amp; wholesale</span>
          </h2>
          <div className="flex flex-col gap-4 text-[1.02rem] leading-relaxed text-soft/85">
            {storyIntro.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <p>
              HV Nutrition is the trading name of {store.legalName}, from {store.city}. We’re dedicated to helping people reach
              their health and fitness goals.
            </p>
            <p>
              We provide genuine supplements and guidance to support muscle growth, performance, recovery and overall wellness —
              so every customer can train harder, recover well and reach their potential.
            </p>
          </div>
          <FssaiBadge />
        </div>
      </section>

      <section className="border-t border-line py-20" aria-labelledby="how">
        <div className="shell flex flex-col gap-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 id="how" className="display text-6xl md:text-7xl">How we work</h2>
            <p className="max-w-sm text-sm text-mute">From imported raw material to your door — the four things that make HV Nutrition what it is.</p>
          </div>
          <StoryPillars className="lg:grid-cols-4" />
        </div>
      </section>

      <section className="border-t border-line bg-charcoal py-20" aria-labelledby="shelf">
        <div className="shell grid gap-10 md:grid-cols-12">
          <h2 id="shelf" className="display text-6xl md:col-span-4 md:text-7xl">On our shelf</h2>
          <ul className="md:col-span-8">
            {brands.map((b) => (
              <li key={b.slug} className="grid gap-2 border-b border-line py-6 md:grid-cols-[220px_1fr]">
                <span className="display text-4xl">{b.name}</span>
                <span className="text-sm leading-relaxed text-soft/75">{b.description}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell flex flex-col items-start gap-6 py-24" aria-labelledby="values">
        <h2 id="values" className="eyebrow text-mute">What we stand for</h2>
        <p className="display max-w-5xl text-5xl md:text-7xl">Honest products. Straight answers. Nothing we wouldn’t use ourselves.</p>
        <div className="flex flex-col gap-3 xs:flex-row">
          <LinkButton href="/shop">Visit the shop</LinkButton>
          <LinkButton href="/wholesale" variant="ghost">Buy wholesale</LinkButton>
        </div>
      </section>
    </>
  );
}
