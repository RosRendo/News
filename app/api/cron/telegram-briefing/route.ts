import { NextResponse } from "next/server";
import { postDailyTelegramBriefing } from "@/lib/telegramBriefing";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret) {
    const auth = request.headers.get("authorization");
    if (auth !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }
  }

  const result = await postDailyTelegramBriefing();
  return NextResponse.json({
    success: result.sent || !result.configured,
    ...result,
    timestamp: new Date().toISOString(),
  });
}

export async function POST(request: Request) {
  return GET(request);
}
