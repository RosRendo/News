import fs from "fs";
import path from "path";
import { EconomicEvent, PairBias } from "./types";
import { SAMPLE_EVENTS, PAIR_BIASES } from "./newsData";

const DATA_DIR = path.join(process.cwd(), "data");
const SEED_DAILY_NEWS_FILE = path.join(DATA_DIR, "daily-news.json");

// In-memory store ensures live briefings generated during runtime persist across requests in the same server instance
let memoryDynamicEvents: EconomicEvent[] = [];

function getRuntimeStoragePath(): string {
  if (process.env.VERCEL || process.env.NODE_ENV === "production") {
    return path.join("/tmp", "daily-news.json");
  }
  return SEED_DAILY_NEWS_FILE;
}

export function getDynamicDailyEvents(): EconomicEvent[] {
  const seen = new Set<string>();
  const merged: EconomicEvent[] = [];

  for (const evt of memoryDynamicEvents) {
    if (!seen.has(evt.slug)) {
      seen.add(evt.slug);
      merged.push(evt);
    }
  }

  try {
    const runtimePath = getRuntimeStoragePath();
    if (fs.existsSync(runtimePath)) {
      const raw = fs.readFileSync(runtimePath, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        for (const evt of parsed) {
          if (evt?.slug && !seen.has(evt.slug)) {
            seen.add(evt.slug);
            merged.push(evt);
          }
        }
      }
    }

    if (fs.existsSync(SEED_DAILY_NEWS_FILE)) {
      const raw = fs.readFileSync(SEED_DAILY_NEWS_FILE, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        for (const evt of parsed) {
          if (evt?.slug && !seen.has(evt.slug)) {
            seen.add(evt.slug);
            merged.push(evt);
          }
        }
      }
    }
  } catch {
    // Return whatever was collected
  }

  return merged;
}

export function cacheRuntimeEvents(newEvents: EconomicEvent[]): void {
  const newSlugs = new Set(newEvents.map((e) => e.slug));
  memoryDynamicEvents = [
    ...newEvents,
    ...memoryDynamicEvents.filter((e) => !newSlugs.has(e.slug)),
  ].slice(0, 50);
}

export function saveDynamicDailyEvents(newEvents: EconomicEvent[]): void {
  const newSlugs = new Set(newEvents.map((e) => e.slug));
  cacheRuntimeEvents(newEvents);

  try {
    const existing = getDynamicDailyEvents();
    const combined = [...newEvents, ...existing.filter((e) => !newSlugs.has(e.slug))];
    const targetPath = getRuntimeStoragePath();
    const dir = path.dirname(targetPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(targetPath, JSON.stringify(combined.slice(0, 50), null, 2), "utf8");
  } catch {
    // In-memory cache already updated
  }
}

export function getAllEvents(): EconomicEvent[] {
  const dynamicEvents = getDynamicDailyEvents();
  const seenSlugs = new Set<string>();
  const combined: EconomicEvent[] = [];

  for (const event of dynamicEvents) {
    if (!seenSlugs.has(event.slug)) {
      seenSlugs.add(event.slug);
      combined.push(event);
    }
  }

  for (const event of SAMPLE_EVENTS) {
    if (!seenSlugs.has(event.slug)) {
      seenSlugs.add(event.slug);
      combined.push(event);
    }
  }

  return combined;
}

export function getEventBySlug(slug: string): EconomicEvent | undefined {
  const all = getAllEvents();
  return all.find((e) => e.slug === slug);
}

export function getPairBiases(): PairBias[] {
  return PAIR_BIASES;
}
