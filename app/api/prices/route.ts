import { NextResponse } from "next/server";
import { fetchLiveQuotes } from "@/lib/liveMarketService";

export const dynamic = "force-dynamic";

export async function GET() {
  const { quotes, isLive, updatedAt, cached } = await fetchLiveQuotes();

  return NextResponse.json(
    {
      success: true,
      quotes,
      isLive,
      cached,
      timestamp: updatedAt,
      source: isLive ? "Yahoo Finance" : "Baseline fallback",
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
