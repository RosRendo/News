"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { PairBias } from "@/lib/types";
import { computeDynamicPairBias } from "@/lib/pivotCalculator";
import { Activity, ArrowRight, RefreshCw } from "lucide-react";

interface LiveMarketRadarProps {
  initialBiases: PairBias[];
  initialIsLive?: boolean;
  initialTimestamp?: string;
}

const RADAR_TABS = ["All", "FX", "Metals & Oil", "Indices & Crypto"] as const;
type RadarTab = (typeof RADAR_TABS)[number];

export default function LiveMarketRadar({
  initialBiases,
  initialIsLive = false,
  initialTimestamp,
}: LiveMarketRadarProps) {
  const [biases, setBiases] = useState<PairBias[]>(initialBiases);
  const [activeTab, setActiveTab] = useState<RadarTab>("All");
  const [showAllRows, setShowAllRows] = useState(false);
  const [status, setStatus] = useState<"connecting" | "live" | "baseline" | "error">(
    initialIsLive ? "live" : "connecting"
  );
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [syncedAt, setSyncedAt] = useState<string>("");

  useEffect(() => {
    if (initialTimestamp) {
      setSyncedAt(
        new Date(initialTimestamp).toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    }
  }, [initialTimestamp]);

  const fetchLiveQuotes = useCallback(async () => {
    try {
      setIsRefreshing(true);
      const res = await fetch("/api/prices", { cache: "no-store" });
      if (!res.ok) {
        setStatus("error");
        return;
      }
      const data = await res.json();
      if (data.success && data.quotes) {
        setBiases((prev) =>
          prev.map((item) => {
            const liveQuote = data.quotes[item.pair.toUpperCase()];
            return liveQuote
              ? {
                  ...computeDynamicPairBias(item, liveQuote),
                  name: liveQuote.name || item.name,
                }
              : item;
          })
        );
        if (data.timestamp) {
          setSyncedAt(
            new Date(data.timestamp).toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            })
          );
        }
        setStatus(data.isLive ? "live" : "baseline");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchLiveQuotes();
    const interval = setInterval(fetchLiveQuotes, 15000);
    return () => clearInterval(interval);
  }, [fetchLiveQuotes]);

  const filteredBiases = biases.filter((b) => {
    if (activeTab === "FX") {
      return ["EURUSD", "GBPUSD", "USDJPY", "AUDUSD", "NZDUSD", "USDCAD", "USDCHF", "GBPJPY", "EURJPY"].includes(b.pair);
    }
    if (activeTab === "Metals & Oil") {
      return ["XAUUSD", "XAGUSD", "WTI"].includes(b.pair);
    }
    if (activeTab === "Indices & Crypto") {
      return ["US100", "US500", "BTCUSD", "ETHUSD"].includes(b.pair);
    }
    return true;
  });

  const displayedBiases = showAllRows ? filteredBiases : filteredBiases.slice(0, 6);

  return (
    <section className="rounded-xl border border-rule bg-surface p-5 space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-2 border-b border-rule pb-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-accent" aria-hidden="true" />
            <h2 className="text-sm font-bold text-ink">Global Market Radar</h2>
            {status === "live" && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-[#F0FDFA] text-[#0F766E] border border-teal-200 tabular-nums">
                Live{syncedAt ? ` · ${syncedAt}` : ""}
              </span>
            )}
            {status === "baseline" && (
              <span className="text-[11px] font-mono text-ink-muted">Baseline</span>
            )}
            {status === "connecting" && (
              <span className="text-[11px] font-mono text-ink-muted">Syncing</span>
            )}
          </div>
          <p className="text-xs text-ink-muted">Session pivots and directional flow</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={fetchLiveQuotes}
            disabled={isRefreshing}
            aria-label="Refresh live market quotes"
            className="p-1.5 rounded-md border border-rule text-ink-secondary hover:text-ink hover:bg-inset disabled:opacity-50 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} aria-hidden="true" />
          </button>
          <Link
            href="/bias/xauusd"
            className="text-xs font-semibold text-accent hover:text-accent-hover transition-colors whitespace-nowrap py-1"
          >
            All pairs
          </Link>
        </div>
      </div>

      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="Market category filter"
        className="flex items-center gap-1 bg-inset p-1 rounded-lg border border-rule"
      >
        {RADAR_TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveTab(tab);
                setShowAllRows(false);
              }}
              className={`flex-1 py-2 px-1.5 min-h-[36px] rounded-md text-[11px] font-medium transition-colors text-center whitespace-nowrap ${
                active
                  ? "bg-surface text-ink font-semibold border border-rule"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Error / Offline Notice */}
      {status === "error" && (
        <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#FFFBEB] border border-amber-200 text-xs text-[#92400E]">
          <span>Showing baseline quotes. Live sync unavailable.</span>
          <button
            type="button"
            onClick={fetchLiveQuotes}
            className="inline-flex items-center gap-1 font-semibold underline hover:no-underline shrink-0"
          >
            <RefreshCw className="w-3 h-3" aria-hidden="true" />
            Retry
          </button>
        </div>
      )}

      {/* Pair Ledger */}
      {displayedBiases.length === 0 ? (
        <div className="py-6 text-center text-xs text-ink-muted border border-dashed border-rule rounded-lg">
          No pairs match the selected filter.
        </div>
      ) : (
        <div className="divide-y divide-rule">
          {displayedBiases.map((b) => (
            <Link
              key={b.pair}
              href={`/bias/${b.pair.toLowerCase()}`}
              className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3 group hover:bg-inset/50 -mx-2 px-2 rounded-lg transition-colors"
            >
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-ink group-hover:text-accent transition-colors font-mono">
                    {b.pair}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      b.bias === "BULLISH"
                        ? "text-[#0F766E]"
                        : b.bias === "BEARISH"
                        ? "text-[#B91C1C]"
                        : "text-ink-secondary"
                    }`}
                  >
                    {b.bias === "BULLISH" ? "Bullish" : b.bias === "BEARISH" ? "Bearish" : "Neutral"}
                  </span>
                </div>
                <div className="text-xs text-ink-muted truncate">
                  Pivot <span className="font-mono tabular-nums text-ink-secondary font-medium">{b.keyLevels.pivot}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <div className="text-right font-mono tabular-nums">
                  <div className="text-sm font-bold text-ink">{b.price}</div>
                  <div
                    className={`text-xs font-semibold ${
                      b.isUp ? "text-[#0F766E]" : "text-[#B91C1C]"
                    }`}
                  >
                    {b.change}
                  </div>
                </div>
                <ArrowRight
                  className="w-3.5 h-3.5 text-ink-muted group-hover:text-accent group-hover:translate-x-0.5 transition-[transform,color]"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      )}

      {filteredBiases.length > 6 && (
        <button
          type="button"
          onClick={() => setShowAllRows((prev) => !prev)}
          className="w-full py-2 min-h-[38px] rounded-lg border border-rule bg-inset/60 hover:bg-inset text-xs font-semibold text-ink-secondary hover:text-ink transition-colors"
        >
          {showAllRows
            ? "Show compact list (6)"
            : `Show all ${filteredBiases.length} pairs`}
        </button>
      )}
    </section>
  );
}
