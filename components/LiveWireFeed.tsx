"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { EconomicEvent } from "@/lib/types";
import VolatilityBadge from "@/components/VolatilityBadge";
import { ChevronDown, ArrowRight } from "lucide-react";

interface LiveWireFeedProps {
  initialEvents: EconomicEvent[];
}

const CATEGORIES = [
  "All Stories",
  "Central Banks",
  "US Inflation",
  "Labor Market",
  "Macro Activity",
  "Commodities & Metals",
];

export default function LiveWireFeed({ initialEvents }: LiveWireFeedProps) {
  const [selectedCategory, setSelectedCategory] = useState("All Stories");
  const [displayCount, setDisplayCount] = useState(7);

  const filtered = useMemo(() => {
    if (selectedCategory === "All Stories") return initialEvents;
    return initialEvents.filter(
      (e) => e.category?.toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [initialEvents, selectedCategory]);

  const visibleStories = filtered.slice(0, displayCount);
  const hasMore = displayCount < filtered.length;
  const leadStory = visibleStories[0];
  const gridStories = visibleStories.slice(1);

  return (
    <section aria-labelledby="wire-feed-heading" className="space-y-6">
      {/* Header & Category Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-rule pb-5">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 id="wire-feed-heading" className="font-serif text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
              Macroeconomic Briefings &amp; Market Reaction
            </h2>
            <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-medium bg-inset text-ink-secondary border border-rule tabular-nums">
              {filtered.length} reports
            </span>
          </div>
          <p className="text-sm text-ink-secondary">
            Verified central bank releases, inflation prints, and cross-asset desk notes.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Macro briefing category filter"
          className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  setDisplayCount(7);
                }}
                className={`px-3.5 py-2 min-h-[38px] rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-ink text-white font-semibold"
                    : "bg-surface text-ink-secondary hover:text-ink border border-rule hover:border-ink-muted"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty State */}
      {visibleStories.length === 0 ? (
        <div className="rounded-xl border border-rule bg-surface p-10 text-center space-y-3">
          <p className="text-sm text-ink-secondary">
            No briefings found under <strong className="text-ink">{selectedCategory}</strong>.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory("All Stories")}
            className="px-4 py-2 rounded-lg bg-ink text-white text-xs font-semibold hover:bg-accent transition-colors"
          >
            Reset category filter
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Featured Horizontal Digest Row */}
          {leadStory && (
            <Link
              href={`/news/${leadStory.slug}`}
              className="rounded-xl border border-rule bg-surface overflow-hidden grid grid-cols-1 md:grid-cols-12 group hover:border-ink-muted transition-colors"
            >
              <div className="md:col-span-5 relative h-56 md:h-auto min-h-[220px] bg-ink overflow-hidden">
                <Image
                  src={
                    leadStory.imageUrl ||
                    "https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=900&q=80"
                  }
                  alt={leadStory.title}
                  fill
                  className="object-cover opacity-90 group-hover:opacity-95 transition-opacity duration-300"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="px-2.5 py-0.5 rounded text-xs font-medium bg-surface text-ink border border-rule">
                    {leadStory.category || "Macro"}
                  </span>
                  <span className="px-2 py-0.5 rounded text-xs font-mono font-semibold bg-ink text-white">
                    {leadStory.currency}
                  </span>
                </div>
              </div>

              <div className="md:col-span-7 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono text-ink-muted tabular-nums">
                      {leadStory.time} / {leadStory.readTime || "3 min read"}
                    </span>
                    <VolatilityBadge level={leadStory.volatilityRisk} />
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ink group-hover:text-accent transition-colors leading-snug">
                    {leadStory.title}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed line-clamp-3">
                    {leadStory.summaryWhatHappened}
                  </p>
                </div>

                <div className="pt-4 border-t border-rule flex items-center justify-between text-xs">
                  <span className="font-mono text-ink-secondary tabular-nums">
                    Forecast: <strong className="text-ink">{leadStory.forecast}</strong>
                  </span>
                  <span className="font-semibold text-accent inline-flex items-center gap-1">
                    Read briefing
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          )}

          {/* Supporting Editorial Grid (3 columns for comfortable reading width) */}
          {gridStories.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gridStories.map((story) => (
                <Link
                  key={story.id}
                  href={`/news/${story.slug}`}
                  className="rounded-xl border border-rule bg-surface overflow-hidden flex flex-col justify-between hover:border-ink-muted transition-colors group"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                      <Image
                        src={
                          story.imageUrl ||
                          "https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=800&q=80"
                        }
                        alt={story.title}
                        fill
                        className="object-cover opacity-90 group-hover:opacity-95 transition-opacity duration-300"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded text-xs font-medium bg-surface text-ink border border-rule">
                          {story.category || "Macro"}
                        </span>
                        <span className="px-2 py-0.5 rounded text-xs font-mono font-semibold bg-ink text-white">
                          {story.currency}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 space-y-2">
                      <div className="text-xs font-mono text-ink-muted tabular-nums">
                        {story.time} / {story.readTime || "3 min read"}
                      </div>
                      <h3 className="font-serif text-lg font-semibold text-ink group-hover:text-accent transition-colors leading-snug line-clamp-2">
                        {story.title}
                      </h3>
                      <p className="text-xs text-ink-secondary line-clamp-3 leading-relaxed">
                        {story.summaryWhatHappened}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-rule bg-inset/40 flex items-center justify-between text-xs">
                    <span className="font-mono text-ink-secondary tabular-nums">
                      Frc: <strong className="text-ink">{story.forecast}</strong>
                    </span>
                    <VolatilityBadge level={story.volatilityRisk} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Load More */}
      {hasMore && (
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => setDisplayCount((prev) => prev + 6)}
            className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-surface hover:bg-inset border border-rule hover:border-ink-muted text-ink font-semibold text-xs transition-colors"
          >
            <span>Load more briefings ({filtered.length - displayCount} remaining)</span>
            <ChevronDown className="w-4 h-4 text-ink-secondary" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
