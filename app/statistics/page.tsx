import { BarChart3 } from "lucide-react";

import { getAllMatches } from "@/lib/store";
import {
  computeCareerRecord,
  computePerformanceStats,
  computeCareerBests,
} from "@/lib/stats";
import { formatAverage, formatPercent } from "@/lib/format";
import { PageHeader } from "@/components/layout/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { EmptyState } from "@/components/empty-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function StatisticsPage() {
  const matches = await getAllMatches();

  if (matches.length === 0) {
    return (
      <div className="mx-auto max-w-2xl">
        <PageHeader title="Statistics" description="Deeper insight into your career." />
        <EmptyState
          icon={BarChart3}
          title="No statistics yet"
          description="Add a match to start seeing your career statistics."
          actionHref="/matches/new"
          actionLabel="Add Match"
        />
      </div>
    );
  }

  const record = computeCareerRecord(matches);
  const performance = computePerformanceStats(matches);
  const bests = computeCareerBests(matches);

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader title="Statistics" description="Deeper insight into your career." />

      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-medium-gray">
        Match Statistics
      </h2>
      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <StatCard label="Total Matches" value={String(record.totalMatches)} />
        <StatCard label="Wins" value={String(record.wins)} accent="win" />
        <StatCard label="Losses" value={String(record.losses)} accent="loss" />
        <StatCard label="Win %" value={formatPercent(record.winPercentage)} />
        <StatCard label="Sets Won" value={String(record.setsWon)} accent="win" />
        <StatCard label="Sets Lost" value={String(record.setsLost)} accent="loss" />
        <StatCard label="Set Win %" value={formatPercent(record.setWinPercentage)} />
        <StatCard
          label="Incomplete"
          value={String(record.incomplete)}
        />
      </div>

      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-medium-gray">
        Performance Statistics
      </h2>
      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Total Aces" value={String(performance.totalAces)} />
        <StatCard label="Avg Aces / Match" value={formatAverage(performance.avgAces)} />
        <StatCard
          label="Total Double Faults"
          value={String(performance.totalDoubleFaults)}
        />
        <StatCard
          label="Avg DF / Match"
          value={formatAverage(performance.avgDoubleFaults)}
        />
        <StatCard label="Total Winners" value={String(performance.totalWinners)} />
        <StatCard
          label="Avg Winners / Match"
          value={formatAverage(performance.avgWinners)}
        />
        <StatCard
          label="Total Unforced Errors"
          value={String(performance.totalUnforcedErrors)}
        />
        <StatCard
          label="Avg UE / Match"
          value={formatAverage(performance.avgUnforcedErrors)}
        />
      </div>

      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-medium-gray">
        Career Bests
      </h2>
      <Card>
        <CardHeader>
          <CardTitle>Personal Records</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            <BestStat label="Most Aces" value={bests.mostAces} />
            <BestStat label="Most Winners" value={bests.mostWinners} />
            <BestStat
              label="Fewest Double Faults"
              value={bests.fewestDoubleFaults ?? 0}
            />
            <BestStat
              label="Fewest Unforced Errors"
              value={bests.fewestUnforcedErrors ?? 0}
            />
            <BestStat label="Best Win Streak" value={bests.bestWinStreak} />
            <BestStat
              label="Best Win %"
              value={Math.round(record.winPercentage)}
              suffix="%"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function BestStat({
  label,
  value,
  suffix = "",
}: {
  label: string;
  value: number;
  suffix?: string;
}) {
  return (
    <div>
      <p className="font-stat text-3xl font-bold text-atp-navy">
        {value}
        {suffix}
      </p>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-medium-gray">
        {label}
      </p>
    </div>
  );
}
