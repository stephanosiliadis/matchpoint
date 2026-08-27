import Link from "next/link";

import type { Match } from "@/lib/types";
import { MatchResultBadge } from "@/components/matches/match-result-badge";
import { MatchScore } from "@/components/matches/match-score";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDateShort } from "@/lib/format";

export function RecentMatches({ matches }: { matches: Match[] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-white shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Tournament</TableHead>
            <TableHead className="hidden sm:table-cell">Round</TableHead>
            <TableHead>Opponent</TableHead>
            <TableHead>Score</TableHead>
            <TableHead className="text-right">Result</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {matches.map((match) => (
            <TableRow key={match.id} className="cursor-pointer">
              <TableCell className="p-0">
                <Link
                  href={`/matches/${match.id}`}
                  className="flex h-full w-full items-center px-4 py-3 text-charcoal"
                >
                  {formatDateShort(match.date)}
                </Link>
              </TableCell>
              <TableCell className="max-w-[160px] truncate font-medium text-atp-navy">
                <Link href={`/matches/${match.id}`}>{match.tournament}</Link>
              </TableCell>
              <TableCell className="hidden text-medium-gray sm:table-cell">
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
  );
}
