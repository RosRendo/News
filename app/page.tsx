import Image from "next/image";
import Link from "next/link";
import { getAllEvents, cacheRuntimeEvents } from "@/lib/newsStore";
import { PAIR_BIASES, getEventAssetImpacts } from "@/lib/newsData";
import { buildLiveDailyBriefing, fetchLiveQuotes } from "@/lib/liveMarketService";
import { computeDynamicPairBias } from "@/lib/pivotCalculator";
import VolatilityBadge from "@/components/VolatilityBadge";
import BiasMeter from "@/components/BiasMeter";
import LiveMarketRadar from "@/components/LiveMarketRadar";
import LiveRssWireList from "@/components/LiveRssWireList";
import SentimentTrapRadar from "@/components/SentimentTrapRadar";
import LiveWireFeed from "@/components/LiveWireFeed";
import AdSlot from "@/components/AdSlot";
import { Activity, Clock, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [liveBriefing, quoteResult] = await Promise.all([
    buildLiveDailyBriefing().catch(() => null),
    fetchLiveQuotes().catch(() => null),
  ]);

  if (liveBriefing) {
    cacheRuntimeEvents([liveBriefing]);
  }

  const allEvents = getAllEvents();
  const featured = liveBriefing || allEvents[0] || {
    id: "lead-fallback",
    slug: "us-core-cpi-inflation",
    title: "Global Macro Briefing",
    summaryWhatHappened: "Daily macro market analysis.",
    forecast: "Consolidation",
    actual: "Active",
    surpriseDeviation: 0.1,
    time: "Live",
    category: "Macro",
    readTime: "3 min read",
    volatilityRisk: "ELEVATED" as const,
    whyMarketMoved: "Global yields shifting.",
    assetReactions: { usd: "BULLISH" as const, gold: "BEARISH" as const, equities: "NEUTRAL" as const },
  };

  const editorialStories = allEvents.filter((e) => e.slug !== featured.slug);

  const initialBiases = quoteResult?.quotes
    ? PAIR_BIASES.map((b) => {
        const q = quoteResult.quotes[b.pair.toUpperCase()];
        return q ? computeDynamicPairBias(b, q) : b;
      })
    : PAIR_BIASES;

  const goldQuote = quoteResult?.quotes?.XAUUSD;
  const dxyQuote = quoteResult?.quotes?.DXY;
  const yieldQuote = quoteResult?.quotes?.US10Y;
  const quotesAreLive = Boolean(quoteResult?.isLive);

  return (
    <div className="space-y-14">
      {/* ── 1. BROADSHEET LEAD STORY + DEALING DESK RAIL ── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Lead Story (8 cols) */}
        <article className="lg:col-span-8 rounded-xl border border-rule bg-surface overflow-hidden">
          <Link href={`/news/${featured.slug}`} className="block group">
            <div className="relative h-72 sm:h-[420px] w-full overflow-hidden bg-ink">
              <Image
                src={
                  featured.imageUrl ||
                  "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1400&q=80"
                }
                alt={featured.title}
                fill
                priority
                className="object-cover object-center opacity-90 group-hover:opacity-95 transition-opacity duration-300"
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14171F] via-[#14171F]/70 to-transparent" />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#B91C1C] text-white">
                    {liveBriefing ? "Live desk wire" : "Lead dispatch"}
                  </span>
                  <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-surface text-ink border border-rule">
                    {featured.category || "Macro"}
                  </span>
                </div>
                <VolatilityBadge level={featured.volatilityRisk} />
              </div>

              <div className="absolute bottom-5 left-5 right-5 space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-200 font-mono tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {featured.time}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span>{featured.readTime || "3 min read"}</span>
                </div>
                <h1 className="font-serif text-2xl sm:text-4xl font-medium text-white tracking-tight leading-[1.15] group-hover:text-blue-200 transition-colors">
                  {featured.title}
                </h1>
              </div>
            </div>

            {/* Structured Release Figures */}
            <div className="border-t border-rule bg-inset/60 grid grid-cols-3 divide-x divide-rule text-center">
              <div className="py-3.5 px-3">
                <span className="text-xs text-ink-muted block">
                  {liveBriefing ? "DXY benchmark" : "Consensus forecast"}
                </span>
                <span className="text-base sm:text-lg font-mono font-bold text-ink tabular-nums mt-0.5 block">
                  {featured.forecast}
                </span>
              </div>
              <div className="py-3.5 px-3">
                <span className="text-xs text-ink-muted block">
                  {liveBriefing ? "Spot reference" : "Actual release"}
                </span>
                <span className="text-base sm:text-lg font-mono font-bold text-[#B91C1C] tabular-nums mt-0.5 block">
                  {featured.actual || "Pending"}
                </span>
              </div>
              <div className="py-3.5 px-3">
                <span className="text-xs text-ink-muted block">
                  {liveBriefing ? "Session move" : "Surprise deviation"}
                </span>
                <span className="text-base sm:text-lg font-mono font-bold text-[#92400E] tabular-nums mt-0.5 block">
                  {featured.surpriseDeviation !== undefined
                    ? `${featured.surpriseDeviation > 0 ? "+" : ""}${featured.surpriseDeviation}%`
                    : "In-line"}
                </span>
              </div>
            </div>

            {/* 3-Column Broadsheet Decoder */}
            <div className="p-6 sm:p-7 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-rule">
                <div className="md:pr-6 space-y-1.5">
                  <h2 className="text-xs font-bold text-ink">1. What happened</h2>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {featured.summaryWhatHappened}
                  </p>
                </div>

                <div className="md:px-6 space-y-1.5">
                  <h2 className="text-xs font-bold text-ink">2. Why yields moved</h2>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {featured.whyMarketMoved}
                  </p>
                </div>

                <div className="md:pl-6 space-y-2">
                  <h2 className="text-xs font-bold text-ink">3. Cross-asset bias</h2>
                  <div className="space-y-2">
                    {getEventAssetImpacts(featured).map((imp, idx) => (
                      <div key={idx} className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-ink-secondary font-medium">{imp.asset}</span>
                        <BiasMeter bias={imp.bias} confidencePct={imp.confidencePct || 80} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-rule flex items-center justify-between text-sm">
                <span className="font-semibold text-accent group-hover:text-accent-hover inline-flex items-center gap-1.5 transition-colors">
                  <span>Read full intelligence brief &amp; pivot levels</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
                <span className="text-xs font-mono text-ink-muted hidden sm:inline">
                  {quotesAreLive ? "Live Desk Report" : "Desk Report"}
                </span>
              </div>
            </div>
          </Link>
        </article>

        {/* Right Dealing Desk Rail (4 cols) */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Volatility Regime Summary */}
          <div className="rounded-xl border border-rule bg-surface p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#B91C1C]" aria-hidden="true" />
                <h2 className="text-sm font-bold text-ink">Volatility Regime</h2>
              </div>
              <span className="text-xs font-semibold text-[#B91C1C] bg-[#FEF2F2] px-2 py-0.5 rounded border border-red-200">
                {featured.volatilityRisk === "EXTREME" ? "High" : "Elevated"}
              </span>
            </div>
            <div className="w-full bg-inset rounded-full h-1.5 overflow-hidden grid grid-cols-4 gap-0.5">
              <div className="bg-[#0F766E] h-full" />
              <div className="bg-amber-500 h-full" />
              <div className="bg-orange-600 h-full" />
              <div className="bg-[#B91C1C] h-full" />
            </div>
            <p className="text-xs text-ink-secondary leading-relaxed tabular-nums">
              {quotesAreLive && goldQuote && dxyQuote && yieldQuote
                ? `Live benchmarks: Gold at ${goldQuote.price} (${goldQuote.change}), DXY at ${dxyQuote.price} (${dxyQuote.change}), US 10Y yield at ${yieldQuote.price}.`
                : "Macro spreads remain sensitive to rate expectations and sovereign yield shifts across the 2-Year and 10-Year curve."}
            </p>
          </div>

          <LiveMarketRadar
            initialBiases={initialBiases}
            initialIsLive={quotesAreLive}
            initialTimestamp={quoteResult?.updatedAt}
          />

          <LiveRssWireList />
        </aside>
      </section>

      {/* ── MONETIZATION / PROP-FIRM GUARD SLOT ── */}
      <AdSlot />

      {/* ── 2. CROWD SENTIMENT & CONTRARIAN TRAP LEDGER ── */}
      <SentimentTrapRadar />

      {/* ── 3. MACROECONOMIC BRIEFINGS ARCHIVE ── */}
      <LiveWireFeed initialEvents={editorialStories} />
    </div>
  );
}
