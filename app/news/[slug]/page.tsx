import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllEvents, getEventBySlug, cacheRuntimeEvents } from "@/lib/newsStore";
import { getEventAssetImpacts, getEventChartSymbol } from "@/lib/newsData";
import { buildLiveDailyBriefing } from "@/lib/liveMarketService";
import VolatilityBadge from "@/components/VolatilityBadge";
import BiasMeter from "@/components/BiasMeter";
import TradingViewMiniChart from "@/components/TradingViewMiniChart";
import ArticleActions from "@/components/ArticleActions";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import { getSiteUrl } from "@/lib/siteUrl";
import {
  ArrowLeft,
  Clock,
  BarChart3,
  Target,
  ShieldCheck,
  ChevronRight,
  AlertTriangle,
} from "lucide-react";

interface NewsArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllEvents().map((event) => ({
    slug: event.slug,
  }));
}

async function resolveEvent(slug: string) {
  let event = getEventBySlug(slug);
  if (!event && slug.startsWith("daily-macro-briefing-")) {
    const live = await buildLiveDailyBriefing().catch(() => null);
    if (live && live.slug === slug) {
      cacheRuntimeEvents([live]);
      event = live;
    }
  }
  return event;
}

export async function generateMetadata({ params }: NewsArticlePageProps) {
  const { slug } = await params;
  const event = await resolveEvent(slug);
  if (!event) return { title: "Article Not Found | MacroPulse Wire" };

  return {
    title: `${event.title} | MacroPulse Wire`,
    description: event.summaryWhatHappened,
    openGraph: {
      title: event.title,
      description: event.summaryWhatHappened,
      images: event.imageUrl ? [event.imageUrl] : [],
    },
  };
}

export default async function NewsArticlePage({ params }: NewsArticlePageProps) {
  const { slug } = await params;
  const event = await resolveEvent(slug);

  if (!event) {
    notFound();
  }

  const relatedStories = getAllEvents().filter((e) => e.slug !== slug).slice(0, 3);
  const siteUrl = getSiteUrl();
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: event.title,
    description: event.summaryWhatHappened,
    image: event.imageUrl ? [event.imageUrl] : undefined,
    datePublished: event.date || new Date().toISOString().split("T")[0],
    author: {
      "@type": "Organization",
      name: event.author || "MacroPulse Desk",
    },
    publisher: {
      "@type": "Organization",
      name: "MacroPulse Wire",
      url: siteUrl,
    },
    mainEntityOfPage: `${siteUrl}/news/${event.slug}`,
  };
  const isNvda = event.slug.includes("nvda");
  const isJpy = event.currency === "JPY";
  const retailLongPct = isNvda ? 34 : isJpy ? 22 : 84;
  const retailShortPct = 100 - retailLongPct;

  return (
    <article className="max-w-4xl mx-auto space-y-10">
      <JsonLd data={articleJsonLd} />
      {/* Breadcrumbs & Working Share / Save Controls */}
      <nav aria-label="Breadcrumb" className="flex items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2 text-ink-secondary min-w-0">
          <Link
            href="/"
            className="hover:text-accent inline-flex items-center gap-1.5 font-medium transition-colors py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Live Wire</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-ink-muted shrink-0" aria-hidden="true" />
          <span className="text-ink font-semibold truncate">{event.category || "Macro"}</span>
          <ChevronRight className="w-3.5 h-3.5 text-ink-muted hidden sm:inline shrink-0" aria-hidden="true" />
          <span className="text-ink-muted font-mono hidden sm:inline">{event.currency}</span>
        </div>

        <ArticleActions slug={event.slug} title={event.title} />
      </nav>

      {/* Editorial Header */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-inset text-ink-secondary border border-rule">
            {event.category || "Macro Intelligence"}
          </span>
          <span className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-ink text-white">
            {event.currency} / {event.country}
          </span>
          <VolatilityBadge level={event.volatilityRisk} />
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-ink tracking-tight leading-[1.12]">
          {event.title}
        </h1>

        <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-[68ch]">
          {event.summaryWhatHappened}
        </p>

        {/* Byline & Source Attribution */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-y border-rule py-3.5 text-xs">
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="w-9 h-9 rounded-lg bg-ink text-white flex items-center justify-center font-mono font-bold text-xs"
            >
              MP
            </div>
            <div>
              <div className="font-semibold text-ink">{event.author || "Global Macro Desk"}</div>
              <div className="text-ink-muted flex items-center gap-1.5 font-mono tabular-nums">
                <Clock className="w-3 h-3" aria-hidden="true" />
                <span>{event.time}</span>
                <span aria-hidden="true">/</span>
                <span>{event.readTime || "3 min read"}</span>
              </div>
            </div>
          </div>

          {event.sourceAttribution && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-inset border border-rule text-ink-secondary font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
              <span>{event.sourceAttribution}</span>
            </div>
          )}
        </div>
      </header>

      {/* Hero Photo */}
      <figure className="relative h-72 sm:h-[420px] w-full rounded-xl overflow-hidden border border-rule bg-ink">
        <Image
          src={
            event.imageUrl ||
            "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1400&q=80"
          }
          alt={event.title}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 896px) 100vw, 896px"
        />
        <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#14171F] via-[#14171F]/70 to-transparent p-4 text-xs text-slate-200 flex items-center justify-between gap-4">
          <span>Macroeconomic catalyst and institutional flow analysis</span>
          <span className="font-mono text-slate-300 shrink-0">MacroPulse Desk</span>
        </figcaption>
      </figure>

      {/* Official Release Matrix */}
      <section aria-labelledby="release-matrix-heading" className="rounded-xl border border-rule bg-surface overflow-hidden">
        <div className="px-5 py-3 bg-inset border-b border-rule flex items-center justify-between">
          <h2 id="release-matrix-heading" className="text-xs font-bold text-ink flex items-center gap-1.5">
            <BarChart3 className="w-4 h-4 text-accent" aria-hidden="true" />
            <span>Official release comparison matrix</span>
          </h2>
          <span className="text-xs font-mono text-ink-muted">{event.currency} denominated</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-rule text-center font-mono tabular-nums">
          <div className="p-4">
            <span className="font-sans text-xs text-ink-muted block">Consensus forecast</span>
            <span className="text-lg font-bold text-ink mt-1 block">{event.forecast}</span>
          </div>

          <div className="p-4">
            <span className="font-sans text-xs text-ink-muted block">Actual result</span>
            <span
              className={`text-lg font-bold mt-1 block ${
                event.actual ? "text-[#B91C1C]" : "text-ink-muted"
              }`}
            >
              {event.actual || "Pending"}
            </span>
          </div>

          <div className="p-4">
            <span className="font-sans text-xs text-ink-muted block">Previous release</span>
            <span className="text-lg font-bold text-ink-secondary mt-1 block">{event.previous}</span>
          </div>

          <div className="p-4 bg-[#FFFBEB]">
            <span className="font-sans text-xs text-[#92400E] font-medium block">Surprise deviation</span>
            <span className="text-lg font-bold text-[#92400E] mt-1 block">
              {event.surpriseDeviation !== undefined
                ? `${event.surpriseDeviation > 0 ? "+" : ""}${event.surpriseDeviation}%`
                : "In-line"}
            </span>
          </div>
        </div>
      </section>

      {/* 3-Part Macro Decoder */}
      <section className="rounded-xl border border-rule bg-surface p-6 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-rule">
        <div className="md:pr-6 space-y-1.5">
          <h2 className="text-xs font-bold text-ink">1. What happened</h2>
          <p className="text-sm text-ink-secondary leading-relaxed">{event.summaryWhatHappened}</p>
        </div>

        <div className="md:px-6 space-y-1.5">
          <h2 className="text-xs font-bold text-ink">2. Macro transmission</h2>
          <p className="text-sm text-ink-secondary leading-relaxed">{event.whyMarketMoved}</p>
        </div>

        <div className="md:pl-6 space-y-2">
          <h2 className="text-xs font-bold text-ink">3. Asset bias</h2>
          <div className="space-y-2">
            {getEventAssetImpacts(event).map((imp, idx) => (
              <div key={idx} className="flex items-center justify-between gap-2 text-xs">
                <span className="text-ink-secondary font-medium">{imp.asset}</span>
                <BiasMeter bias={imp.bias} confidencePct={imp.confidencePct || 80} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Body */}
      <section className="space-y-5 text-ink text-base leading-relaxed max-w-[68ch]">
        {event.fullArticle && event.fullArticle.length > 0 ? (
          event.fullArticle.map((para, idx) => (
            <p key={idx} className="text-ink-secondary leading-[1.75]">
              {para}
            </p>
          ))
        ) : (
          <p className="text-ink-secondary leading-[1.75]">
            {event.summaryWhatHappened} {event.whyMarketMoved}
          </p>
        )}
      </section>

      {/* Crowd Positioning vs Smart Money Strip */}
      <section
        aria-labelledby="crowd-flow-heading"
        className="p-6 rounded-xl bg-ink text-white border border-ink space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/15 pb-3">
          <h2 id="crowd-flow-heading" className="text-xs font-mono font-semibold text-amber-300">
            Crowd positioning vs. smart money flow
          </h2>
          <span className="text-xs font-mono text-slate-300">
            Liquidity trap detector
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono font-bold tabular-nums">
              <span className="text-teal-300">Retail Long: {retailLongPct}%</span>
              <span className="text-red-300">Retail Short: {retailShortPct}%</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden flex border border-white/15">
              <div style={{ width: `${retailLongPct}%` }} className="h-full bg-teal-400" />
              <div style={{ width: `${retailShortPct}%` }} className="h-full bg-red-400" />
            </div>
            <div className="flex items-center justify-between text-xs font-mono text-slate-300">
              <span>Crowd skew</span>
              <span className="text-amber-300 font-semibold">
                {isNvda ? "Trapped short" : "Crowded long"}
              </span>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-white/5 border border-white/15 space-y-1.5">
            <div className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                Contrarian alert:{" "}
                {isNvda ? "Short squeeze trap" : isJpy ? "Intervention trap" : "Bull trap risk"}
              </span>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              {isNvda
                ? "Retail bears caught shorting the initial announcement face forced margin liquidation as institutional desks bid above $140."
                : isJpy
                ? "Retail continually front-runs central bank intervention while sovereign yield carry trade supports dollar bids."
                : "Extreme retail long exposure (>80%) leaves stop-losses vulnerable to institutional liquidity sweeps before continuation."}
            </p>
          </div>
        </div>
      </section>

      {/* Live Chart */}
      <section className="space-y-3 pt-4 border-t border-rule">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl font-semibold text-ink">
              Live Market Reaction
            </h2>
            <p className="text-xs text-ink-muted">Real-time chart feed for the primary affected asset</p>
          </div>
          <span className="text-xs font-mono font-medium text-[#0F766E] bg-[#F0FDFA] px-2.5 py-1 rounded border border-teal-200">
            Live feed
          </span>
        </div>
        <TradingViewMiniChart symbol={getEventChartSymbol(event)} height={260} />
      </section>

      {/* Institutional Price Pivot Scenarios */}
      {event.keyLevels && event.keyLevels.length > 0 && (
        <section className="space-y-4 pt-4 border-t border-rule">
          <div>
            <h2 className="font-serif text-xl font-semibold text-ink flex items-center gap-2">
              <Target className="w-4 h-4 text-accent" aria-hidden="true" />
              <span>Institutional Price Pivot Scenarios</span>
            </h2>
            <p className="text-xs text-ink-secondary mt-1">
              Key inflection zones where liquidity sweeps and trend continuations are most probable.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {event.keyLevels.map((lvl, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-surface border border-rule space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-bold text-ink text-sm">{lvl.pair}</span>
                  <BiasMeter bias={lvl.bias} confidencePct={0} />
                </div>
                <div className="text-xs text-ink font-mono font-semibold tabular-nums">
                  Pivot level: {lvl.keyPivot}
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed">{lvl.tradeScenario}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Monetization / Prop-Firm Risk Guard CTA */}
      <AdSlot />

      {/* Related Briefings */}
      <section className="space-y-4 pt-6 border-t border-rule">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-semibold text-ink tracking-tight">
            Related Macro Briefings
          </h2>
          <Link href="/" className="text-xs text-accent hover:text-accent-hover font-semibold transition-colors">
            View all dispatches
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {relatedStories.map((story) => (
            <Link
              key={story.id}
              href={`/news/${story.slug}`}
              className="rounded-xl border border-rule bg-surface overflow-hidden flex flex-col justify-between hover:border-ink-muted transition-colors group"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                <Image
                  src={
                    story.imageUrl ||
                    "https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=600&q=80"
                  }
                  alt={story.title}
                  fill
                  className="object-cover opacity-90 group-hover:opacity-95 transition-opacity duration-300"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute top-2.5 left-2.5">
                  <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-surface text-ink border border-rule">
                    {story.category || "Macro"}
                  </span>
                </div>
              </div>

              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs text-ink-muted font-mono tabular-nums">{story.time}</div>
                  <h3 className="font-serif text-base font-semibold text-ink group-hover:text-accent transition-colors line-clamp-2 mt-1 leading-snug">
                    {story.title}
                  </h3>
                </div>
                <div className="pt-2.5 border-t border-rule flex items-center justify-between text-xs font-mono">
                  <span className="font-sans text-accent font-semibold">Read report</span>
                  <span className="text-ink-muted">{story.readTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
