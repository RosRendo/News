"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { SAMPLE_EVENTS, getEventAssetImpacts } from "@/lib/newsData";
import { EconomicEvent } from "@/lib/types";
import VolatilityBadge from "@/components/VolatilityBadge";
import BiasMeter from "@/components/BiasMeter";
import NextRiskHeroCountdown from "@/components/NextRiskHeroCountdown";
import LiveReleaseCountdown from "@/components/LiveReleaseCountdown";
import MacroRiskCalculator from "@/components/MacroRiskCalculator";
import AdSlot from "@/components/AdSlot";
import PartnerDeskCard from "@/components/PartnerDeskCard";
import {
  Calendar as CalendarIcon,
  ArrowRight,
  Filter,
  RefreshCw,
} from "lucide-react";

const CURRENCIES = ["ALL", "USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF"] as const;
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const;

export default function CalendarPage() {
  const [selectedCurrency, setSelectedCurrency] = useState<string>("ALL");
  const [highImpactOnly, setHighImpactOnly] = useState<boolean>(false);
  const [events, setEvents] = useState<EconomicEvent[]>(SAMPLE_EVENTS);
  const [weekRange, setWeekRange] = useState<string>("Current Trading Week");
  const [calendarSource, setCalendarSource] = useState<string>("Baseline Schedule");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<boolean>(false);

  const loadLiveCalendar = useCallback(async () => {
    try {
      setIsLoading(true);
      setLoadError(false);
      const res = await fetch("/api/calendar");
      if (!res.ok) {
        setLoadError(true);
        return;
      }
      const data = await res.json();
      if (data.success && Array.isArray(data.events)) {
        setEvents(data.events);
        if (data.weekRange) setWeekRange(data.weekRange);
        if (data.source) setCalendarSource(data.source);
      } else {
        setLoadError(true);
      }
    } catch {
      setLoadError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLiveCalendar();
  }, [loadLiveCalendar]);

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      const matchCurr =
        selectedCurrency === "ALL" || e.currency === selectedCurrency;
      const matchImpact = !highImpactOnly || e.impact === "HIGH";
      return matchCurr && matchImpact;
    });
  }, [events, selectedCurrency, highImpactOnly]);

  const eventsByDay = useMemo(() => {
    const map: Record<string, EconomicEvent[]> = {
      Monday: [],
      Tuesday: [],
      Wednesday: [],
      Thursday: [],
      Friday: [],
    };

    for (const e of filteredEvents) {
      const day = e.dayOfWeek || "Wednesday";
      if (!map[day]) map[day] = [];
      map[day].push(e);
    }

    return map;
  }, [filteredEvents]);

  return (
    <div className="space-y-10">
      {/* Header & Legend */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-rule pb-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex flex-wrap items-center gap-2 text-xs font-mono text-ink-secondary">
            <CalendarIcon className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            <span>{calendarSource} / {weekRange}</span>
            {isLoading && (
              <RefreshCw className="w-3.5 h-3.5 text-ink-muted animate-spin" aria-hidden="true" />
            )}
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
            Institutional Economic Calendar
          </h1>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Raw release figures leave traders guessing. Each scheduled event breaks down the macro transmission path for Gold, EUR, GBP, and JPY before and after numbers print.
          </p>
        </div>

        <div className="px-4 py-3 rounded-xl bg-surface border border-rule flex flex-wrap items-center gap-4 text-xs font-medium shrink-0">
          <div className="flex items-center gap-1.5 text-ink-secondary">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B91C1C]" aria-hidden="true" />
            <span>High impact</span>
          </div>
          <div className="flex items-center gap-1.5 text-ink-secondary">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B45309]" aria-hidden="true" />
            <span>Medium</span>
          </div>
          <div className="flex items-center gap-1.5 text-ink-secondary">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0F766E]" aria-hidden="true" />
            <span>Normal</span>
          </div>
        </div>
      </div>

      {/* Next High-Impact Catalyst Countdown */}
      <NextRiskHeroCountdown events={events} />

      {/* Filter Bar */}
      <div className="p-4 rounded-xl bg-surface border border-rule flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter calendar by currency"
          className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 md:pb-0"
        >
          <span className="text-ink-muted mr-1 text-xs font-medium inline-flex items-center gap-1 shrink-0">
            <Filter className="w-3.5 h-3.5" aria-hidden="true" />
            Currency:
          </span>
          {CURRENCIES.map((curr) => {
            const active = selectedCurrency === curr;
            return (
              <button
                key={curr}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCurrency(curr)}
                className={`px-3 py-2 min-h-[38px] rounded-lg text-xs font-mono font-semibold transition-colors shrink-0 ${
                  active
                    ? "bg-ink text-white"
                    : "bg-inset text-ink-secondary hover:text-ink border border-rule"
                }`}
              >
                {curr}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <button
            type="button"
            aria-pressed={highImpactOnly}
            onClick={() => setHighImpactOnly(!highImpactOnly)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[38px] rounded-lg border font-medium transition-colors ${
              highImpactOnly
                ? "bg-[#FEF2F2] text-[#B91C1C] border-red-200 font-semibold"
                : "bg-surface text-ink-secondary border-rule hover:border-ink-muted"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                highImpactOnly ? "bg-[#B91C1C]" : "bg-ink-muted"
              }`}
              aria-hidden="true"
            />
            <span>High impact only</span>
          </button>
          <span className="text-ink-muted font-mono tabular-nums">
            {filteredEvents.length} {filteredEvents.length === 1 ? "event" : "events"}
          </span>
        </div>
      </div>

      {loadError && (
        <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-[#FFFBEB] border border-amber-200 text-xs text-[#92400E]">
          <span>Showing cached weekly schedule. Live calendar endpoint is unavailable.</span>
          <button
            type="button"
            onClick={loadLiveCalendar}
            className="font-semibold underline hover:no-underline shrink-0"
          >
            Retry sync
          </button>
        </div>
      )}

      {/* Calendar Schedule by Day */}
      {filteredEvents.length === 0 ? (
        <div className="rounded-xl border border-rule bg-surface p-10 text-center space-y-3">
          <p className="text-sm text-ink-secondary">
            No scheduled releases match <strong className="text-ink">{selectedCurrency}</strong>
            {highImpactOnly ? " with High Impact filter active" : ""}.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCurrency("ALL");
              setHighImpactOnly(false);
            }}
            className="px-4 py-2 min-h-[40px] rounded-lg bg-ink text-white text-xs font-semibold hover:bg-accent transition-colors"
          >
            Reset calendar filters
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {DAYS.map((day) => {
            const dayEvents = eventsByDay[day] || [];
            if (dayEvents.length === 0) return null;

            return (
              <section key={day} className="space-y-4">
                <div className="flex items-center justify-between border-b border-rule pb-2.5">
                  <div className="flex items-center gap-3">
                    <h2 className="font-serif text-xl font-semibold text-ink">{day}</h2>
                    <span className="text-xs font-mono text-ink-muted tabular-nums">
                      {dayEvents[0]?.date || "This week"} / {dayEvents.length}{" "}
                      {dayEvents.length === 1 ? "release" : "releases"}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  {dayEvents.map((event) => (
                    <Link
                      key={event.id}
                      href={`/news/${event.slug}`}
                      className="rounded-xl bg-surface border border-rule hover:border-ink-muted transition-colors overflow-hidden flex flex-col md:flex-row group block"
                    >
                      {/* Thumbnail */}
                      <div className="relative w-full md:w-56 h-40 md:h-auto shrink-0 overflow-hidden bg-ink">
                        <Image
                          src={
                            event.imageUrl ||
                            "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80"
                          }
                          alt={event.title}
                          fill
                          className="object-cover opacity-90 group-hover:opacity-95 transition-opacity duration-300"
                          sizes="(max-width: 768px) 100vw, 224px"
                        />
                        <div className="absolute top-3 left-3 flex items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded text-xs font-mono font-semibold bg-surface text-ink border border-rule">
                            {event.currency} / {event.country}
                          </span>
                          {event.session && (
                            <span className="px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-ink text-white">
                              {event.session}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Event Body */}
                      <div className="p-5 sm:p-6 flex-1 space-y-4">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-rule pb-3.5">
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs text-ink-muted font-mono tabular-nums">
                                {event.time}
                              </span>
                              <VolatilityBadge level={event.volatilityRisk} />
                              <LiveReleaseCountdown
                                timeStr={event.time}
                                dayOfWeek={event.dayOfWeek}
                                actual={event.actual}
                              />
                            </div>
                            <h3 className="font-serif text-lg sm:text-xl font-semibold text-ink group-hover:text-accent transition-colors">
                              {event.title}
                            </h3>
                          </div>

                          {/* Actual / Forecast / Previous Table Strip */}
                          <div className="inline-grid grid-cols-3 divide-x divide-rule bg-inset rounded-lg border border-rule text-xs font-mono tabular-nums shrink-0">
                            <div className="px-3 py-2">
                              <span className="text-ink-muted block text-[11px]">Actual</span>
                              <span
                                className={
                                  event.actual
                                    ? "text-[#B91C1C] font-bold"
                                    : "text-ink-secondary font-medium"
                                }
                              >
                                {event.actual || "Pending"}
                              </span>
                            </div>
                            <div className="px-3 py-2">
                              <span className="text-ink-muted block text-[11px]">Forecast</span>
                              <span className="text-ink font-bold">{event.forecast}</span>
                            </div>
                            <div className="px-3 py-2">
                              <span className="text-ink-muted block text-[11px]">Previous</span>
                              <span className="text-ink-secondary">{event.previous}</span>
                            </div>
                          </div>
                        </div>

                        {/* Context Breakdown (hairline separated, no nested cards) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0 md:divide-x md:divide-rule text-xs">
                          <div className="md:pr-5 space-y-1">
                            <div className="font-bold text-ink">Plain-English summary</div>
                            <p className="text-ink-secondary leading-relaxed">
                              {event.summaryWhatHappened}
                            </p>
                          </div>
                          <div className="md:pl-5 space-y-1">
                            <div className="font-bold text-ink">Market reaction driver</div>
                            <p className="text-ink-secondary leading-relaxed">
                              {event.whyMarketMoved}
                            </p>
                          </div>
                        </div>

                        {/* Asset Impact & CTA */}
                        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-rule text-xs">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="text-ink-muted font-medium">Asset impact:</span>
                            {getEventAssetImpacts(event).map((impact, idx) => (
                              <div key={idx} className="flex items-center gap-1.5">
                                <span className="text-ink font-mono font-semibold">
                                  {impact.asset}
                                </span>
                                <BiasMeter bias={impact.bias} confidencePct={0} />
                              </div>
                            ))}
                          </div>

                          <span className="font-semibold text-accent inline-flex items-center gap-1">
                            <span>Read intelligence report</span>
                            <ArrowRight
                              className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Ad Placement */}
      <AdSlot />

      {/* Execution & Partner Desk */}
      <PartnerDeskCard />

      {/* Prop-Firm Lot Size Calculator */}
      <MacroRiskCalculator />
    </div>
  );
}
