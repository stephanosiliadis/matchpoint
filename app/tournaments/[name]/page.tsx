import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { getAllMatches } from "@/lib/store";
import { computeTournamentSummaries } from "@/lib/stats";
import { formatDateShort, formatPercent } from "@/lib/format";
import { MatchResultBadge } from "@/components/matches/match-result-badge";
import { MatchScore } from "@/components/matches/match-score";
import { StatCard } from "@/components/dashboard/stat-card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function TournamentDetailPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const decodedName = decodeURIComponent(name);
  const matches = await getAllMatches();
  const summaries = computeTournamentSummaries(matches);
  const summary = summaries.find((s) => s.name === decodedName);

  if (!summary) notFound();

  const sortedMatches = [...summary.matches].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="mx-auto max-w-4xl">
      <Link
        href="/tournaments"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-medium-gray hover:text-atp-navy"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Tournaments
      </Link>

      <div className="mb-6 rounded-xl bg-atp-navy p-6 text-white">
        <h1 className="text-2xl font-bold">{summary.name}</h1>
        <p className="mt-1 text-sm text-white/60">{summary.years.join(", ")}</p>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Matches" value={String(summary.matches.length)} />
        <StatCard label="Wins" value={String(summary.wins)} accent="win" />
        <StatCard label="Losses" value={String(summary.losses)} accent="loss" />
        <StatCard label="Win Rate" value={formatPercent(summary.winPercentage)} />
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-white shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Round</TableHead>
              <TableHead>Opponent</TableHead>
              <TableHead>Score</TableHead>
              <TableHead className="text-right">Result</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedMatches.map((match) => (
              <TableRow key={match.id}>
                <TableCell className="p-0">
                  <Link href={`/matches/${match.id}`} className="block px-4 py-3">
                    {formatDateShort(match.date)}
                  </Link>
                </TableCell>
                <TableCell>
                  <Link href={`/matches/${match.id}`}>{match.round}</Link>
                </TableCell>
                <TableCell>
                  <Link href={`/matches/${match.id}`}>{match.opponentName}</Link>
                </TableCell>
                <TableCell>
                  <Link href={`/matches/${match.id}`}>
                    <MatchScore match={match} />
                  </Link>
                </TableCell>
                <TableCell className="text-right">
                  <Link href={`/matches/${match.id}`} className="inline-flex justify-end">
                    <MatchResultBadge result={match.result} isWalkover={match.isWalkover} />
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
