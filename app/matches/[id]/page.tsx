import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Pencil } from "lucide-react";

import { getMatchById } from "@/lib/store";
import { formatDateLong } from "@/lib/format";
import { MatchResultBadge } from "@/components/matches/match-result-badge";
import { MatchScore } from "@/components/matches/match-score";
import { MatchStatsTable } from "@/components/matches/match-stats-table";
import { DeleteMatchDialog } from "@/components/matches/delete-match-dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default async function MatchDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const match = await getMatchById(id);

  if (!match) notFound();

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/matches"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-medium-gray hover:text-atp-navy"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Matches
      </Link>

      <div className="overflow-hidden rounded-xl bg-atp-navy p-8 text-center text-white">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-tennis-ball">
          {match.tournament}
        </p>
        <p className="mt-1 text-sm uppercase tracking-wide text-white/60">
          {match.round}
        </p>
        <p className="mt-1 text-xs text-white/40">{formatDateLong(match.date)}</p>

        <div className="mt-6 flex items-center justify-center gap-6 sm:gap-10">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-white/70">
              {match.playerName}
            </p>
          </div>
          <span className="text-xs text-white/30">vs</span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-white/70">
              {match.opponentName}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center gap-1">
          <MatchResultBadge result={match.result} isWalkover={match.isWalkover} className="text-sm" />
          {match.isWalkover && (
            <span className="text-xs uppercase tracking-wide text-white/50">
              Walkover / Retirement
            </span>
          )}
        </div>
        <div className="mt-3">
          <MatchScore match={match} size="lg" variant="dark" />
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <h2 className="text-lg font-bold text-atp-navy">Match Statistics</h2>
      </div>
      <div className="mt-3">
        <MatchStatsTable
          statistics={match.statistics}
          playerName={match.playerName}
          opponentName={match.opponentName}
        />
      </div>

      <Separator className="my-6" />

      <div className="flex flex-wrap gap-3">
        <Button asChild variant="secondary" size="sm">
          <Link href={`/matches/${match.id}/edit`}>
            <Pencil className="h-4 w-4" />
            Edit Match
          </Link>
        </Button>
        <DeleteMatchDialog matchId={match.id} />
      </div>
    </div>
  );
}
