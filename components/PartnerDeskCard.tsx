import { ArrowRight, ExternalLink, BookOpen } from "lucide-react";

const PROP_URL = process.env.NEXT_PUBLIC_PROP_AFFILIATE_URL;
const PROP_NAME = process.env.NEXT_PUBLIC_PROP_AFFILIATE_NAME || "Funded Trading Partner";
const BROKER_URL = process.env.NEXT_PUBLIC_BROKER_AFFILIATE_URL;
const BROKER_NAME = process.env.NEXT_PUBLIC_BROKER_AFFILIATE_NAME || "Regulated FX Broker";

export default function PartnerDeskCard() {
  return (
    <section
      aria-label="Trading Execution and Journal Tools"
      className="rounded-xl border border-rule bg-surface p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-rule pb-3">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-accent" aria-hidden="true" />
          <h2 className="text-sm font-bold text-ink">Execution &amp; Performance Desk</h2>
        </div>
        <span className="text-xs text-ink-muted">
          Affiliate &amp; partner disclosure
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <a
          href="https://journex-khaki.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-lg bg-inset border border-rule hover:border-ink-muted transition-colors flex items-center justify-between gap-4 group"
        >
          <div className="space-y-1">
            <div className="text-xs font-semibold text-accent">Trading Journal</div>
            <div className="text-sm font-bold text-ink group-hover:text-accent transition-colors">
              Track CPI, NFP &amp; XAUUSD trades in Journex
            </div>
            <p className="text-xs text-ink-secondary">
              Log macro setups, news slippage, and drawdown metrics across your accounts.
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-accent shrink-0" aria-hidden="true" />
        </a>

        {PROP_URL ? (
          <a
            href={PROP_URL}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="p-4 rounded-lg bg-inset border border-rule hover:border-ink-muted transition-colors flex items-center justify-between gap-4 group"
          >
            <div className="space-y-1">
              <div className="text-xs font-semibold text-[#0F766E]">Partner Program</div>
              <div className="text-sm font-bold text-ink group-hover:text-accent transition-colors">
                {PROP_NAME}
              </div>
              <p className="text-xs text-ink-secondary">
                Compare funded account rules and news-trading allowances before trading releases.
              </p>
            </div>
            <ExternalLink className="w-4 h-4 text-ink-muted group-hover:text-accent shrink-0" aria-hidden="true" />
          </a>
        ) : BROKER_URL ? (
          <a
            href={BROKER_URL}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="p-4 rounded-lg bg-inset border border-rule hover:border-ink-muted transition-colors flex items-center justify-between gap-4 group"
          >
            <div className="space-y-1">
              <div className="text-xs font-semibold text-[#0F766E]">Partner Broker</div>
              <div className="text-sm font-bold text-ink group-hover:text-accent transition-colors">
                {BROKER_NAME}
              </div>
              <p className="text-xs text-ink-secondary">
                Low-spread execution desk for Gold, EUR/USD, and G10 macro volatility.
              </p>
            </div>
            <ExternalLink className="w-4 h-4 text-ink-muted group-hover:text-accent shrink-0" aria-hidden="true" />
          </a>
        ) : (
          <a
            href="/guides/how-to-trade-nfp-prop-firm-rules"
            className="p-4 rounded-lg bg-inset border border-rule hover:border-ink-muted transition-colors flex items-center justify-between gap-4 group"
          >
            <div className="space-y-1">
              <div className="text-xs font-semibold text-[#92400E]">Risk Guide</div>
              <div className="text-sm font-bold text-ink group-hover:text-accent transition-colors">
                Prop-Firm News &amp; Slippage Playbook
              </div>
              <p className="text-xs text-ink-secondary">
                Learn how to size around NFP, CPI, and FOMC spread spikes without breaching drawdown.
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-accent shrink-0" aria-hidden="true" />
          </a>
        )}
      </div>
    </section>
  );
}
