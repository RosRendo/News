import type { Metadata } from "next";
import Link from "next/link";
import MacroRiskCalculator from "@/components/MacroRiskCalculator";
import AdSlot from "@/components/AdSlot";
import PartnerDeskCard from "@/components/PartnerDeskCard";
import JsonLd from "@/components/JsonLd";
import { getSiteUrl } from "@/lib/siteUrl";
import { ArrowRight } from "lucide-react";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "Prop-Firm News Lot Size Calculator (XAUUSD, EURUSD, GBPUSD) | MacroPulse",
  description:
    "Free Forex and Gold (XAU/USD) lot size calculator with a built-in 40% high-impact news slippage buffer to protect funded prop-firm accounts during CPI, NFP, and FOMC.",
  keywords: [
    "prop firm lot size calculator",
    "xauusd lot size calculator",
    "forex news risk calculator",
    "position size calculator gold",
    "news trading drawdown guard",
  ],
};

export default function CalculatorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "MacroPulse Prop-Firm News Lot Size Calculator",
    url: `${siteUrl}/calculator`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
    description:
      "Position sizing calculator for XAUUSD, EURUSD, and GBPUSD with a 40% high-impact news slippage buffer.",
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <JsonLd data={jsonLd} />

      <header className="space-y-3 border-b border-rule pb-6">
        <span className="text-xs font-mono text-ink-muted">Position Sizing Tool</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
          Prop-Firm News Lot Size Calculator
        </h1>
        <p className="text-sm sm:text-base text-ink-secondary max-w-2xl leading-relaxed">
          Calculate exact lot sizing for Spot Gold (XAU/USD), EUR/USD, and GBP/USD with a 40% volatility buffer designed to absorb spread widening during CPI, NFP, and central bank announcements.
        </p>
      </header>

      <MacroRiskCalculator />

      <AdSlot />

      <PartnerDeskCard />

      <section className="rounded-xl border border-rule bg-surface p-6 sm:p-8 space-y-6">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Why Standard Lot Sizing Fails During High-Impact News
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-rule text-sm text-ink-secondary leading-relaxed">
          <div className="md:pr-6 space-y-1.5">
            <h3 className="font-bold text-ink text-xs">1. Spread Expansion</h3>
            <p>
              Seconds before major releases like U.S. CPI or Non-Farm Payrolls, liquidity providers pull resting quotes, widening spreads 2x to 5x on Gold and FX majors.
            </p>
          </div>
          <div className="md:px-6 space-y-1.5">
            <h3 className="font-bold text-ink text-xs">2. Stop-Loss Slippage</h3>
            <p>
              Stop orders fill at the next available market price, meaning a planned 1.0% loss can quickly execute at 1.5% to 1.8% during fast spikes.
            </p>
          </div>
          <div className="md:pl-6 space-y-1.5">
            <h3 className="font-bold text-ink text-xs">3. The 40% News Buffer</h3>
            <p>
              Reducing standard lot size by 40% creates breathing room so unexpected slippage does not breach your firm&apos;s maximum daily drawdown limit.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-rule flex flex-wrap items-center justify-between gap-4 text-xs">
          <Link
            href="/calendar"
            className="font-semibold text-accent hover:underline inline-flex items-center gap-1"
          >
            <span>Check this week&apos;s high-impact calendar</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/guides/how-to-trade-nfp-prop-firm-rules"
            className="font-semibold text-ink hover:text-accent inline-flex items-center gap-1"
          >
            <span>Read the Prop-Firm NFP Guide</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
