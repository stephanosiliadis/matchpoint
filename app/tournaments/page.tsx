import Link from "next/link";
import { Trophy } from "lucide-react";

import { getAllMatches } from "@/lib/store";
import { computeTournamentSummaries } from "@/lib/stats";
import { formatPercent } from "@/lib/format";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/empty-state";
import { Card, CardContent } from "@/components/ui/card";

export default async function TournamentsPage() {
  const matches = await getAllMatches();
  const summaries = computeTournamentSummaries(matches);

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Tournaments"
        description={`${summaries.length} tournament${summaries.length === 1 ? "" : "s"} played`}
      />

      {summaries.length === 0 ? (
        <EmptyState
          icon={Trophy}
          title="No tournaments yet"
          description="Add a match to start tracking your tournament history."
          actionHref="/matches/new"
          actionLabel="Add Match"
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {summaries.map((summary) => (
            <Link key={summary.name} href={`/tournaments/${encodeURIComponent(summary.name)}`}>
              <Card className="h-full transition-colors hover:border-atp-light-blue/50">
                <CardContent className="p-5">
                  <p className="truncate font-bold text-atp-navy">{summary.name}</p>
                  <p className="text-xs text-medium-gray">
                    {summary.years.join(", ") || "—"}
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                    <div>
                      <p className="font-stat text-lg font-bold text-atp-navy">
                        {summary.matches.length}
                      </p>
                      <p className="text-[10px] uppercase tracking-wide text-medium-gray">
                        Matches
                      </p>
                    </div>
                    <div>
                      <p className="font-stat text-lg font-bold text-win">
                        {summary.wins}
                      </p>
                      <p className="text-[10px] uppercase tracking-wide text-medium-gray">
                        Wins
                      </p>
                    </div>
                    <div>
                      <p className="font-stat text-lg font-bold text-loss">
                        {summary.losses}
                      </p>
                      <p className="text-[10px] uppercase tracking-wide text-medium-gray">
                        Losses
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="text-medium-gray">Best: {summary.bestRound}</span>
                    <span className="font-stat font-semibold text-atp-navy">
                      {formatPercent(summary.winPercentage)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
