"use client";

import { useState } from "react";
import { Calculator, ShieldCheck, ArrowRight, AlertCircle } from "lucide-react";

const PAIRS = ["XAUUSD", "EURUSD", "GBPUSD"] as const;
type CalcPair = (typeof PAIRS)[number];

export default function MacroRiskCalculator() {
  const [balance, setBalance] = useState<number>(50000);
  const [riskPct, setRiskPct] = useState<number>(1.0);
  const [stopLossPips, setStopLossPips] = useState<number>(35);
  const [pair, setPair] = useState<CalcPair>("XAUUSD");

  const riskAmount = (balance * riskPct) / 100;
  const pipValuePerLot = 10;
  const calculatedLots = stopLossPips > 0 ? riskAmount / (stopLossPips * pipValuePerLot) : 0;
  const safeNewsLots = calculatedLots * 0.6;

  return (
    <section
      id="risk-guard"
      aria-labelledby="risk-guard-heading"
      className="rounded-xl border border-rule bg-surface p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-rule pb-5">
        <div className="space-y-1.5 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium bg-[#F0FDFA] text-[#0F766E] border border-teal-200">
            <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Prop-firm news guard</span>
          </div>
          <h2 id="risk-guard-heading" className="font-serif text-2xl font-semibold text-ink tracking-tight">
            News Volatility Lot Size Calculator
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Compute lot size with a built-in 40% slippage buffer so sudden CPI or NFP spread spikes do not breach daily drawdown limits.
          </p>
        </div>

        <div
          role="group"
          aria-label="Select trading instrument"
          className="flex items-center gap-1.5 bg-inset p-1 rounded-lg border border-rule shrink-0"
        >
          {PAIRS.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={pair === p}
              onClick={() => setPair(p)}
              className={`px-3.5 py-2 min-h-[38px] rounded-md text-xs font-mono font-semibold transition-colors ${
                pair === p
                  ? "bg-ink text-white"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="space-y-4 lg:col-span-2">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="calc-account-size" className="block text-xs text-ink-secondary font-semibold">
                Account size (USD)
              </label>
              <select
                id="calc-account-size"
                value={balance}
                onChange={(e) => setBalance(Number(e.target.value))}
                className="w-full min-h-[44px] bg-inset border border-rule rounded-lg px-3 py-2 text-sm text-ink font-mono font-medium focus:bg-surface transition-colors"
              >
                <option value={10000}>$10,000 (Starter)</option>
                <option value={25000}>$25,000 (Standard)</option>
                <option value={50000}>$50,000 (Pro)</option>
                <option value={100000}>$100,000 (Master)</option>
                <option value={200000}>$200,000 (Institutional)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="calc-risk-pct" className="block text-xs text-ink-secondary font-semibold">
                Risk per trade (%)
              </label>
              <select
                id="calc-risk-pct"
                value={riskPct}
                onChange={(e) => setRiskPct(Number(e.target.value))}
                className="w-full min-h-[44px] bg-inset border border-rule rounded-lg px-3 py-2 text-sm text-ink font-mono font-medium focus:bg-surface transition-colors"
              >
                <option value={0.5}>0.5% (Conservative)</option>
                <option value={1.0}>1.0% (Standard prop)</option>
                <option value={1.5}>1.5% (Moderate)</option>
                <option value={2.0}>2.0% (Max volatility)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="calc-stop-loss" className="block text-xs text-ink-secondary font-semibold">
                Stop loss ({pair === "XAUUSD" ? "points" : "pips"})
              </label>
              <input
                id="calc-stop-loss"
                type="number"
                min={5}
                max={200}
                value={stopLossPips}
                onChange={(e) => setStopLossPips(Math.max(1, Number(e.target.value) || 1))}
                className="w-full min-h-[44px] bg-inset border border-rule rounded-lg px-3 py-2 text-sm text-ink font-mono font-medium tabular-nums focus:bg-surface transition-colors"
              />
            </div>
          </div>

          <div className="p-4 rounded-lg bg-[#FFFBEB] border border-amber-200 flex items-start gap-2.5 text-xs text-[#92400E] leading-relaxed">
            <AlertCircle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>High-impact release rule:</strong> During NFP and CPI prints, broker spreads commonly widen 2x to 5x. Reducing standard size by 40% absorbs initial slippage wicks.
            </p>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-inset border border-rule space-y-4">
          <div className="grid grid-cols-2 gap-4 pb-3 border-b border-rule">
            <div>
              <div className="text-xs text-ink-muted">Max risk</div>
              <div className="text-lg font-bold text-ink font-mono tabular-nums mt-0.5">
                ${riskAmount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </div>
            <div>
              <div className="text-xs text-ink-muted">Standard size</div>
              <div className="text-lg font-bold text-ink-secondary font-mono tabular-nums mt-0.5">
                {calculatedLots.toFixed(2)} lots
              </div>
            </div>
          </div>

          <div className="bg-[#F0FDFA] p-3.5 rounded-lg border border-teal-200 space-y-1">
            <div className="text-xs font-semibold text-[#0F766E] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Recommended news size ({pair})</span>
            </div>
            <div className="text-2xl font-bold text-[#0F766E] font-mono tabular-nums">
              {safeNewsLots.toFixed(2)} lots
            </div>
          </div>

          <a
            href="https://journex-khaki.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 min-h-[44px] rounded-lg bg-ink hover:bg-accent text-white font-semibold text-xs transition-colors"
          >
            <span>Journal &amp; execute via Journex</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
