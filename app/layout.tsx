import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import TickerTape from "@/components/TickerTape";
import Link from "next/link";
import { getSiteUrl } from "@/lib/siteUrl";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "MacroPulse | Global Forex & Macroeconomic News Intelligence",
  description:
    "Real-time Forex news, economic calendar deviation analysis, and daily macro bias. Verified financial facts and plain-English market breakdowns.",
  keywords: [
    "Forex news",
    "macroeconomic news",
    "economic calendar",
    "CPI inflation analysis",
    "Non farm payrolls forecast",
    "XAUUSD gold news",
    "central bank interest rates",
  ],
  other: {
    "google-adsense-account": "ca-pub-4146607505401554",
  },
  verification: {
    google: [
      "kE1zCb6y7Nk00nO1KnwQxQC0Ne6KrLHhgngyZadNTNI",
      "g1ijskH94XB80MMEooiJojbzDw1MvvZhgrUfh7okVOY",
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="google-adsense-account" content="ca-pub-4146607505401554" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Newsreader:opsz,wght@6..72,500;6..72,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4146607505401554"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-paper text-ink font-sans flex flex-col selection:bg-accent/15 selection:text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:bg-ink focus:text-white focus:rounded-md focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>
        <Navbar />
        <TickerTape />
        <main
          id="main-content"
          className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
        >
          {children}
        </main>
        <footer className="border-t border-rule bg-surface py-10 text-xs text-ink-muted mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-md">
                <div className="font-serif text-lg font-semibold text-ink tracking-tight">
                  MacroPulse Wire
                </div>
                <p className="text-ink-secondary text-xs leading-relaxed">
                  Independent macroeconomic intelligence, release deviation analysis, and cross-asset desk notes for FX, commodities, and index traders.
                </p>
              </div>
              <nav
                aria-label="Footer navigation"
                className="flex flex-wrap items-center gap-x-6 gap-y-2 text-ink-secondary font-medium text-xs"
              >
                <Link href="/" className="hover:text-accent transition-colors py-1">
                  Live Wire
                </Link>
                <Link href="/calendar" className="hover:text-accent transition-colors py-1">
                  Economic Calendar
                </Link>
                <Link href="/calculator" className="hover:text-accent transition-colors py-1">
                  Lot Size Guard
                </Link>
                <Link href="/guides" className="hover:text-accent transition-colors py-1">
                  Macro Guides
                </Link>
                <Link href="/bias/xauusd" className="hover:text-accent transition-colors py-1">
                  Gold (XAU/USD)
                </Link>
                <Link href="/bias/eurusd" className="hover:text-accent transition-colors py-1">
                  EUR/USD Bias
                </Link>
                <Link href="/about" className="hover:text-accent transition-colors py-1">
                  About
                </Link>
                <Link href="/privacy-policy" className="hover:text-accent transition-colors py-1">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="hover:text-accent transition-colors py-1">
                  Terms
                </Link>
                <Link href="/disclaimer" className="hover:text-accent transition-colors py-1">
                  Disclaimer
                </Link>
              </nav>
            </div>
            <div className="border-t border-rule pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-ink-muted">
              <p>
                &copy; {new Date().getFullYear()} MacroPulse Media. Data sourced from official statistical agencies and central bank publications.
              </p>
              <p>
                Educational &amp; macroeconomic research only. Not investment advice. Affiliate &amp; ad-supported publication.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
