import { Sentiment } from "@/lib/types";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface BiasMeterProps {
  bias: Sentiment;
  confidencePct?: number;
}

export default function BiasMeter({ bias, confidencePct = 75 }: BiasMeterProps) {
  const isBull = bias === "BULLISH";
  const isBear = bias === "BEARISH";
  const label = isBull ? "Bullish" : isBear ? "Bearish" : "Neutral";

  return (
    <div className="inline-flex items-center gap-2">
      <span
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold border ${
          isBull
            ? "bg-[#F0FDFA] text-[#0F766E] border-teal-200"
            : isBear
            ? "bg-[#FEF2F2] text-[#B91C1C] border-red-200"
            : "bg-inset text-ink-secondary border-rule"
        }`}
      >
        {isBull && <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />}
        {isBear && <TrendingDown className="w-3.5 h-3.5" aria-hidden="true" />}
        {!isBull && !isBear && <Minus className="w-3.5 h-3.5" aria-hidden="true" />}
        <span>{label}</span>
      </span>
      {confidencePct > 0 && (
        <span className="text-xs text-ink-muted font-mono tabular-nums">
          {confidencePct}%
        </span>
      )}
    </div>
  );
}
