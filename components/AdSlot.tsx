"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ShieldCheck, ArrowRight } from "lucide-react";

interface AdSlotProps {
  slotId?: string;
  format?: "horizontal" | "rectangle";
  className?: string;
}

/**
 * Reserved-height placement for AdSense (ca-pub-4146607505401554) or native Prop-Firm Risk Guard promo.
 * Reserving height prevents Cumulative Layout Shift (CLS).
 */
export default function AdSlot({
  slotId,
  format = "horizontal",
  className = "",
}: AdSlotProps) {
  const pushed = useRef(false);

  useEffect(() => {
    if (!slotId || pushed.current) return;
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] };
      if (w.adsbygoogle) {
        w.adsbygoogle.push({});
        pushed.current = true;
      }
    } catch {
      // Ad blocker or AdSense script not yet ready
    }
  }, [slotId]);

  if (slotId) {
    const minHeightClass = format === "rectangle" ? "min-h-[250px]" : "min-h-[96px]";
    return (
      <aside
        aria-label="Advertisement"
        className={`rounded-xl border border-rule bg-inset/50 px-4 py-3 flex flex-col items-center justify-center ${minHeightClass} ${className}`}
      >
        <span className="text-[11px] font-mono text-ink-muted mb-1">
          Advertisement
        </span>
        <ins
          className="adsbygoogle block w-full"
          style={{ display: "block" }}
          data-ad-client="ca-pub-4146607505401554"
          data-ad-slot={slotId}
          data-ad-format={format === "rectangle" ? "rectangle" : "auto"}
          data-full-width-responsive="true"
        />
      </aside>
    );
  }

  return (
    <aside
      aria-label="Prop-Firm News Risk Guard"
      className={`rounded-xl border border-rule bg-surface px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${className}`}
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-inset border border-rule flex items-center justify-center shrink-0 mt-0.5">
          <ShieldCheck className="w-4 h-4 text-accent" aria-hidden="true" />
        </div>
        <div className="space-y-0.5">
          <div className="text-sm font-semibold text-ink">
            Trading high-impact releases on a funded account?
          </div>
          <p className="text-xs text-ink-secondary leading-relaxed">
            Size your position with a 40% news-slippage buffer before CPI, NFP, or FOMC spreads widen.
          </p>
        </div>
      </div>
      <Link
        href="/calendar#risk-guard"
        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-lg bg-ink hover:bg-accent text-white text-xs font-semibold transition-colors shrink-0"
      >
        <span>Open Lot Size Guard</span>
        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
      </Link>
    </aside>
  );
}
