import Link from "next/link";
import { ArrowUpRight, Boxes, Globe2, Truck, Award } from "lucide-react";
import { storyPillars } from "@/data/story";
import { Flag, sources } from "@/components/ui/SourceFlags";

const icons = { sourcing: Globe2, house: Award, wholesale: Boxes, delivery: Truck };

/** The four facts behind "Our story", as a 2×2 grid of cards. */
export default function StoryPillars({ className = "", cardClassName = "" }) {
  return (
    <ul className={`grid gap-px border border-line bg-line sm:grid-cols-2 ${className}`}>
      {storyPillars.map((p, i) => {
        const Icon = icons[p.key];
        return (
          <li key={p.key} className={`group flex flex-col gap-4 bg-obsidian p-6 transition-colors hover:bg-graphite md:p-7 ${cardClassName}`}>
            <div className="flex items-center justify-between">
              <span className="grid size-10 place-items-center border border-line text-lime transition-colors group-hover:border-lime">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="font-mono text-xs text-mute">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="display text-3xl leading-none">{p.title}</h3>
            <p className="text-[0.92rem] leading-relaxed text-soft/80">{p.text}</p>
            {p.flags && (
              <div className="mt-auto flex gap-2" aria-label="USA, New Zealand, Germany">
                {sources.map((s) => (
                  <Flag key={s.code} code={s.code} className="h-5 w-[1.875rem]" />
                ))}
              </div>
            )}
            {p.href && (
              <Link
                href={p.href}
                className="mt-auto inline-flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-warm transition-colors hover:text-lime"
              >
                {p.cta} <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
