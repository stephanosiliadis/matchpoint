import Link from "next/link";

import type { Match } from "@/lib/types";
import { formatDateShort } from "@/lib/format";
import { MatchResultBadge } from "./match-result-badge";
import { MatchScore } from "./match-score";

export function MatchCard({ match }: { match: Match }) {
  return (
    <Link
      href={`/matches/${match.id}`}
      className="flex items-center justify-between gap-3 rounded-lg border border-border bg-white p-4 shadow-sm transition-colors hover:border-atp-light-blue/40"
    >
      <div className="min-w-0">
        <p className="text-xs font-medium text-medium-gray">
          {formatDateShort(match.date)} &middot; {match.round}
        </p>
        <p className="mt-0.5 truncate font-semibold text-atp-navy">{match.tournament}</p>
        <p className="truncate text-sm text-dark-gray">vs {match.opponentName}</p>
        <div className="mt-1.5">
          <MatchScore match={match} />
        </div>
      </div>
      <MatchResultBadge result={match.result} isWalkover={match.isWalkover} className="shrink-0" />
    </Link>
  );
}
