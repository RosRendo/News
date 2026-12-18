"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, AlertTriangle, RefreshCw, Users } from "lucide-react";
import { LiveSentimentItem } from "@/app/api/sentiment/route";

const INITIAL_FALLBACK_DATA: LiveSentimentItem[] = [
  {
    pair: "XAU/USD",
    name: "Spot Gold",
    category: "COMMODITY",
    price: "3,463.00",
    change: "-3.57%",
    isUp: false,
    retailLongPct: 82,
    retailShortPct: 18,
    smartMoneyBias: "BEARISH",
    trapType: "BULL_TRAP_RISK",
    trapHeadline: "82% Crowded Long: Bull Trap Risk",
    rationale:
      "82% of retail order flow is long attempting to catch a falling knife above $3,450. Institutional market makers have built short inventory to sweep clustered stop-losses below $3,430 support.",
    contrarianSignal: "FADE_CROWD_SHORT",
    targetSlug: "us-core-cpi-inflation",
  },
  {
    pair: "XAG/USD",
    name: "Spot Silver",
    category: "COMMODITY",
    price: "39.42",
    change: "+1.85%",
    isUp: true,
    retailLongPct: 81,
    retailShortPct: 19,
    smartMoneyBias: "BEARISH",
    trapType: "BULL_TRAP_RISK",
    trapHeadline: "81% Crowded Long: High-Beta Flush",
    rationale:
      "Retail chasing silver's industrial momentum leaving stop clusters vulnerable to a sharp liquidity sweep towards $38.50.",
    contrarianSignal: "FADE_CROWD_SHORT",
    targetSlug: "us-core-cpi-inflation",
  },
  {
    pair: "WTI Crude",
    name: "Crude Oil",
    category: "COMMODITY",
    price: "71.24",
    change: "-1.15%",
    isUp: false,
    retailLongPct: 76,
    retailShortPct: 24,
    smartMoneyBias: "BEARISH",
    trapType: "BULL_TRAP_RISK",
    trapHeadline: "76% Crowded Long: Inventory Pressure",
    rationale:
      "Retail dip-buyers anticipating supply disruption while rising non-OPEC output and sluggish global manufacturing keep physical crude capped.",
    contrarianSignal: "FADE_CROWD_SHORT",
    targetSlug: "daily-macro-briefing-2026-11-24",
  },
  {
    pair: "EUR/USD",
    name: "Euro / U.S. Dollar",
    category: "FOREX",
    price: "1.0942",
    change: "-0.23%",
    isUp: false,
    retailLongPct: 71,
    retailShortPct: 29,
    smartMoneyBias: "BEARISH",
    trapType: "BULL_TRAP_RISK",
    trapHeadline: "71% Crowded Long: Falling Knife Trap",
    rationale:
      "Retail dip-buyers continue defending 1.0900. Widening transatlantic bond yield spreads give institutional funds fundamental bias to sell the Euro towards 1.0850.",
    contrarianSignal: "FADE_CROWD_SHORT",
    targetSlug: "daily-macro-briefing-2026-11-24",
  },
  {
    pair: "GBP/USD",
    name: "British Pound / USD",
    category: "FOREX",
    price: "1.3023",
    change: "-0.45%",
    isUp: false,
    retailLongPct: 67,
    retailShortPct: 33,
    smartMoneyBias: "BEARISH",
    trapType: "BULL_TRAP_RISK",
    trapHeadline: "Rate Cut Front-Run Trap",
    rationale:
      "Retail traders are defending 1.3000 psychological support ahead of the Bank of England decision. An 88% priced rate cut creates downside cascade risk.",
    contrarianSignal: "FADE_CROWD_SHORT",
    targetSlug: "boe-interest-rate-decision",
  },
  {
    pair: "USD/JPY",
    name: "U.S. Dollar / Japanese Yen",
    category: "FOREX",
    price: "159.18",
    change: "+0.42%",
    isUp: true,
    retailLongPct: 22,
    retailShortPct: 78,
    smartMoneyBias: "BULLISH",
    trapType: "BEAR_TRAP_RISK",
    trapHeadline: "78% Crowded Short: Intervention Squeeze",
    rationale:
      "78% of retail accounts are shorting USD/JPY betting on Tokyo MoF currency intervention. Large macro funds continue riding sovereign yield carry trade towards 160.00.",
    contrarianSignal: "FADE_CROWD_BUY",
    targetSlug: "daily-macro-briefing-2026-11-24",
  },
  {
    pair: "AUD/USD",
    name: "Aussie / U.S. Dollar",
    category: "FOREX",
    price: "0.6542",
    change: "+0.28%",
    isUp: true,
    retailLongPct: 65,
    retailShortPct: 35,
    smartMoneyBias: "BEARISH",
    trapType: "BULL_TRAP_RISK",
    trapHeadline: "Commodity Disconnect Trap",
    rationale:
      "Retail longs front-running China fiscal stimulus while U.S. dollar resilience caps Aussie rallies below 0.6550.",
    contrarianSignal: "FADE_CROWD_SHORT",
    targetSlug: "daily-macro-briefing-2026-11-24",
  },
  {
    pair: "USD/CAD",
    name: "U.S. Dollar / CAD",
    category: "FOREX",
    price: "1.3850",
    change: "-0.15%",
    isUp: false,
    retailLongPct: 28,
    retailShortPct: 72,
    smartMoneyBias: "BULLISH",
    trapType: "BEAR_TRAP_RISK",
    trapHeadline: "72% Crowded Short: Rate Cut Divergence",
    rationale:
      "Retail shorting USD/CAD at resistance while Bank of Canada aggressive easing cycle expands monetary policy divergence.",
    contrarianSignal: "FADE_CROWD_BUY",
    targetSlug: "daily-macro-briefing-2026-11-24",
  },
  {
    pair: "USD/CHF",
    name: "U.S. Dollar / Swiss Franc",
    category: "FOREX",
    price: "0.8920",
    change: "+0.18%",
    isUp: true,
    retailLongPct: 31,
    retailShortPct: 69,
    smartMoneyBias: "BULLISH",
    trapType: "BEAR_TRAP_RISK",
    trapHeadline: "69% Crowded Short: Franc Squeeze",
    rationale:
      "Retail piling into safe-haven Swiss Franc shorts while SNB negative interest rate rhetoric provides continuous Dollar bid.",
    contrarianSignal: "FADE_CROWD_BUY",
    targetSlug: "daily-macro-briefing-2026-11-24",
  },
  {
    pair: "GBP/JPY",
    name: "Pound / Yen",
    category: "FOREX",
    price: "207.31",
    change: "+0.35%",
    isUp: true,
    retailLongPct: 31,
    retailShortPct: 69,
    smartMoneyBias: "BULLISH",
    trapType: "BEAR_TRAP_RISK",
    trapHeadline: "69% Crowded Short: Carry Squeeze",
    rationale:
      "Retail sellers attempting to top-pick 205.00 resistance are continually squeezed by persistent sterling-yen rate differentials.",
    contrarianSignal: "FADE_CROWD_BUY",
    targetSlug: "boe-interest-rate-decision",
  },
  {
    pair: "EUR/JPY",
    name: "Euro / Japanese Yen",
    category: "FOREX",
    price: "174.12",
    change: "+0.19%",
    isUp: true,
    retailLongPct: 35,
    retailShortPct: 65,
    smartMoneyBias: "BULLISH",
    trapType: "BEAR_TRAP_RISK",
    trapHeadline: "65% Crowded Short: Carry Squeeze",
    rationale:
      "Persistent yen funding trade pushes cross towards multi-decade highs despite ECB rate cuts.",
    contrarianSignal: "FADE_CROWD_BUY",
    targetSlug: "daily-macro-briefing-2026-11-24",
  },
  {
    pair: "NVDA",
    name: "Nvidia Corp",
    category: "EQUITY",
    price: "142.80",
    change: "+30.40%",
    isUp: true,
    retailLongPct: 34,
    retailShortPct: 66,
    smartMoneyBias: "BULLISH",
    trapType: "BEAR_TRAP_RISK",
    trapHeadline: "Short Squeeze: Bear Trap",
    rationale:
      "Retail bears heavily shorted the initial CEO resignation. The unexpected reinstatement of Jensen Huang is forcing short-covering as institutional desks bid $140+.",
    contrarianSignal: "RIDE_INSTITUTIONS",
    targetSlug: "jensen-huang-reinstated-nvidia-ceo-rally",
  },
  {
    pair: "US100",
    name: "Nasdaq 100 Index",
    category: "EQUITY",
    price: "26,787.12",
    change: "+7.02%",
    isUp: true,
    retailLongPct: 44,
    retailShortPct: 56,
    smartMoneyBias: "BULLISH",
    trapType: "BALANCED",
    trapHeadline: "Institutional Accumulation",
    rationale:
      "Hyperscaler AI capex and semiconductor breadth maintain institutional bid above 26,800 despite retail yield anxiety.",
    contrarianSignal: "RIDE_INSTITUTIONS",
    targetSlug: "nasdaq-rate-sensitivity-earnings",
  },
  {
    pair: "US500",
    name: "S&P 500 Index",
    category: "EQUITY",
    price: "6,012.40",
    change: "+0.54%",
    isUp: true,
    retailLongPct: 58,
    retailShortPct: 42,
    smartMoneyBias: "NEUTRAL",
    trapType: "BALANCED",
    trapHeadline: "Order Book Balanced",
    rationale:
      "Broad market balance between mega-cap tech strength and defensive healthcare rotation; institutional order book range-bound.",
    contrarianSignal: "RIDE_INSTITUTIONS",
    targetSlug: "nasdaq-rate-sensitivity-earnings",
  },
  {
    pair: "BTC/USD",
    name: "Bitcoin",
    category: "CRYPTO",
    price: "96,420.00",
    change: "+2.14%",
    isUp: true,
    retailLongPct: 76,
    retailShortPct: 24,
    smartMoneyBias: "BEARISH",
    trapType: "BULL_TRAP_RISK",
    trapHeadline: "76% Crowded Long: Six-Figure Trap",
    rationale:
      "Retail FOMO buying into six-figure resistance ($98K-$100K) while institutional order flow unloads spot into leveraged long liquidations.",
    contrarianSignal: "FADE_CROWD_SHORT",
    targetSlug: "daily-macro-briefing-2026-11-24",
  },
  {
    pair: "ETH/USD",
    name: "Ethereum",
    category: "CRYPTO",
    price: "3,480.50",
    change: "+1.65%",
    isUp: true,
    retailLongPct: 73,
    retailShortPct: 27,
    smartMoneyBias: "BEARISH",
    trapType: "BULL_TRAP_RISK",
    trapHeadline: "73% Crowded Long: Resistance Rejection",
    rationale:
      "Retail accumulation facing institutional rotation into higher-beta layer-1 alternatives and spot Bitcoin dominance.",
    contrarianSignal: "FADE_CROWD_SHORT",
    targetSlug: "daily-macro-briefing-2026-11-24",
  },
];

type CategoryFilter = "ALL" | "FOREX" | "COMMODITY" | "EQUITY" | "CRYPTO";

const FILTER_OPTIONS: { key: CategoryFilter; label: string }[] = [
  { key: "ALL", label: "All assets" },
  { key: "FOREX", label: "Forex" },
  { key: "COMMODITY", label: "Commodities" },
  { key: "EQUITY", label: "Equities" },
  { key: "CRYPTO", label: "Crypto" },
];

export default function SentimentTrapRadar() {
  const [items, setItems] = useState<LiveSentimentItem[]>(INITIAL_FALLBACK_DATA);
  const [selectedFilter, setSelectedFilter] = useState<CategoryFilter>("ALL");
  const [selectedPair, setSelectedPair] = useState<string>("XAU/USD");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [fetchError, setFetchError] = useState<boolean>(false);
  const [isLivePrices, setIsLivePrices] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<string>("Baseline");

  const fetchLiveSentiment = useCallback(async () => {
    try {
      setIsLoading(true);
      setFetchError(false);
      const res = await fetch("/api/sentiment");
      if (!res.ok) {
        setFetchError(true);
        return;
      }
      const data = await res.json();
      const list: LiveSentimentItem[] = Array.isArray(data) ? data : data?.items;
      if (Array.isArray(list) && list.length > 0) {
        setItems(list);
        const live = Boolean(!Array.isArray(data) && data?.isLivePrices);
        setIsLivePrices(live);
        setLastUpdated(
          new Date(data?.updatedAt || Date.now()).toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
          })
        );
      } else {
        setFetchError(true);
      }
    } catch {
      setFetchError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLiveSentiment();
    const interval = setInterval(fetchLiveSentiment, 60000);
    return () => clearInterval(interval);
  }, [fetchLiveSentiment]);

  const filteredAssets = items.filter(
    (item) => selectedFilter === "ALL" || item.category === selectedFilter
  );

  const activeItem =
    filteredAssets.find((a) => a.pair === selectedPair) || filteredAssets[0] || null;

  const getSignalText = (signal: LiveSentimentItem["contrarianSignal"]) => {
    if (signal === "FADE_CROWD_SHORT") return "Fade crowd (Short)";
    if (signal === "FADE_CROWD_BUY") return "Fade crowd (Long)";
    return "Follow institutional flow";
  };

  return (
    <section aria-labelledby="sentiment-radar-heading" className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-rule pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-medium bg-[#FFFBEB] text-[#92400E] border border-amber-200">
              Order flow &amp; positioning
            </span>
            <span className="font-mono text-ink-muted tabular-nums">
              {isLivePrices ? `Live spot · ${lastUpdated}` : `Baseline · ${lastUpdated}`}
            </span>
            <button
              type="button"
              onClick={fetchLiveSentiment}
              disabled={isLoading}
              aria-label="Refresh positioning data"
              className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary hover:text-accent disabled:opacity-50 py-1 px-2 rounded border border-transparent hover:border-rule transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} aria-hidden="true" />
              <span>{isLoading ? "Syncing" : "Refresh"}</span>
            </button>
          </div>
          <h2 id="sentiment-radar-heading" className="font-serif text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
            Retail Crowd vs. Institutional Positioning Ledger
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Modelled crowd skew paired with live Yahoo Finance spot quotes. When positioning skews above 68%, stop-loss clusters become liquidity targets. Select a row to inspect the brief.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Sentiment asset class filter"
          className="flex flex-wrap items-center gap-1 bg-inset p-1 rounded-lg border border-rule shrink-0"
        >
          {FILTER_OPTIONS.map((opt) => {
            const active = selectedFilter === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedFilter(opt.key)}
                className={`px-3 py-2 min-h-[38px] rounded-md text-xs font-medium transition-colors ${
                  active
                    ? "bg-ink text-white font-semibold"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {fetchError && (
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-[#FFFBEB] border border-amber-200 text-xs text-[#92400E]">
          <span>Live sentiment endpoint unreachable. Showing baseline positioning snapshot.</span>
          <button
            type="button"
            onClick={fetchLiveSentiment}
            className="font-semibold underline hover:no-underline shrink-0"
          >
            Try again
          </button>
        </div>
      )}

      {filteredAssets.length === 0 ? (
        <div className="rounded-xl border border-rule bg-surface p-10 text-center space-y-3">
          <p className="text-sm text-ink-secondary">No instruments match this asset class filter.</p>
          <button
            type="button"
            onClick={() => setSelectedFilter("ALL")}
            className="px-4 py-2 rounded-lg bg-ink text-white text-xs font-semibold hover:bg-accent transition-colors"
          >
            Show all assets
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Interactive Positioning Ledger (7 cols) */}
          <div className="lg:col-span-7 rounded-xl border border-rule bg-surface overflow-hidden">
            <div className="hidden sm:grid sm:grid-cols-12 gap-3 px-4 py-2.5 bg-inset border-b border-rule text-xs font-semibold text-ink-secondary">
              <div className="col-span-4">Instrument</div>
              <div className="col-span-2 text-right">Price</div>
              <div className="col-span-4">Retail Long / Short</div>
              <div className="col-span-2 text-right">Inst. bias</div>
            </div>

            <div className="divide-y divide-rule">
              {filteredAssets.map((asset) => {
                const isSelected = activeItem?.pair === asset.pair;
                const isExtreme = asset.retailLongPct >= 68 || asset.retailShortPct >= 65;

                return (
                  <button
                    key={asset.pair}
                    type="button"
                    onClick={() => setSelectedPair(asset.pair)}
                    aria-pressed={isSelected}
                    className={`w-full text-left px-4 py-3 transition-colors grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-3 items-center ${
                      isSelected
                        ? "bg-inset border-l-4 border-l-accent"
                        : "hover:bg-inset/50 border-l-4 border-l-transparent"
                    }`}
                  >
                    {/* Instrument */}
                    <div className="sm:col-span-4 flex items-center justify-between sm:block">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-bold text-ink">{asset.pair}</span>
                        {isExtreme && (
                          <span className="text-[11px] font-medium px-1.5 py-0.5 rounded bg-[#FFFBEB] text-[#92400E] border border-amber-200">
                            Crowded
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-ink-muted block sm:truncate">{asset.name}</span>
                    </div>

                    {/* Price & Change */}
                    <div className="sm:col-span-2 flex sm:block items-center justify-between sm:text-right font-mono tabular-nums">
                      <div className="text-xs font-bold text-ink">{asset.price}</div>
                      <div
                        className={`text-xs font-semibold ${
                          asset.isUp ? "text-[#0F766E]" : "text-[#B91C1C]"
                        }`}
                      >
                        {asset.change}
                      </div>
                    </div>

                    {/* Retail Long / Short Split Bar */}
                    <div className="sm:col-span-4 space-y-1">
                      <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                        <span className="text-[#0F766E] font-semibold">L {asset.retailLongPct}%</span>
                        <span className="text-[#B91C1C] font-semibold">S {asset.retailShortPct}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-inset overflow-hidden flex border border-rule">
                        <div
                          style={{ width: `${asset.retailLongPct}%` }}
                          className="h-full bg-[#0F766E]"
                        />
                        <div
                          style={{ width: `${asset.retailShortPct}%` }}
                          className="h-full bg-[#B91C1C]"
                        />
                      </div>
                    </div>

                    {/* Institutional Bias */}
                    <div className="sm:col-span-2 flex sm:justify-end">
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-semibold border ${
                          asset.smartMoneyBias === "BULLISH"
                            ? "bg-[#F0FDFA] text-[#0F766E] border-teal-200"
                            : asset.smartMoneyBias === "BEARISH"
                            ? "bg-[#FEF2F2] text-[#B91C1C] border-red-200"
                            : "bg-inset text-ink-secondary border-rule"
                        }`}
                      >
                        {asset.smartMoneyBias === "BULLISH"
                          ? "Bullish"
                          : asset.smartMoneyBias === "BEARISH"
                          ? "Bearish"
                          : "Neutral"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Featured Contrarian Brief (5 cols, sticky) */}
          {activeItem && (
            <aside
              aria-live="polite"
              className="lg:col-span-5 lg:sticky lg:top-20 rounded-xl border border-rule bg-surface p-6 space-y-5"
            >
              <div className="flex items-start justify-between gap-3 border-b border-rule pb-4">
                <div>
                  <span className="text-xs font-medium text-ink-muted block">
                    Selected contrarian brief
                  </span>
                  <div className="flex items-baseline gap-2.5 mt-1">
                    <h3 className="font-mono text-2xl font-bold text-ink">{activeItem.pair}</h3>
                    <span className="text-sm text-ink-secondary">{activeItem.name}</span>
                  </div>
                </div>
                <div className="text-right font-mono tabular-nums">
                  <div className="text-lg font-bold text-ink">{activeItem.price}</div>
                  <div
                    className={`text-xs font-semibold ${
                      activeItem.isUp ? "text-[#0F766E]" : "text-[#B91C1C]"
                    }`}
                  >
                    {activeItem.change}
                  </div>
                </div>
              </div>

              {/* Crowd Ratio Detail */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="inline-flex items-center gap-1.5 text-ink-secondary">
                    <Users className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
                    Retail crowd exposure
                  </span>
                  <span className="font-mono tabular-nums text-ink font-semibold">
                    {activeItem.retailLongPct}% Long / {activeItem.retailShortPct}% Short
                  </span>
                </div>
                <div className="h-3 w-full rounded-full bg-inset overflow-hidden flex border border-rule">
                  <div
                    style={{ width: `${activeItem.retailLongPct}%` }}
                    className="h-full bg-[#0F766E] transition-[width] duration-300"
                  />
                  <div
                    style={{ width: `${activeItem.retailShortPct}%` }}
                    className="h-full bg-[#B91C1C] transition-[width] duration-300"
                  />
                </div>
              </div>

              {/* Trap Thesis */}
              <div
                className={`p-4 rounded-lg border space-y-2 ${
                  activeItem.trapType === "BULL_TRAP_RISK"
                    ? "bg-[#FFFBEB] border-amber-200"
                    : activeItem.trapType === "BEAR_TRAP_RISK"
                    ? "bg-[#EFF6FF] border-blue-200"
                    : "bg-inset border-rule"
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold text-ink">
                  <AlertTriangle
                    className={`w-4 h-4 shrink-0 ${
                      activeItem.trapType === "BULL_TRAP_RISK"
                        ? "text-[#92400E]"
                        : activeItem.trapType === "BEAR_TRAP_RISK"
                        ? "text-accent"
                        : "text-ink-secondary"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{activeItem.trapHeadline}</span>
                </div>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {activeItem.rationale}
                </p>
              </div>

              {/* Action Verdict */}
              <div className="pt-4 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-ink-muted block">Desk verdict</span>
                  <span
                    className={`text-sm font-bold ${
                      activeItem.contrarianSignal === "FADE_CROWD_SHORT"
                        ? "text-[#B91C1C]"
                        : "text-[#0F766E]"
                    }`}
                  >
                    {getSignalText(activeItem.contrarianSignal)}
                  </span>
                </div>

                <Link
                  href={`/news/${activeItem.targetSlug}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-ink hover:bg-accent text-white text-xs font-semibold transition-colors"
                >
                  <span>Read trade intel</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          )}
        </div>
      )}
    </section>
  );
}
