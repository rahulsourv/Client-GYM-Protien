"use client";

import { useRef } from "react";
import { ShieldCheck } from "lucide-react";
import { useGSAP } from "@/lib/gsap";
import { batchReveal, setupReveals } from "@/components/motion/reveal";
import Lines from "@/components/motion/Lines";
import { LinkButton } from "@/components/ui/Button";
import StoryPillars from "@/components/sections/StoryPillars";
import { store } from "@/data/catalog";
import { storyIntro } from "@/data/story";

/** 08 — Our story: what HV Nutrition is and how it works, in four facts. */
export default function Founder() {
  const root = useRef(null);

  useGSAP(
    () => {
      setupReveals();
      batchReveal(".story-card");
    },
    { scope: root }
  );

  return (
    <section ref={root} aria-labelledby="story-title" className="relative border-t border-line bg-charcoal py-14 md:py-28">
      <div className="shell grid w-full grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col lg:col-span-5">
          <span className="eyebrow text-mute">(07) Our story</span>
          <Lines
            as="h2"
            id="story-title"
            className="display mt-5 text-[14vw] md:text-7xl lg:text-[clamp(3.5rem,5.4vw,6.5rem)]"
            lines={["Built on", <span key="n" className="text-lime">genuine whey.</span>]}
          />
          <div data-reveal="fade" className="mt-6 flex max-w-lg flex-col gap-4 text-[1.02rem] leading-relaxed text-warm/75">
            {storyIntro.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>

          <div data-reveal="fade" className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-stretch">
            <LinkButton href="/about" className="sm:flex-1">
              Read our story
            </LinkButton>
            <LinkButton href={store.fssai.pdf} target="_blank" rel="noopener noreferrer" variant="ghost" arrow={false} className="sm:flex-1">
              <span className="flex items-center gap-2">
                <ShieldCheck className="size-4" aria-hidden /> FSSAI certificate
              </span>
            </LinkButton>
          </div>
          <p data-reveal="fade" className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-mute">
            FSSAI Reg. No. <span className="text-warm">{store.fssai.number}</span> · valid until {store.fssai.validUntil}
          </p>
        </div>

        <div className="lg:col-span-7 lg:self-center">
          <StoryPillars cardClassName="story-card" />
        </div>
      </div>
    </section>
  );
}
