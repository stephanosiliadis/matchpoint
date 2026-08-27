import { betterStatSide } from "@/lib/match-logic";
import type { MatchStatistics } from "@/lib/types";
import { cn } from "@/lib/utils";

const ROWS: { label: string; field: "aces" | "doubleFaults" | "winners" | "unforcedErrors" }[] = [
  { label: "Aces", field: "aces" },
  { label: "Double Faults", field: "doubleFaults" },
  { label: "Winners", field: "winners" },
  { label: "Unforced Errors", field: "unforcedErrors" },
];

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function MatchStatsTable({
  statistics,
  playerName,
  opponentName,
}: {
  statistics: MatchStatistics;
  playerName: string;
  opponentName: string;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-white">
      <div className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b border-border bg-off-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-medium-gray">
        <span />
        <span className="w-14 text-center">{playerName}</span>
        <span className="w-14 text-center">{opponentName}</span>
      </div>
      {ROWS.map((row) => {
        const playerKey = `player${capitalize(row.field)}` as keyof MatchStatistics;
        const opponentKey = `opponent${capitalize(row.field)}` as keyof MatchStatistics;
        const better = betterStatSide(statistics, row.field);
        return (
          <div
            key={row.field}
            className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b border-border px-4 py-3 last:border-0"
          >
            <span className="text-sm text-charcoal">{row.label}</span>
            <span
              className={cn(
                "font-stat w-14 text-center text-base",
                better === "player"
                  ? "font-bold text-win"
                  : "text-charcoal"
              )}
            >
              {statistics[playerKey]}
            </span>
            <span
              className={cn(
                "font-stat w-14 text-center text-base",
                better === "opponent"
                  ? "font-bold text-win"
                  : "text-charcoal"
              )}
            >
              {statistics[opponentKey]}
            </span>
          </div>
        );
      })}
    </div>
  );
}
