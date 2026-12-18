"use client";

import React, { useEffect, useRef, memo } from "react";

interface TradingViewMiniChartProps {
  symbol?: string;
  height?: number;
}

const SYMBOL_MAP: Record<string, string> = {
  XAUUSD: "OANDA:XAUUSD",
  XAGUSD: "OANDA:XAGUSD",
  WTI: "TVC:USOIL",
  EURUSD: "FX:EURUSD",
  GBPUSD: "FX:GBPUSD",
  USDJPY: "FX:USDJPY",
  AUDUSD: "FX:AUDUSD",
  NZDUSD: "FX:NZDUSD",
  USDCAD: "FX:USDCAD",
  USDCHF: "FX:USDCHF",
  GBPJPY: "FX:GBPJPY",
  EURJPY: "FX:EURJPY",
  US100: "CAPITALCOM:US100",
  US500: "CAPITALCOM:US500",
  NVDA: "NASDAQ:NVDA",
  DXY: "CAPITALCOM:DXY",
  BTCUSD: "BINANCE:BTCUSDT",
  ETHUSD: "BINANCE:ETHUSDT",
};

function TradingViewMiniChart({ symbol = "XAUUSD", height = 240 }: TradingViewMiniChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tvSymbol = SYMBOL_MAP[symbol.toUpperCase()] || `FX:${symbol.toUpperCase()}`;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    el.innerHTML = "";

    const widgetWrapper = document.createElement("div");
    widgetWrapper.className = "tradingview-widget-container__widget";
    el.appendChild(widgetWrapper);

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbol: tvSymbol,
      width: "100%",
      height: String(height),
      locale: "en",
      dateRange: "1D",
      colorTheme: "light",
      isTransparent: true,
      autosize: true,
      largeChartUrl: "",
      chartOnly: false,
      noTimeScale: false,
    });

    el.appendChild(script);

    return () => {
      el.innerHTML = "";
    };
  }, [tvSymbol, height]);

  return (
    <div
      style={{ minHeight: `${height + 16}px` }}
      className="w-full overflow-hidden rounded-xl bg-surface border border-rule p-2"
    >
      <div className="tradingview-widget-container" ref={containerRef} />
    </div>
  );
}

export default memo(TradingViewMiniChart);
