import { NextResponse } from "next/server";
import { fetchLiveQuotes } from "@/lib/liveMarketService";

export const dynamic = "force-dynamic";

export interface LiveSentimentItem {
  pair: string;
  name: string;
  category: "FOREX" | "COMMODITY" | "EQUITY" | "CRYPTO";
  price: string;
  change: string;
  isUp: boolean;
  retailLongPct: number;
  retailShortPct: number;
  smartMoneyBias: "BULLISH" | "BEARISH" | "NEUTRAL";
  trapType: "BULL_TRAP_RISK" | "BEAR_TRAP_RISK" | "BALANCED";
  trapHeadline: string;
  rationale: string;
  contrarianSignal: "FADE_CROWD_SHORT" | "FADE_CROWD_BUY" | "RIDE_INSTITUTIONS";
  targetSlug: string;
}

interface PairConfig {
  pair: string;
  quoteKey: string;
  name: string;
  category: "FOREX" | "COMMODITY" | "EQUITY" | "CRYPTO";
  baseLong: number;
  priceSensitivity: number;
  targetSlug: string;
  institutionBase: "BULLISH" | "BEARISH" | "NEUTRAL";
}

const TRACKED_PAIRS: PairConfig[] = [
  { pair: "XAU/USD", quoteKey: "XAUUSD", name: "Spot Gold", category: "COMMODITY", baseLong: 82, priceSensitivity: 2.5, targetSlug: "us-core-cpi-inflation", institutionBase: "BEARISH" },
  { pair: "XAG/USD", quoteKey: "XAGUSD", name: "Spot Silver", category: "COMMODITY", baseLong: 79, priceSensitivity: 3.0, targetSlug: "us-core-cpi-inflation", institutionBase: "BEARISH" },
  { pair: "WTI Crude", quoteKey: "WTI", name: "Crude Oil", category: "COMMODITY", baseLong: 76, priceSensitivity: -2.0, targetSlug: "gold-bullion-demand-central-banks", institutionBase: "BEARISH" },
  { pair: "EUR/USD", quoteKey: "EURUSD", name: "Euro / U.S. Dollar", category: "FOREX", baseLong: 71, priceSensitivity: -3.0, targetSlug: "ecb-monetary-policy-rate-cuts", institutionBase: "BEARISH" },
  { pair: "GBP/USD", quoteKey: "GBPUSD", name: "British Pound / USD", category: "FOREX", baseLong: 67, priceSensitivity: -2.8, targetSlug: "boe-interest-rate-decision", institutionBase: "BEARISH" },
  { pair: "USD/JPY", quoteKey: "USDJPY", name: "U.S. Dollar / Japanese Yen", category: "FOREX", baseLong: 22, priceSensitivity: -3.5, targetSlug: "boj-yield-curve-control-intervention", institutionBase: "BULLISH" },
  { pair: "AUD/USD", quoteKey: "AUDUSD", name: "Australian Dollar / USD", category: "FOREX", baseLong: 64, priceSensitivity: -2.2, targetSlug: "rba-interest-rate-australian-dollar", institutionBase: "BEARISH" },
  { pair: "USD/CAD", quoteKey: "USDCAD", name: "U.S. Dollar / CAD", category: "FOREX", baseLong: 28, priceSensitivity: -2.5, targetSlug: "fed-fomc-interest-rate-projection", institutionBase: "BULLISH" },
  { pair: "USD/CHF", quoteKey: "USDCHF", name: "U.S. Dollar / Swiss Franc", category: "FOREX", baseLong: 31, priceSensitivity: -2.0, targetSlug: "fed-fomc-interest-rate-projection", institutionBase: "BULLISH" },
  { pair: "GBP/JPY", quoteKey: "GBPJPY", name: "British Pound / Yen", category: "FOREX", baseLong: 32, priceSensitivity: -3.0, targetSlug: "boe-interest-rate-decision", institutionBase: "BULLISH" },
  { pair: "EUR/JPY", quoteKey: "EURJPY", name: "Euro / Japanese Yen", category: "FOREX", baseLong: 36, priceSensitivity: -2.8, targetSlug: "ecb-monetary-policy-rate-cuts", institutionBase: "BULLISH" },
  { pair: "NVDA", quoteKey: "NVDA", name: "Nvidia Corp", category: "EQUITY", baseLong: 34, priceSensitivity: 1.5, targetSlug: "nasdaq-rate-sensitivity-earnings", institutionBase: "BULLISH" },
  { pair: "US100", quoteKey: "US100", name: "Nasdaq 100 Index", category: "EQUITY", baseLong: 44, priceSensitivity: 1.8, targetSlug: "nasdaq-rate-sensitivity-earnings", institutionBase: "BULLISH" },
  { pair: "US500", quoteKey: "US500", name: "S&P 500 Index", category: "EQUITY", baseLong: 58, priceSensitivity: 1.2, targetSlug: "nasdaq-rate-sensitivity-earnings", institutionBase: "NEUTRAL" },
  { pair: "BTC/USD", quoteKey: "BTCUSD", name: "Bitcoin", category: "CRYPTO", baseLong: 76, priceSensitivity: 2.0, targetSlug: "fed-fomc-interest-rate-projection", institutionBase: "BEARISH" },
  { pair: "ETH/USD", quoteKey: "ETHUSD", name: "Ethereum", category: "CRYPTO", baseLong: 73, priceSensitivity: 2.2, targetSlug: "fed-fomc-interest-rate-projection", institutionBase: "BEARISH" },
];

export async function GET() {
  const { quotes, isLive, updatedAt } = await fetchLiveQuotes();

  const items: LiveSentimentItem[] = TRACKED_PAIRS.map((config) => {
    const q = quotes[config.quoteKey];
    const price = q ? q.price : "N/A";
    const changePct = q ? q.changePctNum : 0;
    const isUp = q ? q.isUp : true;
    const change = q ? q.change : "0.00%";

    let computedLong = Math.round(config.baseLong + changePct * config.priceSensitivity);
    computedLong = Math.max(12, Math.min(89, computedLong));
    const computedShort = 100 - computedLong;

    let trapType: "BULL_TRAP_RISK" | "BEAR_TRAP_RISK" | "BALANCED" = "BALANCED";
    let trapHeadline = "Order Book Balanced";
    let rationale =
      "Modelled order-book flow shows balanced two-way positioning without extreme stop clusters.";
    let contrarianSignal: "FADE_CROWD_SHORT" | "FADE_CROWD_BUY" | "RIDE_INSTITUTIONS" =
      "RIDE_INSTITUTIONS";

    if (computedLong >= 68) {
      trapType = "BULL_TRAP_RISK";
      trapHeadline = `${computedLong}% Crowded Long: Bull Trap Risk`;
      rationale = `Modelled retail long exposure (${computedLong}%) leaves resting stop-losses exposed to institutional sweeps below key demand pivots.`;
      contrarianSignal = "FADE_CROWD_SHORT";
    } else if (computedShort >= 65) {
      trapType = "BEAR_TRAP_RISK";
      trapHeadline = `${computedShort}% Crowded Short: Short Squeeze Risk`;
      rationale = `Heavy retail short skew (${computedShort}%) increases short-covering risk if institutional desks absorb supply into higher levels.`;
      contrarianSignal = "FADE_CROWD_BUY";
    }

    return {
      pair: config.pair,
      name: config.name,
      category: config.category,
      price,
      change,
      isUp,
      retailLongPct: computedLong,
      retailShortPct: computedShort,
      smartMoneyBias: config.institutionBase,
      trapType,
      trapHeadline,
      rationale,
      contrarianSignal,
      targetSlug: config.targetSlug,
    };
  });

  return NextResponse.json(
    {
      items,
      isLivePrices: isLive,
      updatedAt,
      positioningType: "modelled-from-live-spot",
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
