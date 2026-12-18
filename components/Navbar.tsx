"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Calendar, Compass, Calculator, BookOpen, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Live Wire", icon: Activity, match: (p: string) => p === "/" || p.startsWith("/news") },
  { href: "/calendar", label: "Calendar", icon: Calendar, match: (p: string) => p.startsWith("/calendar") },
  { href: "/bias/xauusd", label: "Market Radar", icon: Compass, match: (p: string) => p.startsWith("/bias") },
  { href: "/calculator", label: "Lot Guard", icon: Calculator, match: (p: string) => p.startsWith("/calculator") },
  { href: "/guides", label: "Guides", icon: BookOpen, match: (p: string) => p.startsWith("/guides") },
];

function getActiveDeskSession(utcHour: number): { label: string; isWeekend: boolean } {
  const day = new Date().getUTCDay();
  if (day === 0 || day === 6) {
    return { label: "Weekend Desk Closed", isWeekend: true };
  }
  if (utcHour >= 7 && utcHour < 12) return { label: "London Session Open", isWeekend: false };
  if (utcHour >= 12 && utcHour < 16) return { label: "London / NY Overlap", isWeekend: false };
  if (utcHour >= 16 && utcHour < 21) return { label: "New York Session Open", isWeekend: false };
  return { label: "Tokyo / Sydney Session", isWeekend: false };
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [deskStatus, setDeskStatus] = useState<{ label: string; utcTime: string; isWeekend: boolean }>({
    label: "Global Macro Desk",
    utcTime: "",
    isWeekend: false,
  });

  useEffect(() => {
    function updateClock() {
      const now = new Date();
      const session = getActiveDeskSession(now.getUTCHours());
      const utcTime = now.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "UTC",
      });
      setDeskStatus({ label: session.label, utcTime: `${utcTime} UTC`, isWeekend: session.isWeekend });
    }
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-surface border-b border-rule">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Masthead Brand */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-9 h-9 rounded-lg bg-ink flex items-center justify-center p-1.5 transition-colors group-hover:bg-accent">
            <svg
              viewBox="0 0 256 256"
              className="w-full h-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M 52 64 L 52 192" stroke="#FFFFFF" strokeWidth="24" strokeLinecap="round" />
              <path d="M 204 64 L 204 192" stroke="#FFFFFF" strokeWidth="24" strokeLinecap="round" />
              <path
                d="M 52 110 L 94 172 L 128 52 L 162 172 L 204 110"
                stroke="#60A5FA"
                strokeWidth="24"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-serif font-semibold text-ink text-xl tracking-tight leading-none">
                MacroPulse
              </span>
              <span className="text-[11px] font-mono font-semibold px-1.5 py-0.5 rounded bg-inset text-ink-secondary border border-rule">
                Wire
              </span>
            </div>
            <span className="text-[11px] text-ink-muted hidden sm:inline leading-tight mt-0.5">
              Forex &amp; Macro Intelligence
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                  active
                    ? "bg-inset text-ink font-semibold"
                    : "text-ink-secondary hover:text-ink hover:bg-inset/60"
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? "text-accent" : "text-ink-muted"}`} aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Session Clock + Mobile Menu Trigger */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-inset border border-rule text-xs font-mono text-ink-secondary tabular-nums">
            <span
              className={`w-2 h-2 rounded-full ${
                deskStatus.isWeekend ? "bg-amber-600" : "bg-teal-700"
              }`}
              aria-hidden="true"
            />
            <span className="font-medium text-ink">{deskStatus.label}</span>
            {deskStatus.utcTime && (
              <span className="text-ink-muted border-l border-rule pl-2">{deskStatus.utcTime}</span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-rule bg-surface text-ink hover:bg-inset transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden border-t border-rule bg-surface px-4 py-3 space-y-1"
        >
          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium min-h-[44px] transition-colors ${
                  active
                    ? "bg-inset text-ink font-semibold"
                    : "text-ink-secondary hover:text-ink hover:bg-inset/60"
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? "text-accent" : "text-ink-muted"}`} aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <div className="pt-2 mt-2 border-t border-rule flex items-center justify-between px-3 py-2 text-xs font-mono text-ink-secondary tabular-nums">
            <span className="flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${deskStatus.isWeekend ? "bg-amber-600" : "bg-teal-700"}`}
                aria-hidden="true"
              />
              {deskStatus.label}
            </span>
            <span>{deskStatus.utcTime}</span>
          </div>
        </div>
      )}
    </header>
  );
}
