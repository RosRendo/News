import { EconomicEvent, AssetImpact, Currency, ImpactLevel } from "./types";
import { SAMPLE_EVENTS } from "./newsData";

export interface MarketQuote {
  symbol: string;
  name: string;
  price: string;
  rawPrice: number;
  change: string;
  changePctNum: number;
  isUp: boolean;
}

export interface LiveWireItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  currency: string;
  time: string;
  source: string;
  url?: string;
  isExternal?: boolean;
  score?: number;
  detectedType?: "TECH" | "MACRO" | "FOREX" | "COMMODITY";
}

interface SymbolDef {
  yahooSymbol: string;
  name: string;
  prefix?: string;
  decimals: number;
  fallbackPrice: string;
  fallbackRaw: number;
  fallbackChange: string;
  fallbackChangeNum: number;
  fallbackUp: boolean;
}

const SYMBOL_CONFIG: Record<string, SymbolDef> = {
  XAUUSD: { yahooSymbol: "GC=F", name: "Spot Gold", prefix: "$", decimals: 2, fallbackPrice: "$3,463.00", fallbackRaw: 3463.0, fallbackChange: "-3.57%", fallbackChangeNum: -3.57, fallbackUp: false },
  XAGUSD: { yahooSymbol: "SI=F", name: "Spot Silver", prefix: "$", decimals: 2, fallbackPrice: "$39.42", fallbackRaw: 39.42, fallbackChange: "+1.85%", fallbackChangeNum: 1.85, fallbackUp: true },
  DXY: { yahooSymbol: "DX-Y.NYB", name: "US Dollar Index", decimals: 2, fallbackPrice: "104.48", fallbackRaw: 104.48, fallbackChange: "+0.65%", fallbackChangeNum: 0.65, fallbackUp: true },
  EURUSD: { yahooSymbol: "EURUSD=X", name: "Euro / USD", decimals: 4, fallbackPrice: "1.0892", fallbackRaw: 1.0892, fallbackChange: "-0.76%", fallbackChangeNum: -0.76, fallbackUp: false },
  GBPUSD: { yahooSymbol: "GBPUSD=X", name: "Pound / USD", decimals: 4, fallbackPrice: "1.3023", fallbackRaw: 1.3023, fallbackChange: "-0.45%", fallbackChangeNum: -0.45, fallbackUp: false },
  USDJPY: { yahooSymbol: "JPY=X", name: "USD / Yen", decimals: 2, fallbackPrice: "159.18", fallbackRaw: 159.18, fallbackChange: "+0.42%", fallbackChangeNum: 0.42, fallbackUp: true },
  AUDUSD: { yahooSymbol: "AUDUSD=X", name: "AUD / USD", decimals: 4, fallbackPrice: "0.6542", fallbackRaw: 0.6542, fallbackChange: "+0.28%", fallbackChangeNum: 0.28, fallbackUp: true },
  NZDUSD: { yahooSymbol: "NZDUSD=X", name: "NZD / USD", decimals: 4, fallbackPrice: "0.5890", fallbackRaw: 0.589, fallbackChange: "-0.12%", fallbackChangeNum: -0.12, fallbackUp: false },
  USDCAD: { yahooSymbol: "CAD=X", name: "USD / CAD", decimals: 4, fallbackPrice: "1.3850", fallbackRaw: 1.385, fallbackChange: "-0.15%", fallbackChangeNum: -0.15, fallbackUp: false },
  USDCHF: { yahooSymbol: "CHF=X", name: "USD / Swiss Franc", decimals: 4, fallbackPrice: "0.8920", fallbackRaw: 0.892, fallbackChange: "+0.18%", fallbackChangeNum: 0.18, fallbackUp: true },
  GBPJPY: { yahooSymbol: "GBPJPY=X", name: "GBP / JPY", decimals: 2, fallbackPrice: "207.31", fallbackRaw: 207.31, fallbackChange: "+0.35%", fallbackChangeNum: 0.35, fallbackUp: true },
  EURJPY: { yahooSymbol: "EURJPY=X", name: "EUR / JPY", decimals: 2, fallbackPrice: "174.12", fallbackRaw: 174.12, fallbackChange: "+0.19%", fallbackChangeNum: 0.19, fallbackUp: true },
  US10Y: { yahooSymbol: "^TNX", name: "US 10-Yr Yield", decimals: 3, fallbackPrice: "4.942%", fallbackRaw: 4.942, fallbackChange: "+0.61%", fallbackChangeNum: 0.61, fallbackUp: true },
  US100: { yahooSymbol: "^NDX", name: "Nasdaq 100", decimals: 2, fallbackPrice: "26,787.12", fallbackRaw: 26787.12, fallbackChange: "+7.02%", fallbackChangeNum: 7.02, fallbackUp: true },
  US500: { yahooSymbol: "^GSPC", name: "S&P 500 Index", decimals: 2, fallbackPrice: "6,012.40", fallbackRaw: 6012.4, fallbackChange: "+0.54%", fallbackChangeNum: 0.54, fallbackUp: true },
  NVDA: { yahooSymbol: "NVDA", name: "Nvidia", prefix: "$", decimals: 2, fallbackPrice: "$142.80", fallbackRaw: 142.8, fallbackChange: "+30.40%", fallbackChangeNum: 30.4, fallbackUp: true },
  WTI: { yahooSymbol: "CL=F", name: "WTI Crude Oil", prefix: "$", decimals: 2, fallbackPrice: "$72.40", fallbackRaw: 72.4, fallbackChange: "+0.85%", fallbackChangeNum: 0.85, fallbackUp: true },
  BTCUSD: { yahooSymbol: "BTC-USD", name: "Bitcoin", prefix: "$", decimals: 2, fallbackPrice: "$61,460.39", fallbackRaw: 61460.39, fallbackChange: "+0.49%", fallbackChangeNum: 0.49, fallbackUp: true },
  ETHUSD: { yahooSymbol: "ETH-USD", name: "Ethereum", prefix: "$", decimals: 2, fallbackPrice: "$3,480.50", fallbackRaw: 3480.5, fallbackChange: "+1.65%", fallbackChangeNum: 1.65, fallbackUp: true },
};

function buildFallbackQuotes(): Record<string, MarketQuote> {
  const map: Record<string, MarketQuote> = {};
  for (const [key, cfg] of Object.entries(SYMBOL_CONFIG)) {
    map[key] = {
      symbol: key,
      name: cfg.name,
      price: cfg.fallbackPrice,
      rawPrice: cfg.fallbackRaw,
      change: cfg.fallbackChange,
      changePctNum: cfg.fallbackChangeNum,
      isUp: cfg.fallbackUp,
    };
  }
  return map;
}

let quotesCache: { quotes: Record<string, MarketQuote>; isLive: boolean; updatedAt: string; ts: number } = {
  quotes: buildFallbackQuotes(),
  isLive: false,
  updatedAt: new Date().toISOString(),
  ts: 0,
};
const QUOTES_TTL_MS = 15 * 1000;

async function fetchSpotGoldOverride(
  futuresQuote?: MarketQuote
): Promise<MarketQuote | null> {
  // 1. Optional Twelve Data API key (exact Spot XAU/USD + daily %)
  const tdKey = process.env.TWELVEDATA_API_KEY;
  if (tdKey) {
    try {
      const res = await fetch(
        `https://api.twelvedata.com/quote?symbol=XAU/USD&apikey=${encodeURIComponent(tdKey)}`,
        { signal: AbortSignal.timeout(4000), cache: "no-store" }
      );
      if (res.ok) {
        const d = await res.json();
        const cur = Number(d?.close);
        const pct = Number(d?.percent_change);
        if (Number.isFinite(cur) && cur > 500) {
          const changePctNum = Number.isFinite(pct) ? pct : futuresQuote?.changePctNum ?? 0;
          const isUp = changePctNum >= 0;
          return {
            symbol: "XAUUSD",
            name: "Spot Gold",
            price: `$${cur.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
            rawPrice: cur,
            change: `${isUp ? "+" : ""}${changePctNum.toFixed(2)}%`,
            changePctNum,
            isUp,
          };
        }
      }
    } catch {
      // fall through to public spot endpoint
    }
  }

  // 2. Public no-key Spot Gold feed (gold-api.com)
  try {
    const res = await fetch("https://api.gold-api.com/price/XAU", {
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" },
      signal: AbortSignal.timeout(4000),
      cache: "no-store",
    });
    if (res.ok) {
      const d = await res.json();
      const cur = Number(d?.price);
      if (Number.isFinite(cur) && cur > 500) {
        const changePctNum = futuresQuote?.changePctNum ?? 0;
        const isUp = changePctNum >= 0;
        return {
          symbol: "XAUUSD",
          name: "Spot Gold",
          price: `$${cur.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
          rawPrice: cur,
          change: `${isUp ? "+" : ""}${changePctNum.toFixed(2)}%`,
          changePctNum,
          isUp,
        };
      }
    }
  } catch {
    // fall back to Yahoo GC=F below
  }

  return null;
}

export async function fetchLiveQuotes(): Promise<{
  quotes: Record<string, MarketQuote>;
  isLive: boolean;
  updatedAt: string;
  cached: boolean;
}> {
  const now = Date.now();
  if (now - quotesCache.ts < QUOTES_TTL_MS && quotesCache.ts > 0) {
    return {
      quotes: quotesCache.quotes,
      isLive: quotesCache.isLive,
      updatedAt: quotesCache.updatedAt,
      cached: true,
    };
  }

  const results = await Promise.all(
    Object.entries(SYMBOL_CONFIG).map(async ([key, config]) => {
      try {
        const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(config.yahooSymbol)}?interval=1d`;
        const res = await fetch(url, {
          headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" },
          signal: AbortSignal.timeout(4500),
          cache: "no-store",
        });

        if (!res.ok) return null;
        const data = await res.json();
        const meta = data?.chart?.result?.[0]?.meta;
        if (!meta || typeof meta.regularMarketPrice !== "number") return null;

        const cur = meta.regularMarketPrice;
        const prev = meta.chartPreviousClose || meta.previousClose || cur;
        const changePctNum = prev ? ((cur - prev) / prev) * 100 : 0;
        const isUp = changePctNum >= 0;
        const changeStr = `${isUp ? "+" : ""}${changePctNum.toFixed(2)}%`;

        let formattedPrice: string;
        if (config.prefix === "$") {
          formattedPrice = `$${cur.toLocaleString("en-US", {
            minimumFractionDigits: config.decimals,
            maximumFractionDigits: config.decimals,
          })}`;
        } else if (config.yahooSymbol === "^TNX") {
          formattedPrice = `${cur.toFixed(config.decimals)}%`;
        } else {
          formattedPrice = cur.toLocaleString("en-US", {
            minimumFractionDigits: config.decimals,
            maximumFractionDigits: config.decimals,
          });
        }

        return {
          key,
          quote: {
            symbol: key,
            name: config.name,
            price: formattedPrice,
            rawPrice: cur,
            change: changeStr,
            changePctNum,
            isUp,
          },
        };
      } catch {
        return null;
      }
    })
  );

  const nextQuotes: Record<string, MarketQuote> = { ...quotesCache.quotes };
  let liveCount = 0;

  for (const item of results) {
    if (item && item.quote) {
      nextQuotes[item.key] = item.quote;
      liveCount++;
    }
  }

  // Prefer true Spot Gold (XAU/USD) over COMEX Gold Futures (GC=F)
  const yahooGoldQuote = results.find((r) => r?.key === "XAUUSD")?.quote;
  const spotGold = await fetchSpotGoldOverride(yahooGoldQuote);
  if (spotGold) {
    nextQuotes.XAUUSD = spotGold;
    liveCount++;
  } else if (yahooGoldQuote) {
    // Make clear when showing COMEX futures instead of spot
    nextQuotes.XAUUSD = {
      ...yahooGoldQuote,
      name: "Gold Futures (GC=F)",
    };
  }

  const updatedAt = new Date().toISOString();
  const isLive = liveCount > 0;
  quotesCache = {
    quotes: nextQuotes,
    isLive,
    updatedAt,
    ts: now,
  };

  return {
    quotes: nextQuotes,
    isLive,
    updatedAt,
    cached: false,
  };
}

export function decodeHtmlEntities(text: string): string {
  return text
    .replace(/<[^>]+>/g, "")
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .trim();
}

function scoreAndClassifyHeadline(title: string): {
  score: number;
  detectedType: "TECH" | "MACRO" | "FOREX" | "COMMODITY";
} {
  let score = 1;
  let detectedType: "TECH" | "MACRO" | "FOREX" | "COMMODITY" = "MACRO";
  const lower = title.toLowerCase();

  if (/nvidia|semiconductor|chips|ai\b|nasdaq|apple|microsoft|alphabet|google|meta|amazon/i.test(lower)) {
    score += 12;
    detectedType = "TECH";
    if (/surge|plunge|rally|record|billion|trillion|breakout|earnings|ceo/i.test(lower)) score += 8;
  }
  if (/fed\b|powell|rate cut|rate hike|fomc|inflation|cpi|ppi|pce|treasury|yield|jobs|nonfarm|ecb|boe|boj/i.test(lower)) {
    score += 15;
    detectedType = "MACRO";
    if (/surge|spike|slump|hawk|dove|unexpected|cut|hold/i.test(lower)) score += 8;
  }
  if (/gold|xau|silver|crude|oil|opec|dollar|dxy|euro|yen|pound|forex|currency/i.test(lower)) {
    score += 10;
    detectedType = /gold|silver|oil|crude/.test(lower) ? "COMMODITY" : "FOREX";
  }

  return { score, detectedType };
}

function parseRssXml(
  xml: string,
  sourceName: string,
  defaultCategory: string,
  defaultCurrency: string
): LiveWireItem[] {
  const items: LiveWireItem[] = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/gi;
  let match: RegExpExecArray | null;

  while ((match = itemRegex.exec(xml)) !== null && items.length < 8) {
    const itemBlock = match[1];
    const titleMatch = /<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/i.exec(itemBlock);
    const descMatch = /<description>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/description>/i.exec(itemBlock);
    const linkMatch = /<link>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/link>/i.exec(itemBlock);
    const dateMatch = /<pubDate>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/pubDate>/i.exec(itemBlock);

    if (!titleMatch?.[1]) continue;
    const title = decodeHtmlEntities(titleMatch[1]);
    if (title.length < 15) continue;

    const rawDesc = descMatch?.[1] ? decodeHtmlEntities(descMatch[1]) : "";
    const link = linkMatch?.[1] ? linkMatch[1].trim() : "";

    let timeStr = "Today";
    if (dateMatch?.[1]) {
      const d = new Date(dateMatch[1]);
      if (!Number.isNaN(d.getTime())) {
        const diffMins = Math.floor((Date.now() - d.getTime()) / 60000);
        if (diffMins < 60) timeStr = `${Math.max(1, diffMins)}m ago`;
        else if (diffMins < 1440) timeStr = `${Math.floor(diffMins / 60)}h ago`;
        else timeStr = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      }
    }

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "")
      .slice(0, 55);

    const { score, detectedType } = scoreAndClassifyHeadline(title);

    items.push({
      id: `rss-${slug}-${items.length}`,
      slug,
      title,
      summary: rawDesc.slice(0, 200) + (rawDesc.length > 200 ? "..." : ""),
      category: defaultCategory,
      currency: defaultCurrency,
      time: timeStr,
      source: sourceName,
      url: link || undefined,
      isExternal: Boolean(link),
      score,
      detectedType,
    });
  }

  return items;
}

let rssCache: { items: LiveWireItem[]; isLive: boolean; updatedAt: string; ts: number } = {
  items: [],
  isLive: false,
  updatedAt: new Date().toISOString(),
  ts: 0,
};
const RSS_TTL_MS = 90 * 1000;

export async function fetchLiveRssHeadlines(): Promise<{
  items: LiveWireItem[];
  isLive: boolean;
  updatedAt: string;
  cached: boolean;
}> {
  const now = Date.now();
  if (now - rssCache.ts < RSS_TTL_MS && rssCache.items.length > 0) {
    return {
      items: rssCache.items,
      isLive: rssCache.isLive,
      updatedAt: rssCache.updatedAt,
      cached: true,
    };
  }

  const feeds = [
    {
      url: "https://feeds.finance.yahoo.com/rss/2.0/headline?s=EURUSD=X,GBPUSD=X,GC=F,DX-Y.NYB&region=US&lang=en-US",
      source: "Yahoo Finance Wire",
      category: "FX & Commodities",
      currency: "USD",
    },
    {
      url: "https://www.cnbc.com/id/10000664/device/rss/rss.html",
      source: "CNBC Macro Desk",
      category: "Monetary Policy",
      currency: "USD",
    },
    {
      url: "https://www.cnbc.com/id/100003114/device/rss/rss.html",
      source: "CNBC Markets",
      category: "Global Markets",
      currency: "USD",
    },
  ];

  const responses = await Promise.all(
    feeds.map(async (f) => {
      try {
        const res = await fetch(f.url, {
          headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" },
          signal: AbortSignal.timeout(4500),
          cache: "no-store",
        });
        if (!res.ok) return [];
        const xml = await res.text();
        return parseRssXml(xml, f.source, f.category, f.currency);
      } catch {
        return [];
      }
    })
  );

  const seenTitles = new Set<string>();
  const externalItems: LiveWireItem[] = [];
  for (const list of responses) {
    for (const item of list) {
      const key = item.title.toLowerCase();
      if (!seenTitles.has(key)) {
        seenTitles.add(key);
        externalItems.push(item);
      }
    }
  }

  externalItems.sort((a, b) => (b.score || 0) - (a.score || 0));

  const updatedAt = new Date().toISOString();
  const isLive = externalItems.length > 0;
  rssCache = {
    items: externalItems,
    isLive,
    updatedAt,
    ts: now,
  };

  return {
    items: externalItems,
    isLive,
    updatedAt,
    cached: false,
  };
}

const BRIEFING_IMAGES = [
  "https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1400&q=80",
];

export async function buildLiveDailyBriefing(): Promise<EconomicEvent | null> {
  const [{ quotes, isLive: quotesLive }, { items: rssItems, isLive: rssLive }] = await Promise.all([
    fetchLiveQuotes(),
    fetchLiveRssHeadlines(),
  ]);

  if (!quotesLive && !rssLive) {
    return null;
  }

  const today = new Date();
  const dateStr = today.toISOString().split("T")[0];
  const formattedDate = today.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const dayOfWeek = today.toLocaleDateString("en-US", { weekday: "long" });
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24)
  );
  const dailyImage = BRIEFING_IMAGES[dayOfYear % BRIEFING_IMAGES.length];

  const gold = quotes.XAUUSD;
  const dxy = quotes.DXY;
  const eurusd = quotes.EURUSD;
  const usdjpy = quotes.USDJPY;
  const us10y = quotes.US10Y;
  const nvda = quotes.NVDA;

  const topStory = rssItems[0] || {
    title: `Live Market Desk (${formattedDate}): Gold at ${gold.price}, DXY at ${dxy.price}`,
    summary: `Cross-asset flows track Spot Gold at ${gold.price} (${gold.change}) and the U.S. Dollar Index at ${dxy.price} (${dxy.change}).`,
    source: "MacroPulse Desk",
    category: "Macro Intelligence",
    time: "Live",
    detectedType: "MACRO" as const,
  };

  const isTech = topStory.detectedType === "TECH";
  const dxyBullish = dxy.isUp;
  const goldBullish = gold.isUp;

  const primaryImpacts: AssetImpact[] = isTech
    ? [
        { asset: "Nasdaq (US100)", bias: quotes.US100.isUp ? "BULLISH" : "BEARISH", confidencePct: 82 },
        { asset: "Nvidia (NVDA)", bias: nvda.isUp ? "BULLISH" : "BEARISH", confidencePct: 80 },
      ]
    : [
        { asset: "U.S. Dollar (DXY)", bias: dxyBullish ? "BULLISH" : "BEARISH", confidencePct: 80 },
        { asset: "Gold (XAU)", bias: goldBullish ? "BULLISH" : "BEARISH", confidencePct: 78 },
      ];

  const utcTime = today.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });

  return {
    id: `live-briefing-${dateStr}`,
    slug: `daily-macro-briefing-${dateStr}`,
    title: topStory.title,
    country: isTech ? "United States" : "Global",
    currency: "USD",
    dayOfWeek,
    date: formattedDate,
    session: today.getUTCHours() >= 13 ? "NEW_YORK" : "LONDON",
    time: `Live (${utcTime} UTC)`,
    impact: "HIGH",
    category: topStory.category || "Macro Activity",
    readTime: "3 min read",
    author: "MacroPulse Live Wire",
    sourceAttribution: `Live Feed: ${topStory.source} & Yahoo Finance`,
    imageUrl: dailyImage,
    actual: isTech ? nvda.price : gold.price,
    forecast: isTech ? quotes.US100.change : dxy.price,
    previous: isTech ? nvda.change : gold.change,
    surpriseDeviation: Number((isTech ? nvda.changePctNum : gold.changePctNum).toFixed(2)),
    summaryWhatHappened:
      topStory.summary ||
      `Spot Gold is trading at ${gold.price} (${gold.change}) while DXY stands at ${dxy.price} (${dxy.change}) and US 10-Year yields sit at ${us10y.price}.`,
    whyMarketMoved: `Live market repricing across ${dxy.name} (${dxy.price}, ${dxy.change}) and ${us10y.name} (${us10y.price}) is steering cross-asset liquidity in EUR/USD (${eurusd.price}) and USD/JPY (${usdjpy.price}).`,
    fullArticle: [
      `Market snapshot as of ${formattedDate} at ${utcTime} UTC: ${topStory.title}.`,
      topStory.summary || `Global macro desks are actively repricing cross-asset positions around today's headline flow.`,
      `Spot Gold (XAU/USD) is currently quoted at ${gold.price} (${gold.change} on the session), while the U.S. Dollar Index (DXY) trades at ${dxy.price} (${dxy.change}) and the U.S. 10-Year Treasury yield sits at ${us10y.price}.`,
      `In G10 FX, EUR/USD is trading near ${eurusd.price} (${eurusd.change}) and USD/JPY is at ${usdjpy.price} (${usdjpy.change}). In equities, Nasdaq 100 sits at ${quotes.US100.price} (${quotes.US100.change}).`,
    ],
    primaryImpacts,
    assetReactions: {
      usd: dxyBullish ? "BULLISH" : "BEARISH",
      gold: goldBullish ? "BULLISH" : "BEARISH",
      equities: quotes.US100.isUp ? "BULLISH" : "BEARISH",
    },
    volatilityRisk: Math.abs(gold.changePctNum) > 1.5 || Math.abs(dxy.changePctNum) > 0.7 ? "EXTREME" : "ELEVATED",
    keyLevels: [
      {
        pair: "XAUUSD",
        bias: goldBullish ? "BULLISH" : "BEARISH",
        keyPivot: gold.price,
        tradeScenario: `Watch reaction around live spot ${gold.price}; sustained momentum favors ${goldBullish ? "continuation higher" : "retest of lower demand"}.`,
      },
      {
        pair: "EURUSD",
        bias: eurusd.isUp ? "BULLISH" : "BEARISH",
        keyPivot: eurusd.price,
        tradeScenario: `EUR/USD tracking ${eurusd.price} (${eurusd.change}) inversely to DXY (${dxy.price}).`,
      },
    ],
  };
}

interface ForexFactoryRawEvent {
  title: string;
  country: string;
  date: string;
  impact: string;
  forecast: string;
  previous: string;
}

function mapTitleToExistingSlug(title: string, currency: string): string {
  const t = title.toLowerCase();
  if (/cpi|ppi|pce|inflation|price index/i.test(t)) return "us-core-cpi-inflation";
  if (/non-farm|nonfarm|payroll|unemployment|employment|jolts|adp/i.test(t)) return "us-non-farm-payrolls";
  if (/jobless claims/i.test(t)) return "us-initial-jobless-claims-labor-slack";
  if (/retail sales/i.test(t)) return "us-retail-sales-consumer-resilience";
  if (/services pmi|ism services|non-manufacturing/i.test(t)) return "ism-services-pmi-expansion";
  if (/pmi|manufacturing|gdp/i.test(t)) return "ism-manufacturing-pmi-contraction";
  if (/fomc|fed|powell|federal funds/i.test(t)) return "fed-fomc-interest-rate-projection";
  if (currency === "GBP" || /boe|bank of england/i.test(t)) return "boe-interest-rate-decision";
  if (currency === "EUR" || /ecb|lagarde/i.test(t)) return "ecb-monetary-policy-rate-cuts";
  if (currency === "JPY" || /boj|bank of japan|ueda/i.test(t)) return "boj-yield-curve-control-intervention";
  if (currency === "AUD" || /rba|reserve bank of australia/i.test(t)) return "rba-interest-rate-australian-dollar";
  return "us-core-cpi-inflation";
}

function mapCurrencyToCountry(currency: string): string {
  const map: Record<string, string> = {
    USD: "United States",
    EUR: "Eurozone",
    GBP: "United Kingdom",
    JPY: "Japan",
    AUD: "Australia",
    CAD: "Canada",
    CHF: "Switzerland",
    NZD: "New Zealand",
    CNY: "China",
  };
  return map[currency] || currency;
}

const VALID_CURRENCIES = new Set(["USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "NZD"]);

let calendarCache: {
  events: EconomicEvent[];
  isLive: boolean;
  source: string;
  weekRange: string;
  updatedAt: string;
  ts: number;
} = {
  events: [],
  isLive: false,
  source: "Cached Baseline Schedule",
  weekRange: "Current Trading Week",
  updatedAt: new Date().toISOString(),
  ts: 0,
};
const CALENDAR_TTL_MS = 5 * 60 * 1000;

export async function fetchLiveCalendarEvents(): Promise<{
  events: EconomicEvent[];
  isLive: boolean;
  source: string;
  weekRange: string;
  updatedAt: string;
}> {
  const nowMs = Date.now();
  if (nowMs - calendarCache.ts < CALENDAR_TTL_MS && calendarCache.events.length > 0) {
    return calendarCache;
  }

  try {
    const res = await fetch("https://nfs.faireconomy.media/ff_calendar_thisweek.json", {
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" },
      signal: AbortSignal.timeout(4500),
      cache: "no-store",
    });

    if (res.ok) {
      const rawList = (await res.json()) as ForexFactoryRawEvent[];
      if (Array.isArray(rawList) && rawList.length > 0) {
        const mapped: EconomicEvent[] = rawList
          .filter((item) => VALID_CURRENCIES.has(item.country?.toUpperCase()))
          .filter((item) => item.impact === "High" || item.impact === "Medium")
          .slice(0, 40)
          .map((item, idx) => {
            const currency = item.country.toUpperCase() as Currency;
            const dt = new Date(item.date);
            const isValidDate = !Number.isNaN(dt.getTime());
            const dayOfWeek = isValidDate
              ? dt.toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" })
              : "Wednesday";
            const dateStr = isValidDate
              ? dt.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })
              : "This week";
            const timeUtc = isValidDate
              ? `${dt.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" })} GMT`
              : "TBD";
            const utcHour = isValidDate ? dt.getUTCHours() : 13;
            const session: "ASIAN" | "LONDON" | "NEW_YORK" =
              utcHour >= 12 ? "NEW_YORK" : utcHour >= 7 ? "LONDON" : "ASIAN";

            const impact: ImpactLevel = item.impact === "High" ? "HIGH" : "MEDIUM";
            const hasPassed = isValidDate && dt.getTime() < nowMs;
            const targetSlug = mapTitleToExistingSlug(item.title, currency);

            return {
              id: `ff-${idx}-${currency}-${item.title.slice(0, 12).replace(/\W/g, "")}`,
              slug: targetSlug,
              title: `${currency}: ${item.title}`,
              country: mapCurrencyToCountry(currency),
              currency,
              dayOfWeek,
              date: dateStr,
              session,
              time: `${dateStr} · ${timeUtc}`,
              impact,
              actual: hasPassed ? "Released" : null,
              forecast: item.forecast || "N/A",
              previous: item.previous || "N/A",
              volatilityRisk: impact === "HIGH" ? "EXTREME" : "ELEVATED",
              category: "Scheduled Macro Release",
              summaryWhatHappened: `Scheduled ${item.impact.toLowerCase()}-impact ${currency} release (${item.title}). Consensus forecast stands at ${item.forecast || "N/A"} vs. prior ${item.previous || "N/A"}.`,
              whyMarketMoved: `Deviations from ${item.forecast || "consensus"} typically reprice ${currency} rate expectations, sovereign yields, and Spot Gold (XAU/USD) at release.`,
              keyLevels: [
                {
                  pair: currency === "USD" ? "XAUUSD" : `${currency}USD`,
                  bias: "NEUTRAL",
                  keyPivot: "Release High/Low",
                  tradeScenario: `Watch 15-minute post-release range for confirmed institutional direction.`,
                },
              ],
            };
          });

        if (mapped.length > 0) {
          const monday = new Date();
          const day = monday.getDay();
          monday.setDate(monday.getDate() + (day === 0 ? -6 : 1 - day));
          const friday = new Date(monday);
          friday.setDate(monday.getDate() + 4);
          const weekRange = `${monday.toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ${friday.toLocaleDateString("en-US", { month: "short", day: "numeric" })}, ${monday.getFullYear()}`;

          calendarCache = {
            events: mapped,
            isLive: true,
            source: "ForexFactory Live Weekly Feed",
            weekRange,
            updatedAt: new Date().toISOString(),
            ts: nowMs,
          };
          return calendarCache;
        }
      }
    }
  } catch {
    // Fall through to local weekly fallback
  }

  // Fallback: map SAMPLE_EVENTS to current Monday-Friday trading week
  const now = new Date();
  const currentDayOfWeek = now.getDay();
  const mondayOffset = currentDayOfWeek === 0 ? -6 : 1 - currentDayOfWeek;
  const mondayDate = new Date(now);
  mondayDate.setDate(now.getDate() + mondayOffset);
  const fridayDate = new Date(mondayDate);
  fridayDate.setDate(mondayDate.getDate() + 4);

  const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const weekDates: Record<string, string> = {};
  dayNames.forEach((name, idx) => {
    const d = new Date(mondayDate);
    d.setDate(mondayDate.getDate() + idx);
    weekDates[name] = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  });

  const fallbackEvents = SAMPLE_EVENTS.map((evt) => ({
    ...evt,
    date: weekDates[evt.dayOfWeek || "Wednesday"] || evt.date,
  }));

  const weekRange = `${mondayDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ${fridayDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })}, ${now.getFullYear()}`;

  return {
    events: fallbackEvents,
    isLive: false,
    source: "Baseline Schedule (Live feed unavailable)",
    weekRange,
    updatedAt: new Date().toISOString(),
  };
}
