"use client";

import { useEffect, useState } from "react";
import { Sentiment } from "@/lib/types";
import BiasMeter from "@/components/BiasMeter";
import { Activity } from "lucide-react";

interface DynamicGoldImpactProps {
  bias: Sentiment;
  eventCurrency?: string;
  confidencePct?: number;
  mode?: "compact" | "detailed";
}

export default function DynamicGoldImpact({
  bias,
  eventCurrency = "USD",
  confidencePct = 80,
  mode = "compact",
}: DynamicGoldImpactProps) {
  const [goldQuote, setGoldQuote] = useState({
    price: "$3,463.00",
    change: "-3.57%",
    isUp: false,
  });

  useEffect(() => {
    let isMounted = true;

    async function fetchLiveGold() {
      try {
        const res = await fetch("/api/prices");
        if (!res.ok) return;
        const data = await res.json();
        if (data.success && data.quotes && data.quotes.XAUUSD && isMounted) {
          const q = data.quotes.XAUUSD;
          setGoldQuote({
            price: q.price,
            change: q.change,
            isUp: q.isUp,
          });
        }
      } catch {
        // Keep baseline
      }
    }

    fetchLiveGold();
    const interval = setInterval(fetchLiveGold, 15000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const getTransmissionNote = () => {
    if (bias === "BULLISH") {
      if (eventCurrency === "USD") {
        return "Cooling inflation or softer labor prints compress U.S. 10Y real yields and weaken the Dollar, providing direct momentum for Gold breakout.";
      }
      return "Global monetary easing and central bank rate reductions lower the opportunity cost of holding non-yielding bullion reserves.";
    }

    if (bias === "BEARISH") {
      if (eventCurrency === "USD") {
        return "Hot economic prints push U.S. 10Y Treasury yields higher and boost DXY, creating strong institutional resistance for Spot Gold.";
      }
      return "Hawkish policy divergence and firm sovereign bond yields divert interbank liquidity away from precious metals.";
    }

    return "Data matches consensus expectations; Spot Gold trades within existing session liquidity bands pending the next catalyst.";
  };

  if (mode === "compact") {
    return (
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-ink">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B45309]" aria-hidden="true" />
          <span>Gold impact:</span>
        </div>
        <BiasMeter bias={bias} confidencePct={confidencePct} />
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded font-mono text-xs bg-inset text-ink-secondary border border-rule tabular-nums">
          <span className="text-ink-muted">Live XAU:</span>
          <strong className="text-ink">{goldQuote.price}</strong>
          <span className={goldQuote.isUp ? "text-[#0F766E] font-bold" : "text-[#B91C1C] font-bold"}>
            {goldQuote.change}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-ink">Spot Gold (XAU/USD)</span>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#FFFBEB] text-[#92400E] border border-amber-200">
            Primary target
          </span>
        </div>
        <BiasMeter bias={bias} confidencePct={confidencePct} />
      </div>

      <div className="flex items-center justify-between p-2.5 rounded-lg bg-inset border border-rule text-xs font-mono tabular-nums">
        <span className="text-ink-secondary flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
          <span>Live price:</span>
        </span>
        <div className="flex items-center gap-2">
          <span className="font-bold text-ink">{goldQuote.price}</span>
          <span
            className={`text-xs px-1.5 py-0.5 rounded font-bold border ${
              goldQuote.isUp
                ? "bg-[#F0FDFA] text-[#0F766E] border-teal-200"
                : "bg-[#FEF2F2] text-[#B91C1C] border-red-200"
            }`}
          >
            {goldQuote.change}
          </span>
        </div>
      </div>

      <p className="text-xs text-ink-secondary leading-relaxed">
        {getTransmissionNote()}
      </p>
    </div>
  );
}
