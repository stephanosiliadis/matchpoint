import { getSetWinner, getTiebreakLoserPoints } from "@/lib/match-logic";
import type { Match } from "@/lib/types";
import { cn } from "@/lib/utils";

export function MatchScore({
  match,
  size = "default",
  variant = "light",
}: {
  match: Pick<Match, "sets" | "result">;
  size?: "default" | "lg";
  /** Use "dark" when rendering on a navy/dark background (e.g. the match detail hero). */
  variant?: "light" | "dark";
}) {
  if (match.sets.length === 0) {
    return (
      <span className={cn("font-stat", variant === "dark" ? "text-white/40" : "text-medium-gray")}>
        —
      </span>
    );
  }

  const winnerClass =
    variant === "dark" ? "font-bold text-tennis-ball" : "font-bold text-atp-navy";
  const loserClass = variant === "dark" ? "text-white/60" : "text-charcoal";
  const dashClass = variant === "dark" ? "text-white/30" : "text-medium-gray";
  const tiebreakClass = variant === "dark" ? "text-white/40" : "text-medium-gray";

  return (
    <span
      className={cn(
        "font-stat inline-flex items-center gap-2 tabular-nums",
        size === "lg" ? "text-2xl font-semibold" : "text-sm"
      )}
    >
      {match.sets.map((set, index) => {
        const winner = getSetWinner(set);
        const tiebreakPoints = getTiebreakLoserPoints(set);
        const playerIsLoser = winner === "opponent";
        return (
          <span key={index} className="inline-flex items-baseline gap-px">
            <span className={cn(winner === "player" ? winnerClass : loserClass)}>
              {set.playerScore}
            </span>
            {tiebreakPoints !== null && playerIsLoser && (
              <span className={cn("text-[0.7em]", tiebreakClass)}>({tiebreakPoints})</span>
            )}
            <span className={dashClass}>-</span>
            <span className={cn(winner === "opponent" ? winnerClass : loserClass)}>
              {set.opponentScore}
            </span>
            {tiebreakPoints !== null && !playerIsLoser && (
              <span className={cn("text-[0.7em]", tiebreakClass)}>({tiebreakPoints})</span>
            )}
          </span>
        );
      })}
    </span>
  );
}
