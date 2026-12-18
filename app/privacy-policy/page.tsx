import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | MacroPulse Wire",
  description:
    "Privacy Policy for MacroPulse Wire, including Google AdSense advertising cookies, local browser storage, and third-party market widgets.",
};

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-sm text-ink-secondary leading-relaxed">
            MacroPulse Media respects your privacy. This policy explains what information is processed when you visit MacroPulse Wire, how advertising and market widgets work, and your choices.
          </p>
        </header>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-semibold text-ink">
            1. Information We Collect
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            MacroPulse does not require account registration to read news, view the economic calendar, or use the lot size calculator. Standard web server logs (such as IP address, browser type, referring URL, and request timestamps) may be processed temporarily by our hosting provider (Vercel) for security, rate-limiting, and reliability.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-rule">
          <h2 className="font-serif text-xl font-semibold text-ink">
            2. Local Browser Storage
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            If you click the Save bookmark button on an article, your browser stores the saved article identifier locally via <code className="font-mono text-ink">localStorage</code> (<code className="font-mono text-ink">macropulse_saved_slugs</code>). This data stays on your device and is not transmitted to our servers.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-rule">
          <h2 className="font-serif text-xl font-semibold text-ink">
            3. Google AdSense &amp; Advertising Cookies
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            MacroPulse uses Google AdSense (publisher ID <code className="font-mono text-ink">ca-pub-4146607505401554</code>) to serve display advertisements. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.
          </p>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visit to MacroPulse and other sites on the Internet. You may opt out of personalized advertising by visiting{" "}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline hover:no-underline"
            >
              Google Ads Settings
            </a>{" "}
            or{" "}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline hover:no-underline"
            >
              aboutads.info
            </a>
            .
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-rule">
          <h2 className="font-serif text-xl font-semibold text-ink">
            4. Third-Party Embedded Widgets &amp; External Links
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Our market ticker tape and price charts load embedded scripts from TradingView. Interacting with TradingView widgets or clicking external RSS news headlines or partner links (such as Journex) is governed by those third parties&apos; respective privacy policies.
          </p>
        </section>

        <section className="space-y-2 pt-4 border-t border-rule">
          <h2 className="font-serif text-xl font-semibold text-ink">
            5. Your Rights &amp; Policy Updates
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Depending on your jurisdiction (including EEA/UK GDPR and California CCPA), you may clear cookies and site storage in your browser settings at any time and manage ad personalization preferences via Google Ads Settings. We may update this Privacy Policy as our platform evolves; updates take effect when posted on this page.
          </p>
        </section>
      </article>
    </div>
  );
}
