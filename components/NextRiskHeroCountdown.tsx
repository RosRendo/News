"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { EconomicEvent } from "@/lib/types";
import { ArrowRight, ShieldAlert, Timer } from "lucide-react";

interface NextRiskHeroCountdownProps {
  events: EconomicEvent[];
}

export default function NextRiskHeroCountdown({ events }: NextRiskHeroCountdownProps) {
  const nextEvent =
    events.find((e) => e.actual === null && e.impact === "HIGH") ||
    events.find((e) => e.actual === null) ||
    events[0];

  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    function tick() {
      const now = new Date();
      const target = new Date();

      const dayMap: Record<string, number> = {
        Sunday: 0,
        Monday: 1,
        Tuesday: 2,
        Wednesday: 3,
        Thursday: 4,
        Friday: 5,
        Saturday: 6,
      };

      const targetDay =
        nextEvent?.dayOfWeek && dayMap[nextEvent.dayOfWeek] !== undefined
          ? dayMap[nextEvent.dayOfWeek]
          : 5;

      let dayDiff = (targetDay - now.getDay() + 7) % 7;
      if (dayDiff === 0 && now.getHours() >= 13) {
        dayDiff = 7;
      }

      target.setDate(now.getDate() + dayDiff);
      target.setUTCHours(13, 30, 0, 0);

      const diff = Math.max(0, target.getTime() - now.getTime());
      const totalSec = Math.floor(diff / 1000);

      const days = Math.floor(totalSec / 86400);
      const hours = Math.floor((totalSec % 86400) / 3600);
      const minutes = Math.floor((totalSec % 3600) / 60);
      const seconds = totalSec % 60;

      setTimeLeft({ days, hours, minutes, seconds });
    }

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [nextEvent]);

  if (!nextEvent) return null;

  return (
    <section
      aria-label="Next high-impact catalyst countdown"
      className="rounded-xl bg-ink text-white border border-ink p-6 sm:p-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-3 max-w-xl">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-semibold bg-[#B91C1C] text-white">
              Next high-impact catalyst
            </span>
            <span className="font-mono text-slate-300 tabular-nums">
              {nextEvent.country} / {nextEvent.currency} / {nextEvent.time}
            </span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-white leading-snug">
            {nextEvent.title}
          </h2>

          <p className="text-sm text-slate-300 line-clamp-2 leading-relaxed">
            {nextEvent.summaryWhatHappened}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-mono tabular-nums text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              Forecast: <strong className="text-white">{nextEvent.forecast}</strong>
            </span>
            <span className="text-slate-500" aria-hidden="true">|</span>
            <span>
              Previous: <strong className="text-slate-200">{nextEvent.previous}</strong>
            </span>
            <span className="text-slate-500" aria-hidden="true">|</span>
            <span className="text-blue-300">
              Risk: <strong>{nextEvent.volatilityRisk}</strong>
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end gap-5 shrink-0">
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-mono text-slate-300">
              <Timer className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
              <span>Release T-minus</span>
            </div>

            <div className="grid grid-cols-4 gap-2 font-mono tabular-nums">
              {[
                { label: "Days", value: timeLeft.days, highlight: false },
                { label: "Hours", value: timeLeft.hours, highlight: false },
                { label: "Mins", value: timeLeft.minutes, highlight: false },
                { label: "Secs", value: timeLeft.seconds, highlight: true },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className={`flex flex-col items-center justify-center px-3 py-2.5 rounded-lg border min-w-[58px] ${
                    unit.highlight
                      ? "bg-[#1D4ED8]/25 border-blue-400/50"
                      : "bg-white/5 border-white/15"
                  }`}
                >
                  <span
                    className={`text-xl sm:text-2xl font-bold ${
                      unit.highlight ? "text-blue-300" : "text-white"
                    }`}
                  >
                    {String(unit.value).padStart(2, "0")}
                  </span>
                  <span className="text-[11px] text-slate-300 mt-0.5">{unit.label}</span>
                </div>
              ))}
            </div>
          </div>

          <Link
            href={`/news/${nextEvent.slug}`}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-accent hover:bg-accent-hover text-white font-semibold text-xs transition-colors shrink-0"
          >
            <span>View trade plan</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
