import Image from "next/image";
import PageHeader from "@/components/layout/PageHeader";
import Lines from "@/components/motion/Lines";
import SourceFlags from "@/components/ui/SourceFlags";
import WholesaleMotion from "@/components/wholesale/WholesaleMotion";
import WholesaleEnquiry from "@/components/wholesale/WholesaleEnquiry";
import { wholesale, wholesaleImages, wholesaleOperations, wholesaleProducts, wholesalePromises } from "@/data/wholesale";

export const metadata = {
  title: "Wholesale — Bulk Whey & Creapure Creatine",
  description: `Wholesale raw whey protein (concentrate, isolate, hydrolyzed) imported from the USA & New Zealand, and German Creapure® creatine. Minimum order ${wholesale.minOrderKg} kg. No Chinese product.`,
  alternates: { canonical: "/wholesale" },
};

const ticker = ["Imported from the USA", "New Zealand whey", "German Creapure®", "Min. 25 kg", "No Chinese product", "Raw bulk powder"];

export default function WholesalePage() {
  return (
    <>
      <PageHeader
        eyebrow="Wholesale · Bulk supply"
        lines={["Bulk. Raw.", "Imported."]}
        description={`Raw whey from the USA & New Zealand and German Creapure® creatine — supplied in bulk from ${wholesale.minOrderKg} kg. No Chinese product, ever.`}
        crumbs={[{ label: "Wholesale" }]}
        meta={
          <div className="flex flex-wrap gap-2 md:justify-end">
            <span className="bg-lime px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-ink">
              Min. {wholesale.minOrderKg} kg
            </span>
            <span className="border border-line px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-warm">
              No Chinese product
            </span>
          </div>
        }
      />

      <WholesaleMotion>
      {/* Warehouse banner */}
      <section className="shell pb-12 md:pb-16" aria-label="Bulk stock">
        <div data-reveal="clip" className="grain relative aspect-[4/3] overflow-hidden border border-line bg-graphite sm:aspect-[16/9] lg:aspect-[21/9]">
          <Image
            src={wholesaleImages.hero.src}
            alt={wholesaleImages.hero.alt}
            fill
            priority
            sizes="(min-width:1024px) 95vw, 100vw"
            className="object-cover object-[70%_center]"
            data-parallax="0.08"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5 md:p-8">
            <Lines as="p" delay="0.5" className="display text-4xl text-[#f3f2ed] md:text-6xl" lines={["25 kg sacks.", "Pallet-ready."]} lineClassName="sm:inline-block sm:pr-3" />
            <p data-reveal="fade" data-reveal-delay="0.7" className="font-mono text-xs uppercase tracking-widest text-[#f3f2ed]/75">USA · New Zealand · Germany</p>
          </div>
        </div>
      </section>

      {/* Promises strip */}
      <section className="border-y border-line bg-charcoal" aria-label="Wholesale terms">
        <ul className="shell grid sm:grid-cols-2 lg:grid-cols-4">
          {wholesalePromises.map((p, i) => (
            <li key={p.k} className="ws-stagger flex flex-col gap-3 border-line py-8 max-lg:border-b sm:pr-6 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0">
              <span className="font-mono text-xs text-mute">{String(i + 1).padStart(2, "0")}</span>
              <span className="display text-3xl md:text-4xl">
                {p.k.includes(String(wholesale.minOrderKg)) ? (
                  <>
                    {p.k.split(String(wholesale.minOrderKg))[0]}
                    <span data-count={wholesale.minOrderKg} className="tabular-nums">{wholesale.minOrderKg}</span>
                    {p.k.split(String(wholesale.minOrderKg))[1]}
                  </>
                ) : (
                  p.k
                )}
              </span>
              <span className="text-sm leading-relaxed text-soft/75">{p.v}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Ticker */}
      <div className="ws-marquee-wrap overflow-hidden border-b border-line bg-lime py-4 text-ink">
        <p className="sr-only">{ticker.join(" · ")}</p>
        <div aria-hidden className="ws-marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0">
              {[...ticker, ...ticker].map((t, i) => (
                <li key={i} className="display flex items-center gap-6 pr-6 text-2xl md:text-3xl">
                  {t}
                  <span className="size-2 rotate-45 bg-ink" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Products */}
      <section className="shell py-20 md:py-28" aria-labelledby="ws-products">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <Lines as="h2" id="ws-products" className="display text-6xl md:text-8xl" lines={["What we", "supply"]} />
          <p data-reveal="fade" className="max-w-sm text-sm text-mute">{wholesale.form}. Pricing depends on grade, volume and delivery — ask for a quote.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {wholesaleProducts.map((p) => (
            <article key={p.id} className="ws-stagger group/card grain relative flex transition-colors duration-500 hover:border-lime/40 flex-col gap-8 overflow-hidden border border-line bg-graphite p-6 md:p-10">
              {p.image && (
                <div className="relative -mx-6 -mt-6 aspect-[4/3] overflow-hidden border-b border-line bg-[radial-gradient(ellipse_at_center,var(--color-charcoal),var(--color-graphite)_70%)] md:-mx-10 md:-mt-10">
                  <div aria-hidden className="ws-glow absolute left-1/2 top-1/2 size-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/25 blur-3xl" />
                  <div className="ws-float absolute inset-0" style={{ animationDelay: p.id === "creatine" ? "-3s" : "0s" }}>
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    fill
                    sizes="(min-width:1024px) 45vw, 100vw"
                    className="object-contain p-[6%] drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover/card:scale-[1.05]"
                  />
                  </div>
                </div>
              )}
              <div>
                <p className="eyebrow text-lime">{p.origin}</p>
                <h3 className="display mt-3 text-5xl md:text-7xl">{p.name}</h3>
                <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-soft/80">{p.blurb}</p>
              </div>

              <ul className="border-t border-line">
                {p.grades.map((g) => (
                  <li key={g.name} className="group/row relative flex items-baseline justify-between gap-4 border-b border-line py-4">
                    <span aria-hidden className="absolute inset-x-0 bottom-[-1px] h-px origin-left scale-x-0 bg-lime transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/row:scale-x-100" />
                    <span className="text-lg text-warm transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/row:translate-x-2">{g.name}</span>
                    <span className="font-mono text-xs uppercase tracking-widest text-mute">{g.tag}</span>
                  </li>
                ))}
              </ul>

              {p.specs && (
                <div className="flex flex-col gap-3">
                  <p className="eyebrow text-mute">Grades available</p>
                  <div className="flex flex-wrap gap-2">
                    {p.specs.map((s) => (
                      <span key={s} className="border border-line px-4 py-2 font-mono text-sm text-warm transition-colors duration-300 hover:border-lime hover:bg-lime hover:text-ink">{s}</span>
                    ))}
                  </div>
                </div>
              )}

              <p className="mt-auto font-mono text-xs uppercase tracking-widest text-mute">
                MOQ {wholesale.minOrderKg} kg · Raw bulk
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Locations */}
      <section className="border-t border-line bg-charcoal py-20" aria-labelledby="ws-locations">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="flex flex-col gap-8 md:col-span-4">
            <div>
              <p className="eyebrow text-mute">Supply chain</p>
              <Lines as="h2" id="ws-locations" className="display mt-4 text-6xl md:text-7xl" lines={["Where we", "operate"]} />
            </div>
            <p data-reveal="fade" className="max-w-sm text-[0.95rem] leading-relaxed text-soft/80">
              Imported raw material comes into our {wholesale.supplier.city} production house, is packed into bulk sacks and ships
              out across India.
            </p>
            <div data-reveal="clip" className="grain relative aspect-[4/3] overflow-hidden border border-line bg-graphite">
              <Image
                src={wholesaleImages.production.src}
                alt={wholesaleImages.production.alt}
                fill
                sizes="(min-width:768px) 33vw, 100vw"
                className="object-cover"
                data-parallax="0.1"
              />
            </div>
          </div>
          <div className="flex flex-col md:col-span-8">
            {/* Route: source → Gujarat → India */}
            <div className="ws-stagger mb-6 flex items-center gap-3 border border-line bg-obsidian/60 px-4 py-4 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-warm sm:gap-4 sm:px-6">
              <span>USA · NZ · DE</span>
              <span aria-hidden className="relative h-px flex-1 bg-line">
                <span data-reveal="rule" className="absolute inset-0 bg-lime" />
              </span>
              <span className="bg-lime px-2 py-1 font-bold text-ink">{wholesale.supplier.city}</span>
              <span aria-hidden className="relative h-px flex-1 bg-line">
                <span data-reveal="rule" data-reveal-delay="0.4" className="absolute inset-0 bg-lime" />
              </span>
              <span>Pan India</span>
            </div>

            <ol className="border-t border-line">
              {wholesaleOperations.map((o, i) => (
                <li key={o.label} className="ws-stagger grid gap-3 border-b border-line py-6 md:grid-cols-[56px_200px_1fr] md:gap-6 md:py-8">
                  <span className="font-mono text-xs text-mute">{String(i + 1).padStart(2, "0")}</span>
                  <div className="flex flex-col gap-2">
                    <span className="eyebrow text-mute">{o.label}</span>
                    <span className={`display text-3xl md:text-4xl ${o.label === "Supplier" ? "text-lime" : ""}`}>{o.value}</span>
                  </div>
                  <div className="flex flex-col items-start gap-3">
                    <p className="text-[0.95rem] leading-relaxed text-soft/80">{o.text}</p>
                    {o.flags && <SourceFlags />}
                    {o.tags.length > 0 && (
                    <ul className="flex flex-wrap gap-2">
                      {o.tags.map((t) => (
                        <li key={t} className="border border-line px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-warm">
                          {t}
                        </li>
                      ))}
                    </ul>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section className="shell grid gap-12 py-20 md:grid-cols-12 md:py-28" aria-labelledby="ws-enquire">
        <div className="flex flex-col gap-6 md:col-span-5">
          <p className="eyebrow text-mute">Get a quote</p>
          <Lines as="h2" id="ws-enquire" className="display text-6xl md:text-8xl" lines={["Bulk", "enquiry"]} />
          <p className="max-w-sm text-[0.95rem] leading-relaxed text-soft/80">
            Tell us the grade and quantity you need. We’ll reply with current pricing, availability and delivery to your city.
          </p>
        </div>
        <div className="md:col-span-7">
          <div data-reveal="fade" data-reveal-delay="0.15">
            <WholesaleEnquiry />
          </div>
        </div>
      </section>
      </WholesaleMotion>
    </>
  );
}
