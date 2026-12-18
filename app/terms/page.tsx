import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Use | MacroPulse Wire",
  description:
    "Terms of Use governing access to MacroPulse Wire news briefings, economic calendar data, and risk calculation tools.",
};

export default function TermsPage() {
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
        <header className="space-y-2 border-b border-rule pb-6">
          <span className="text-xs font-mono text-ink-muted">Effective Date: December 2026</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
            Terms of Use
          </h1>
          <p className="text-sm text-ink-secondary leading-relaxed">
            By accessing or using MacroPulse Wire, you agree to these Terms of Use and our Risk Disclaimer.
          </p>
        </header>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-ink">
            1. Informational &amp; Educational Purpose
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            All briefings, calendar schedules, price pivot scenarios, sentiment models, and lot-size calculations on MacroPulse are provided strictly for informational and educational research. Nothing on this website constitutes financial, investment, tax, or legal advice.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-rule">
          <h2 className="font-serif text-xl font-semibold text-ink">
            2. Accuracy &amp; Availability of Market Data
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Market quotes, economic calendar schedules, and RSS headlines are aggregated from third-party providers and public statistical feeds. Data may be delayed, cached, or temporarily unavailable. You are responsible for verifying live quotes and official release numbers with your broker or primary source before placing any trade.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-rule">
          <h2 className="font-serif text-xl font-semibold text-ink">
            3. Acceptable Use &amp; Intellectual Property
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Original MacroPulse commentary, layout, and tools may be viewed for personal, non-commercial use. Automated scraping, bulk redistribution, or framing of our pages without permission is prohibited. Third-party trademarks, charts (TradingView), and external RSS headlines remain the property of their respective owners.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-rule">
          <h2 className="font-serif text-xl font-semibold text-ink">
            4. Limitation of Liability
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            MacroPulse Media provides this website on an &quot;as is&quot; and &quot;as available&quot; basis without warranties of any kind. To the maximum extent permitted by law, MacroPulse Media is not liable for any trading losses, missed executions, slippage, or damages arising from the use of or reliance on content published on this site.
          </p>
        </section>
      </article>
    </div>
  );
}
