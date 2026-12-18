import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";

export const metadata: Metadata = {
  title: "Financial & Risk Disclaimer | MacroPulse Wire",
  description:
    "Important risk disclosure regarding leveraged Forex, commodities, indices, crypto trading, and affiliate or advertising relationships on MacroPulse.",
};

export default function DisclaimerPage() {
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

      <article className="rounded-xl border border-rule bg-surface p-6 sm:p-10 space-y-7">
        <header className="space-y-3 border-b border-rule pb-6">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FFFBEB] text-[#92400E] border border-amber-200 text-xs font-semibold">
            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>High-Risk Market Disclosure</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
            Financial &amp; Risk Disclaimer
          </h1>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Please read this disclosure carefully before using any macroeconomic analysis, pivot levels, or risk-sizing tools on MacroPulse Wire.
          </p>
        </header>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-ink">
            Not Financial or Investment Advice
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            MacroPulse is not a registered investment advisor, broker-dealer, or financial fiduciary. All articles, asset biases, pivot scenarios, and sentiment readings are general market commentary for educational and research purposes only and are not personalized recommendations to buy, sell, or hold any financial instrument.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-rule">
          <h2 className="font-serif text-xl font-semibold text-ink">
            Leveraged Trading Risk Warning
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Trading foreign exchange (Forex), spot metals (such as Gold and Silver), commodities, contracts for difference (CFDs), equity indices, and cryptocurrencies on margin carries a high level of risk and may not be suitable for all investors. High leverage can work against you as well as for you, and you could sustain a loss of some or all of your deposited capital.
          </p>
          <p className="text-sm text-ink-secondary leading-relaxed">
            During high-impact economic releases (such as CPI, Non-Farm Payrolls, and central bank rate decisions), spreads widen rapidly and orders may experience substantial slippage beyond stop-loss levels.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-rule">
          <h2 className="font-serif text-xl font-semibold text-ink">
            Calculator &amp; Model Limitations
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            The News Volatility Lot Size Calculator uses simplified standard pip-value assumptions ($10 per standard lot pip) and a 40% volatility buffer as an educational illustration. Actual contract specifications, tick values, account currencies, and prop-firm drawdown rules vary by broker and firm. Always confirm contract sizing directly in your trading platform.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-rule">
          <h2 className="font-serif text-xl font-semibold text-ink">
            Advertising &amp; Affiliate Disclosure
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            MacroPulse displays third-party advertisements (including Google AdSense) and may include partner or product links (such as Journex or trading platforms) from which MacroPulse Media may receive compensation at no additional cost to you.
          </p>
        </section>
      </article>
    </div>
  );
}
