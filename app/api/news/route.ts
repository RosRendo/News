import { NextResponse } from "next/server";
import { getAllEvents } from "@/lib/newsStore";
import { fetchLiveRssHeadlines, LiveWireItem } from "@/lib/liveMarketService";

export const dynamic = "force-dynamic";

export async function GET() {
  const { items: externalItems, isLive, updatedAt, cached } = await fetchLiveRssHeadlines();

  const internalWire: LiveWireItem[] = getAllEvents().map((e) => ({
    id: e.id,
    slug: e.slug,
    title: e.title,
    summary: e.summaryWhatHappened,
    category: e.category || "Macro",
    currency: e.currency,
    time: e.time,
    source: e.sourceAttribution
      ? e.sourceAttribution.replace("Official Release: ", "").replace("Official Source: ", "")
      : "MacroPulse Editorial",
    isExternal: false,
  }));

  // Prioritize live external headlines at the top, interleaved with internal deep-dives
  const combined: LiveWireItem[] = [];
  const maxLen = Math.max(externalItems.length, internalWire.length);
  for (let i = 0; i < maxLen; i++) {
    if (i < externalItems.length) combined.push(externalItems[i]);
    if (i < internalWire.length) combined.push(internalWire[i]);
  }

  return NextResponse.json(
    {
      success: true,
      items: combined,
      count: combined.length,
      isLive,
      cached,
      timestamp: updatedAt,
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
