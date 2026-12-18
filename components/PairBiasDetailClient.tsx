"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { PairBias } from "@/lib/types";
import { computeDynamicPairBias } from "@/lib/pivotCalculator";
import BiasMeter from "@/components/BiasMeter";
import TradingViewMiniChart from "@/components/TradingViewMiniChart";
import MacroRiskCalculator from "@/components/MacroRiskCalculator";
import AdSlot from "@/components/AdSlot";
import PartnerDeskCard from "@/components/PartnerDeskCard";
import {
  ArrowLeft,
  Compass,
  Layers,
  Target,
  Clock,
  Activity,
  TrendingUp,
  RefreshCw,
} from "lucide-react";

interface PairBiasDetailClientProps {
  initialBias: PairBias;
  availablePairs?: string[];
}

export default function PairBiasDetailClient({
  initialBias,
  availablePairs = [
    "XAUUSD",
    "EURUSD",
    "GBPUSD",
    "USDJPY",
    "AUDUSD",
    "NZDUSD",
    "USDCAD",
    "USDCHF",
    "GBPJPY",
    "EURJPY",
    "XAGUSD",
    "WTI",
    "US100",
    "US500",
    "BTCUSD",
    "ETHUSD",
  ],
}: PairBiasDetailClientProps) {
  const [biasData, setBiasData] = useState<PairBias>(initialBias);
  const [status, setStatus] = useState<"syncing" | "live" | "error">("syncing");

  const syncLivePrice = useCallback(async () => {
    try {
      const res = await fetch("/api/prices", { cache: "no-store" });
      if (!res.ok) {
        setStatus("error");
        return;
      }
      const data = await res.json();

      if (data.success && data.quotes) {
        const liveQuote = data.quotes[initialBias.pair.toUpperCase()];
        if (liveQuote) {
          setBiasData((prev) => ({
            ...computeDynamicPairBias(prev, liveQuote),
            name: liveQuote.name || prev.name,
          }));
          setStatus(data.isLive ? "live" : "syncing");
        }
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }, [initialBias.pair]);

  useEffect(() => {
    syncLivePrice();
    const interval = setInterval(syncLivePrice, 15000);
    return () => clearInterval(interval);
  }, [syncLivePrice]);

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Top Navigation & Quick Pair Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-rule pb-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-ink-secondary hover:text-accent transition-colors font-medium py-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Live Wire</span>
        </Link>

        <nav aria-label="Switch instrument" className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {availablePairs.map((pairCode) => {
            const active = pairCode.toUpperCase() === biasData.pair.toUpperCase();
            return (
              <Link
                key={pairCode}
                href={`/bias/${pairCode.toLowerCase()}`}
                aria-current={active ? "page" : undefined}
                className={`px-3 py-1.5 min-h-[36px] inline-flex items-center rounded-lg text-xs font-mono font-semibold transition-colors shrink-0 ${
                  active
                    ? "bg-ink text-white"
                    : "bg-surface text-ink-secondary border border-rule hover:text-ink hover:border-ink-muted"
                }`}
              >
                {pairCode}
              </Link>
            );
          })}
        </nav>
      </div>

      {status === "error" && (
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-[#FFFBEB] border border-amber-200 text-xs text-[#92400E]">
          <span>Showing baseline levels. Live quote feed unavailable.</span>
          <button
            type="button"
            onClick={syncLivePrice}
            className="inline-flex items-center gap-1 font-semibold underline hover:no-underline shrink-0"
          >
            <RefreshCw className="w-3 h-3" aria-hidden="true" />
            Retry
          </button>
        </div>
      )}

      {/* Main Intelligence Card */}
      <article className="rounded-xl bg-surface border border-rule overflow-hidden">
        {/* Hero Image Header */}
        <div className="relative h-56 sm:h-72 w-full overflow-hidden bg-ink">
          <Image
            src={
              biasData.imageUrl ||
              "https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1200&q=80"
            }
            alt={biasData.name}
            fill
            priority
            className="object-cover opacity-85"
            sizes="(max-width: 896px) 100vw, 896px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14171F] via-[#14171F]/65 to-transparent" />

          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-md text-xs font-medium bg-surface text-ink border border-rule inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              <span>{biasData.pair} desk intelligence</span>
            </span>
            <span className="text-xs font-mono text-white bg-ink/85 px-2.5 py-1 rounded-md border border-white/15 inline-flex items-center gap-1.5">
              {status === "live" ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-teal-400" aria-hidden="true" />
                  <span>Live quote</span>
                </>
              ) : (
                <>
                  <Clock className="w-3 h-3 text-slate-300" aria-hidden="true" />
                  <span>{biasData.updatedAt}</span>
                </>
              )}
            </span>
          </div>

          <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-baseline gap-2.5">
                <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                  {biasData.pair}
                </h1>
                <span className="text-xl font-mono font-bold text-white tabular-nums">
                  {biasData.price}
                </span>
                <span
                  className={`text-xs px-2 py-0.5 rounded font-mono font-bold tabular-nums ${
                    biasData.isUp ? "bg-[#0F766E] text-white" : "bg-[#B91C1C] text-white"
                  }`}
                >
                  {biasData.change}
                </span>
              </div>
              <p className="text-sm text-slate-200 mt-0.5">{biasData.name}</p>
            </div>

            <div className="bg-surface px-3.5 py-2 rounded-lg border border-rule inline-flex items-center gap-2.5 self-start sm:self-auto">
              <span className="text-xs text-ink-secondary font-semibold">Session bias:</span>
              <BiasMeter bias={biasData.bias} confidencePct={biasData.confidencePct} />
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-7">
          {/* Fundamental Catalyst */}
          <section className="space-y-2">
            <h2 className="text-xs font-bold text-ink-secondary flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              <span>Fundamental macro catalyst</span>
            </h2>
            <p className="text-sm text-ink leading-relaxed bg-inset p-4 rounded-lg border border-rule">
              {biasData.catalyst}
            </p>
          </section>

          {/* Live Chart */}
          <section className="space-y-2">
            <h2 className="text-xs font-bold text-ink-secondary flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              <span>Live market price ({biasData.pair})</span>
            </h2>
            <TradingViewMiniChart symbol={biasData.pair} height={240} />
          </section>

          {/* Key Pivot Levels Matrix */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-bold text-ink-secondary flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>Institutional price pivot matrix</span>
              </h2>
              <span className="text-xs font-mono text-ink-muted">
                Calibrated to live tick
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-rule rounded-xl border border-rule overflow-hidden text-center font-mono tabular-nums">
              <div className="p-4 bg-[#FEF2F2]">
                <div className="font-sans text-xs text-[#B91C1C] font-semibold">Resistance ceiling</div>
                <div className="text-xl font-bold text-[#7F1D1D] mt-1">
                  {biasData.keyLevels.resistance}
                </div>
              </div>
              <div className="p-4 bg-inset">
                <div className="font-sans text-xs text-ink-secondary font-semibold">Session pivot</div>
                <div className="text-xl font-bold text-ink mt-1">
                  {biasData.keyLevels.pivot}
                </div>
              </div>
              <div className="p-4 bg-[#F0FDFA]">
                <div className="font-sans text-xs text-[#0F766E] font-semibold">Demand support</div>
                <div className="text-xl font-bold text-[#134E4A] mt-1">
                  {biasData.keyLevels.support}
                </div>
              </div>
            </div>
          </section>

          {/* Market Context & Position Flow */}
          <section className="pt-5 border-t border-rule space-y-1.5">
            <h2 className="flex items-center gap-1.5 text-xs font-bold text-ink">
              <TrendingUp className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              <span>Market context &amp; position flow</span>
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              {biasData.traderAdvice}
            </p>
          </section>
        </div>
      </article>

      <AdSlot />

      <PartnerDeskCard />

      {/* Prop-Firm Lot Size Calculator */}
      <MacroRiskCalculator />
    </div>
  );
}
