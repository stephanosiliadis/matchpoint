"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export function CareerRecordRing({
  winPercentage,
  wins,
  losses,
  totalMatches,
}: {
  winPercentage: number;
  wins: number;
  losses: number;
  totalMatches: number;
}) {
  const [animated, setAnimated] = useState(0);
  const radius = 88;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const raf = requestAnimationFrame(() => setAnimated(winPercentage));
    return () => cancelAnimationFrame(raf);
  }, [winPercentage]);

  const offset = circumference - (animated / 100) * circumference;
  const hasMatches = totalMatches > 0;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative h-56 w-56">
        <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="var(--atp-dark-blue)"
            strokeOpacity={0.5}
            strokeWidth={14}
          />
          {hasMatches && (
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke="var(--tennis-ball)"
              strokeWidth={14}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-[stroke-dashoffset] duration-1000 ease-out"
            />
          )}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-stat text-5xl font-bold text-white">
            {hasMatches ? `${Math.round(winPercentage)}%` : "0%"}
          </span>
          <span className="mt-1 text-xs font-semibold uppercase tracking-widest text-white/60">
            {hasMatches ? "Win Rate" : "No Matches"}
          </span>
        </div>
      </div>
      <div className={cn("font-stat text-lg font-semibold text-white", !hasMatches && "text-white/40")}>
        {wins} W <span className="text-white/30">—</span> {losses} L
      </div>
      <div className="text-sm text-white/50">{totalMatches} match{totalMatches === 1 ? "" : "es"}</div>
    </div>
  );
}
