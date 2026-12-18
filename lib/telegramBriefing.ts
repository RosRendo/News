import {
  buildLiveDailyBriefing,
  fetchLiveCalendarEvents,
  fetchLiveQuotes,
} from "./liveMarketService";
import { getSiteUrl } from "./siteUrl";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function buildTelegramMessageText(): Promise<string> {
  const siteUrl = getSiteUrl();
  const [quotesRes, briefing, calendarRes] = await Promise.all([
    fetchLiveQuotes(),
    buildLiveDailyBriefing().catch(() => null),
    fetchLiveCalendarEvents().catch(() => null),
  ]);

  const q = quotesRes.quotes;
  const upcomingHigh = (calendarRes?.events || [])
    .filter((e) => e.impact === "HIGH" && e.actual === null)
    .slice(0, 3);

  const lines: string[] = [
    "<b>MacroPulse Daily Desk Briefing</b>",
    "",
    `<b>Lead Dispatch:</b> ${escapeHtml(
      briefing?.title || "Global Macro & FX Session Outlook"
    )}`,
    "",
    "<b>Live Benchmarks</b>",
    `• Gold (XAU/USD): <code>${escapeHtml(q.XAUUSD?.price || "N/A")}</code> (${escapeHtml(q.XAUUSD?.change || "0.00%")})`,
    `• US Dollar (DXY): <code>${escapeHtml(q.DXY?.price || "N/A")}</code> (${escapeHtml(q.DXY?.change || "0.00%")})`,
    `• EUR/USD: <code>${escapeHtml(q.EURUSD?.price || "N/A")}</code> (${escapeHtml(q.EURUSD?.change || "0.00%")})`,
    `• USD/JPY: <code>${escapeHtml(q.USDJPY?.price || "N/A")}</code> (${escapeHtml(q.USDJPY?.change || "0.00%")})`,
    `• BTC/USD: <code>${escapeHtml(q.BTCUSD?.price || "N/A")}</code> (${escapeHtml(q.BTCUSD?.change || "0.00%")})`,
  ];

  if (upcomingHigh.length > 0) {
    lines.push("", "<b>Upcoming High-Impact Releases</b>");
    for (const evt of upcomingHigh) {
      lines.push(
        `• ${escapeHtml(evt.title)} (${escapeHtml(evt.time)}) | Frc: ${escapeHtml(evt.forecast)}`
      );
    }
  }

  lines.push(
    "",
    `Read Gold Bias: <a href="${siteUrl}/bias/xauusd">${siteUrl}/bias/xauusd</a>`,
    `Economic Calendar: <a href="${siteUrl}/calendar">${siteUrl}/calendar</a>`,
    `Prop-Firm Lot Guard: <a href="${siteUrl}/calculator">${siteUrl}/calculator</a>`
  );

  return lines.join("\n");
}

export async function postDailyTelegramBriefing(): Promise<{
  configured: boolean;
  sent: boolean;
  messagePreview: string;
  error?: string;
}> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const text = await buildTelegramMessageText();

  if (!token || !chatId) {
    return {
      configured: false,
      sent: false,
      messagePreview: text,
      error: "Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in Vercel Environment Variables to enable auto-posting.",
    };
  }

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      const errBody = await res.text();
      return {
        configured: true,
        sent: false,
        messagePreview: text,
        error: `Telegram API ${res.status}: ${errBody}`,
      };
    }

    return {
      configured: true,
      sent: true,
      messagePreview: text,
    };
  } catch (err) {
    return {
      configured: true,
      sent: false,
      messagePreview: text,
      error: (err as Error).message,
    };
  }
}
