import type { Metadata } from "next";
import Link from "next/link";
import { MACRO_GUIDES } from "@/lib/guidesData";
import AdSlot from "@/components/AdSlot";
import { ArrowRight, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Macro & Prop-Firm Trading Guides | MacroPulse Wire",
  description:
    "Evergreen guides on how US CPI moves Spot Gold (XAUUSD), trading NFP safely on prop firms, central bank rate differentials, and avoiding retail liquidity traps.",
};

export default function GuidesIndexPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <header className="space-y-3 border-b border-rule pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-ink-secondary">
          <BookOpen className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
          <span>MacroPulse Desk Playbooks</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
          Macroeconomic &amp; News Trading Guides
        </h1>
        <p className="text-sm sm:text-base text-ink-secondary max-w-2xl leading-relaxed">
          Practical frameworks explaining how inflation data, jobs reports, central bank policy, and crowd positioning translate into real market moves across Gold, FX, and indices.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MACRO_GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="rounded-xl border border-rule bg-surface p-6 flex flex-col justify-between space-y-5 hover:border-ink-muted transition-colors group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded bg-inset border border-rule font-medium text-ink-secondary">
                  {guide.category}
                </span>
                <span className="font-mono text-ink-muted">{guide.readTime}</span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink group-hover:text-accent transition-colors leading-snug">
                {guide.title}
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {guide.summary}
              </p>
            </div>

            <div className="pt-4 border-t border-rule flex items-center justify-between text-xs">
              <div className="flex flex-wrap gap-1.5 font-mono">
                {guide.relatedPairs.slice(0, 3).map((pair) => (
                  <span
                    key={pair}
                    className="px-2 py-0.5 rounded bg-inset text-ink-secondary border border-rule"
                  >
                    {pair}
                  </span>
                ))}
              </div>
              <span className="font-semibold text-accent inline-flex items-center gap-1 shrink-0">
                <span>Read guide</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <AdSlot />
    </div>
  );
}
