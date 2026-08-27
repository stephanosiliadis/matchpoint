"use client";

import * as React from "react";
import Link from "next/link";
import { Search } from "lucide-react";

import type { Match } from "@/lib/types";
import { formatDateShort } from "@/lib/format";
import { MatchResultBadge } from "@/components/matches/match-result-badge";
import { MatchScore } from "@/components/matches/match-score";
import { MatchCard } from "@/components/matches/match-card";
import { EmptyState } from "@/components/empty-state";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ListOrdered } from "lucide-react";

export function MatchesExplorer({ matches }: { matches: Match[] }) {
  const [query, setQuery] = React.useState("");
  const [resultFilter, setResultFilter] = React.useState<string>("all");
  const [tournamentFilter, setTournamentFilter] = React.useState<string>("all");
  const [yearFilter, setYearFilter] = React.useState<string>("all");

  const tournaments = React.useMemo(
    () => Array.from(new Set(matches.map((m) => m.tournament))).sort(),
    [matches]
  );
  const years = React.useMemo(
    () =>
      Array.from(new Set(matches.map((m) => new Date(m.date).getFullYear().toString()))).sort(
        (a, b) => Number(b) - Number(a)
      ),
    [matches]
  );

  const filtered = matches.filter((m) => {
    if (
      query &&
      !`${m.tournament} ${m.opponentName}`.toLowerCase().includes(query.toLowerCase())
    ) {
      return false;
    }
    if (resultFilter !== "all" && m.result !== resultFilter) return false;
    if (tournamentFilter !== "all" && m.tournament !== tournamentFilter) return false;
    if (
      yearFilter !== "all" &&
      new Date(m.date).getFullYear().toString() !== yearFilter
    ) {
      return false;
    }
    return true;
  });

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-medium-gray" />
          <Input
            placeholder="Search matches..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="grid grid-cols-3 gap-2 sm:flex">
          <Select value={resultFilter} onValueChange={setResultFilter}>
            <SelectTrigger className="w-full sm:w-[130px]">
              <SelectValue placeholder="Result" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Results</SelectItem>
              <SelectItem value="WIN">Wins</SelectItem>
              <SelectItem value="LOSS">Losses</SelectItem>
              <SelectItem value="INCOMPLETE">Incomplete</SelectItem>
            </SelectContent>
          </Select>
          <Select value={tournamentFilter} onValueChange={setTournamentFilter}>
            <SelectTrigger className="w-full sm:w-[160px]">
              <SelectValue placeholder="Tournament" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Tournaments</SelectItem>
              {tournaments.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={yearFilter} onValueChange={setYearFilter}>
            <SelectTrigger className="w-full sm:w-[110px]">
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Years</SelectItem>
              {years.map((y) => (
                <SelectItem key={y} value={y}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={ListOrdered}
          title="No matches found"
          description="Try adjusting your search or filters."
        />
      ) : (
        <>
          {/* Mobile: stacked cards */}
          <div className="flex flex-col gap-3 sm:hidden">
            {filtered.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>

          {/* Desktop: table */}
          <div className="hidden overflow-hidden rounded-lg border border-border bg-white shadow-sm sm:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Tournament</TableHead>
                  <TableHead>Round</TableHead>
                  <TableHead>Opponent</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Aces</TableHead>
                  <TableHead>Winners</TableHead>
                  <TableHead className="text-right">Result</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((match) => (
                  <TableRow key={match.id}>
                    <TableCell className="p-0">
                      <Link href={`/matches/${match.id}`} className="block px-4 py-3">
                        {formatDateShort(match.date)}
                      </Link>
                    </TableCell>
                    <TableCell className="max-w-[180px] truncate font-medium text-atp-navy">
                      <Link href={`/matches/${match.id}`}>{match.tournament}</Link>
                    </TableCell>
                    <TableCell className="text-medium-gray">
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
                    <TableCell className="font-stat">
                      <Link href={`/matches/${match.id}`}>
                        {match.statistics.playerAces}
                      </Link>
                    </TableCell>
                    <TableCell className="font-stat">
                      <Link href={`/matches/${match.id}`}>
                        {match.statistics.playerWinners}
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
        </>
      )}
    </div>
  );
}
