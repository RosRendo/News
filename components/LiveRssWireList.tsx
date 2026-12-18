"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Radio, ExternalLink, ArrowRight, RefreshCw } from "lucide-react";

interface WireItem {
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
}

export default function LiveRssWireList() {
  const [items, setItems] = useState<WireItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isLiveRss, setIsLiveRss] = useState(false);

  const loadWire = useCallback(async () => {
    try {
      setError(false);
      const res = await fetch("/api/news");
      if (!res.ok) {
        setError(true);
        setLoading(false);
        return;
      }
      const data = await res.json();
      if (data.success && Array.isArray(data.items)) {
        setItems(data.items.slice(0, 7));
        setIsLiveRss(Boolean(data.isLive));
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWire();
    const timer = setInterval(loadWire, 60000);
    return () => clearInterval(timer);
  }, [loadWire]);

  return (
    <section className="rounded-xl border border-rule bg-surface p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-rule pb-3">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-[#B91C1C]" aria-hidden="true" />
          <h2 className="text-sm font-bold text-ink">Breaking News Wire</h2>
        </div>
        <span className="text-xs font-mono text-ink-muted">
          {isLiveRss ? "Live RSS" : "Desk Archive"}
        </span>
      </div>

      {loading && items.length === 0 ? (
        <div className="space-y-3 py-2" aria-live="polite">
          <p className="text-xs text-ink-muted">Loading latest macro headlines...</p>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-14 bg-inset rounded-lg border border-rule/60" />
          ))}
        </div>
      ) : error && items.length === 0 ? (
        <div className="py-6 px-4 text-center space-y-3 rounded-lg bg-inset border border-rule">
          <p className="text-xs text-ink-secondary">
            Unable to reach the live RSS news wire right now.
          </p>
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              loadWire();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-surface border border-rule text-xs font-semibold text-ink hover:border-ink transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            Retry feed
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="py-6 text-center text-xs text-ink-muted">
          No recent wire dispatches found.
        </div>
      ) : (
        <div className="divide-y divide-rule">
          {items.map((item) => {
            const inner = (
              <div className="py-3 first:pt-1 last:pb-1 hover:bg-inset/50 -mx-2 px-2 rounded-lg transition-colors group space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-ink-secondary bg-inset px-2 py-0.5 rounded border border-rule">
                    {item.category}
                  </span>
                  <span className="font-mono text-ink-muted tabular-nums">{item.time}</span>
                </div>
                <h3 className="text-xs font-semibold text-ink group-hover:text-accent transition-colors line-clamp-2 leading-snug">
                  {item.title}
                </h3>
                <div className="flex items-center justify-between text-xs text-ink-muted">
                  <span>{item.source}</span>
                  {item.isExternal ? (
                    <ExternalLink className="w-3.5 h-3.5 text-ink-muted group-hover:text-accent" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5 text-ink-muted group-hover:text-accent" aria-hidden="true" />
                  )}
                </div>
              </div>
            );

            if (item.isExternal && item.url) {
              return (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {inner}
                </a>
              );
            }

            return (
              <Link key={item.id} href={`/news/${item.slug}`} className="block">
                {inner}
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
