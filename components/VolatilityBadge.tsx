interface VolatilityBadgeProps {
  level: "EXTREME" | "ELEVATED" | "NORMAL";
}

export default function VolatilityBadge({ level }: VolatilityBadgeProps) {
  if (level === "EXTREME") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium bg-[#FEF2F2] text-[#B91C1C] border border-red-200">
        <span className="w-1.5 h-1.5 rounded-full bg-[#B91C1C]" aria-hidden="true" />
        High impact
      </span>
    );
  }

  if (level === "ELEVATED") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium bg-[#FFFBEB] text-[#92400E] border border-amber-200">
        <span className="w-1.5 h-1.5 rounded-full bg-[#B45309]" aria-hidden="true" />
        Medium impact
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium bg-inset text-ink-secondary border border-rule">
      <span className="w-1.5 h-1.5 rounded-full bg-ink-muted" aria-hidden="true" />
      Low impact
    </span>
  );
}
