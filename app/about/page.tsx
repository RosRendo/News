import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "About & Editorial Methodology | MacroPulse Wire",
  description:
    "How MacroPulse translates economic calendar releases, central bank policy, and market quotes into plain-English cross-asset research.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-accent transition-colors py-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Live Wire</span>
        </Link>
      </div>

      <article className="rounded-xl border border-rule bg-surface p-6 sm:p-10 space-y-8">
        <header className="space-y-3 border-b border-rule pb-6">
          <span className="text-xs font-mono text-ink-muted">About MacroPulse Media</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
            Editorial Mission &amp; Data Methodology
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            MacroPulse is an independent macroeconomic intelligence publication built to help FX, commodity, and index traders understand why markets move around scheduled data releases.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="font-serif text-xl font-semibold text-ink">
            What We Publish
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Every major macro briefing follows a three-part structure designed for fast reading before and after high-impact prints:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm text-ink-secondary leading-relaxed">
            <li>
              <strong className="text-ink">1. What happened:</strong> Actual figures compared directly against consensus forecasts and prior releases.
            </li>
            <li>
              <strong className="text-ink">2. Why yields and prices moved:</strong> Plain-English explanation of the interest-rate, inflation, or central bank transmission channel.
            </li>
            <li>
              <strong className="text-ink">3. Cross-asset context:</strong> Key pivot zones and directional scenarios across Spot Gold (XAU/USD), G10 currencies, major equity indices, and digital assets.
            </li>
          </ul>
        </section>

        <section className="space-y-3 pt-4 border-t border-rule">
          <h2 className="font-serif text-xl font-semibold text-ink">
            Data Sources &amp; Attribution
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            MacroPulse combines official statistical agency and central bank releases (including the U.S. Bureau of Labor Statistics, Federal Reserve, European Central Bank, Bank of England, and Bank of Japan) with market feeds from Yahoo Finance, Gold-API, CNBC, TradingView embedded widgets, and weekly economic schedule feeds.
          </p>
          <p className="text-sm text-ink-secondary leading-relaxed">
            The Crowd Positioning Ledger pairs live spot quotes with modelled contrarian skew indicators for educational analysis and does not represent live proprietary broker order books.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-rule">
          <h2 className="font-serif text-xl font-semibold text-ink">
            How MacroPulse Is Supported
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Our research and tools, including the Economic Calendar and Prop-Firm News Guard Lot Size Calculator, are free to access. MacroPulse is supported by display advertising (Google AdSense) and transparent partner or product links such as our trading journal integration with Journex.
          </p>
        </section>

        <section className="pt-4 border-t border-rule flex flex-wrap gap-4 text-xs font-semibold">
          <Link href="/privacy-policy" className="text-accent hover:underline">
            Privacy Policy
          </Link>
          <Link href="/terms" className="text-accent hover:underline">
            Terms of Use
          </Link>
          <Link href="/disclaimer" className="text-accent hover:underline">
            Risk Disclaimer
          </Link>
        </section>
      </article>
    </div>
  );
}
