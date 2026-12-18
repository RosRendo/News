export interface MacroGuide {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  summary: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  relatedPairs: string[];
}

export const MACRO_GUIDES: MacroGuide[] = [
  {
    slug: "how-us-cpi-moves-gold-xauusd",
    title: "How U.S. CPI Inflation Prints Move Spot Gold (XAU/USD) and the Dollar",
    category: "Inflation & Metals",
    readTime: "6 min read",
    publishedAt: "2026-12-01",
    summary:
      "A practical breakdown of why U.S. Consumer Price Index (CPI) surprises reprice 2-Year and 10-Year Treasury yields within seconds, and how that transmission drives Spot Gold and DXY.",
    keyTakeaways: [
      "Core CPI MoM matters more to the Federal Reserve than headline CPI because it strips out volatile food and energy swings.",
      "A hotter-than-expected Core CPI print pushes U.S. real yields and DXY higher, which usually pressures XAU/USD lower.",
      "A cooler Core CPI print weakens rate-hike or higher-for-longer pricing, compressing real yields and lifting Gold.",
      "Initial 1-minute spikes often sweep both sides of the range before the 15-minute bond market trend settles.",
    ],
    sections: [
      {
        heading: "Why Gold Reacts to Inflation Through Real Yields",
        paragraphs: [
          "Many new traders assume high inflation automatically sends Gold higher because bullion is considered an inflation hedge. In modern FX and futures markets, the short-term reaction works in the opposite direction.",
          "When U.S. CPI prints hotter than the consensus forecast, bond desks price fewer Federal Reserve rate cuts or higher terminal interest rates. Because Gold pays zero yield, rising U.S. 2-Year and 10-Year Treasury real yields increase the opportunity cost of holding bullion, triggering algorithmic selling in XAU/USD and buying in the U.S. Dollar Index (DXY).",
        ],
      },
      {
        heading: "Which CPI Line Items Institutional Desks Read First",
        paragraphs: [
          "At 13:30 GMT (08:30 ET), automated desks parse four numbers simultaneously: Headline CPI (MoM and YoY) and Core CPI (MoM and YoY). Core CPI excludes food and energy and is the cleaner gauge of persistent services inflation.",
          "If Headline and Core diverge, the market almost always follows Core CPI MoM and Supercore services (services excluding housing and energy). A +0.1% surprise on Core MoM (for example 0.4% actual vs. 0.3% forecast) is enough to move XAU/USD by $20 to $45 within minutes.",
        ],
      },
      {
        heading: "Managing Spread Widening and Whipsaws at Release",
        paragraphs: [
          "During the first 30 to 90 seconds after CPI drops, liquidity providers pull resting orders, causing Gold and major FX spreads to widen 2x to 5x. Market orders placed during that window often suffer heavy slippage.",
          "Waiting for the first 15-minute candle close after the release allows the bond market (US10Y and US02Y) to confirm direction before risking capital. If you trade around the release on a funded account, sizing down by 40% via the Lot Size Guard helps prevent sudden wicks from breaching daily drawdown limits.",
        ],
      },
    ],
    relatedPairs: ["XAUUSD", "EURUSD", "USDJPY", "US100"],
  },
  {
    slug: "how-to-trade-nfp-prop-firm-rules",
    title: "Trading Non-Farm Payrolls (NFP) Without Violating Prop-Firm Drawdown Rules",
    category: "Prop-Firm Risk",
    readTime: "5 min read",
    publishedAt: "2026-12-03",
    summary:
      "How to read the three components of the U.S. monthly jobs report and protect funded accounts from news-window slippage, spread spikes, and two-way liquidity sweeps.",
    keyTakeaways: [
      "Always check three figures on NFP Friday: Non-Farm Payrolls change, Unemployment Rate, and Average Hourly Earnings.",
      "Prior-month revisions frequently reverse the initial headline spike within 5 minutes.",
      "Many proprietary trading firms restrict opening or closing trades within 2 to 5 minutes before and after high-impact USD releases.",
      "Cutting standard lot size by 40% compensates for wider spreads and slippage during volatile sessions.",
    ],
    sections: [
      {
        heading: "The Three Numbers That Decide NFP Direction",
        paragraphs: [
          "Non-Farm Payrolls (released on the first Friday of each month at 13:30 GMT) is rarely a single-number trade. Institutional desks weigh headline payrolls alongside the Unemployment Rate and Average Hourly Earnings (wage inflation).",
          "A strong payrolls number paired with an unexpected uptick in the Unemployment Rate or soft wage growth often produces a sharp initial USD rally followed by a complete reversal once traders digest the labor-slack details.",
        ],
      },
      {
        heading: "Common Prop-Firm News Rules to Check First",
        paragraphs: [
          "Before entering any position on NFP day, verify whether your prop firm enforces a news blackout window on evaluation or funded accounts. Some firms prohibit executing orders 2 minutes before through 2 minutes after red-folder releases, while others allow holding trades opened hours earlier.",
          "Even when news trading is permitted, trailing daily drawdown calculations usually include floating equity and widened spreads. A normal 20-pip stop-loss can experience 8 to 15 pips of slippage at 13:30 GMT, turning a planned 1% risk into a 1.7% loss.",
        ],
      },
      {
        heading: "A Disciplined Pre-NFP Checklist",
        paragraphs: [
          "Map your pre-release London high and low 30 minutes before the print. If you want exposure without blind guessing, wait 15 minutes post-release for spreads to normalize, then trade pullbacks toward the session pivot rather than chasing the first spike.",
          "Use the News Volatility Lot Size Calculator to apply a 40% buffer to your normal lot size whenever trading high-impact macro days.",
        ],
      },
    ],
    relatedPairs: ["XAUUSD", "EURUSD", "GBPUSD", "USDJPY"],
  },
  {
    slug: "central-bank-rate-differentials-forex",
    title: "How Central Bank Rate Differentials Drive EUR/USD, GBP/USD, and USD/JPY",
    category: "Central Banks & FX",
    readTime: "5 min read",
    publishedAt: "2026-12-06",
    summary:
      "Why currency trends follow expected interest-rate paths between the Fed, ECB, BoE, and BoJ rather than isolated economic headlines.",
    keyTakeaways: [
      "FX pairs price the relative gap between two central banks, not one economy in isolation.",
      "Bond market forward pricing (2-Year yield spreads) usually moves before spot FX catches up.",
      "Rate-cut surprises or hawkish press conferences shift multi-week currency trends.",
    ],
    sections: [
      {
        heading: "It Is Always a Relative Game",
        paragraphs: [
          "A currency pair compares two monetary regimes at once. Even if Eurozone growth is soft, EUR/USD can rally if markets suddenly price faster Federal Reserve rate cuts than European Central Bank cuts.",
          "Tracking the spread between U.S. 2-Year Treasury yields and German 2-Year Bund yields gives a clear structural compass for EUR/USD. When that spread widens in favor of the U.S., rallies in EUR/USD typically meet institutional selling.",
        ],
      },
      {
        heading: "Why Statement Tone Beats the Rate Decision",
        paragraphs: [
          "In most central bank meetings (FOMC, ECB, BoE, BoJ, RBA), the headline rate decision is already 85% to 95% priced into swap markets before the announcement.",
          "The real volatility comes from updated economic projections (such as the Fed Dot Plot) and the Governor's press conference 30 minutes later. Any shift in forward guidance about the pace of future cuts or hikes immediately reprices FX carry pairs like USD/JPY and GBP/JPY.",
        ],
      },
    ],
    relatedPairs: ["EURUSD", "GBPUSD", "USDJPY", "AUDUSD"],
  },
  {
    slug: "reading-retail-sentiment-liquidity-sweeps",
    title: "Using Retail Positioning Extremes to Avoid Stop-Hunt Liquidity Traps",
    category: "Order Flow & Positioning",
    readTime: "4 min read",
    publishedAt: "2026-12-10",
    summary:
      "Why crowded retail long or short positioning near major support and resistance levels creates predictable liquidity sweeps before real macro moves begin.",
    keyTakeaways: [
      "When 70% to 85% of retail traders lean one way, resting stop-losses cluster tightly behind obvious round numbers.",
      "Institutional desks need opposing liquidity to fill large positions, often sweeping retail stops first.",
      "Combining macro fundamental bias with extreme retail skew filters out low-probability counter-trend entries.",
    ],
    sections: [
      {
        heading: "Why the Crowd Often Gets Caught at Turning Points",
        paragraphs: [
          "Retail traders frequently try to pick exact tops and bottoms during strong macro trends, adding to losing positions and placing tight stop-losses just beyond psychological handles like 1.0900 on EUR/USD, 160.00 on USD/JPY, or $3,400 on Gold.",
          "Those clustered stop orders create concentrated pools of liquidity. When fundamental yield spreads already favor one direction, price frequently pushes just far enough to trigger the crowd's stops before reversing or continuing in the institutional direction.",
        ],
      },
      {
        heading: "Combining Positioning With Macro Catalysts",
        paragraphs: [
          "Sentiment alone is never a standalone trade trigger; a market can stay overbought or oversold for weeks. Positioning works best when paired with an upcoming catalyst from the Economic Calendar and clear technical pivot levels.",
          "When macro fundamentals align against an 80% crowded retail bias, waiting for a break of structure or failed sweep gives far cleaner risk-to-reward than joining the crowded side.",
        ],
      },
    ],
    relatedPairs: ["XAUUSD", "EURUSD", "USDJPY", "BTCUSD"],
  },
];

export function getGuideBySlug(slug: string): MacroGuide | undefined {
  return MACRO_GUIDES.find((g) => g.slug === slug);
}
