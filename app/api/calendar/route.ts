import { NextResponse } from "next/server";
import { fetchLiveCalendarEvents } from "@/lib/liveMarketService";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await fetchLiveCalendarEvents();
    return NextResponse.json(
      {
        success: true,
        events: data.events,
        isLive: data.isLive,
        source: data.source,
        weekRange: data.weekRange,
        updatedAt: data.updatedAt,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (err) {
    return NextResponse.json(
      { success: false, error: (err as Error).message },
      { status: 500 }
    );
  }
}
