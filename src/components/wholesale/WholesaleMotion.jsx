"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { batchReveal, setupReveals } from "@/components/motion/reveal";

/**
 * Scroll motion for the /wholesale page, built on the site's shared reveal helpers:
 *  - data-reveal="lines|fade|clip|rule"   standard reveals (see motion/reveal.js)
 *  - .ws-stagger                         cards that rise in as a group
 *  - [data-parallax="0.15"]              image drifts while its frame scrolls past
 *  - [data-count="25"]                   number counts up when it enters
 * Everything is skipped for visitors who prefer reduced motion.
 */
export default function WholesaleMotion({ children }) {
  const root = useRef(null);

  useGSAP(
    () => {
      setupReveals();
      if (prefersReducedMotion()) return;
      batchReveal(".ws-stagger");

      gsap.utils.toArray("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax) || 0.12;
        gsap.fromTo(
          el,
          { yPercent: -amount * 100, scale: 1 + amount * 1.6 },
          {
            yPercent: amount * 100,
            scale: 1 + amount * 0.6,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });

      gsap.utils.toArray("[data-count]").forEach((el) => {
        const n = { v: 0 };
        gsap.to(n, {
          v: Number(el.dataset.count),
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = Math.round(n.v)),
        });
      });
    },
    { scope: root }
  );

  return <div ref={root}>{children}</div>;
}
