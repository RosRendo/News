"use client";

import { useState, useEffect } from "react";
import { Share2, Bookmark, Check } from "lucide-react";

interface ArticleActionsProps {
  slug: string;
  title: string;
}

const STORAGE_KEY = "macropulse_saved_slugs";

export default function ArticleActions({ slug, title }: ArticleActionsProps) {
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const list = JSON.parse(raw) as string[];
        setBookmarked(Array.isArray(list) && list.includes(slug));
      }
    } catch {
      // ignore storage errors
    }
  }, [slug]);

  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  }

  function handleBookmark() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const list: string[] = raw ? JSON.parse(raw) : [];
      const next = list.includes(slug)
        ? list.filter((item) => item !== slug)
        : [...list, slug];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setBookmarked(next.includes(slug));
    } catch {
      setBookmarked((prev) => !prev);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleShare}
        aria-label={copied ? "Link copied to clipboard" : "Share this briefing"}
        className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg bg-surface border border-rule text-xs font-medium text-ink-secondary hover:text-ink hover:border-ink-muted transition-colors"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
            <span className="text-[#0F766E]">Copied</span>
          </>
        ) : (
          <>
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Share</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={handleBookmark}
        aria-pressed={bookmarked}
        aria-label={bookmarked ? "Remove bookmark" : "Save briefing"}
        className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border text-xs font-medium transition-colors ${
          bookmarked
            ? "bg-[#EFF6FF] border-blue-200 text-accent"
            : "bg-surface border-rule text-ink-secondary hover:text-ink hover:border-ink-muted"
        }`}
      >
        <Bookmark
          className={`w-3.5 h-3.5 ${bookmarked ? "fill-accent text-accent" : ""}`}
          aria-hidden="true"
        />
        <span className="hidden sm:inline">{bookmarked ? "Saved" : "Save"}</span>
      </button>
    </div>
  );
}
