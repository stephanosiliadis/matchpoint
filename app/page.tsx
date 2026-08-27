import Link from "next/link";
import { Plus, Trophy } from "lucide-react";

import { getAllMatches } from "@/lib/store";
import { computeCareerRecord } from "@/lib/stats";
import { formatPercent } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { CareerRecordRing } from "@/components/dashboard/career-record-ring";
import { StatCard } from "@/components/dashboard/stat-card";
import { RecentMatches } from "@/components/dashboard/recent-matches";
import { EmptyState } from "@/components/empty-state";

export default async function DashboardPage() {
  const matches = await getAllMatches();
  const record = computeCareerRecord(matches);
  const recent = matches.slice(0, 5);

  if (matches.length === 0) {
    return (
      <div className="mx-auto max-w-2xl py-10">
        <EmptyState
          icon={Trophy}
          title="Your career starts here"
          description="You haven't recorded any matches yet. Start building your tennis career journal by recording your first match."
          actionHref="/matches/new"
          actionLabel="Add Match"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-atp-navy">Dashboard</h1>
          <p className="mt-1 text-sm text-medium-gray">Your career at a glance.</p>
        </div>
        <Button asChild variant="accent" className="hidden sm:inline-flex">
          <Link href="/matches/new">
            <Plus className="h-4 w-4" />
            Add Match
          </Link>
        </Button>
      </div>

      <div className="rounded-xl bg-atp-navy p-8">
        <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-white/50">
          Career Record
        </p>
        <CareerRecordRing
          winPercentage={record.winPercentage}
          wins={record.wins}
          losses={record.losses}
          totalMatches={record.totalMatches}
        />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <StatCard label="Matches" value={String(record.totalMatches)} />
        <StatCard label="Wins" value={String(record.wins)} accent="win" />
        <StatCard label="Losses" value={String(record.losses)} accent="loss" />
        <StatCard label="Win Rate" value={formatPercent(record.winPercentage)} />
        <StatCard label="Sets Won" value={String(record.setsWon)} accent="win" />
        <StatCard label="Sets Lost" value={String(record.setsLost)} accent="loss" />
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold text-atp-navy">Recent Matches</h2>
          <Link href="/matches" className="text-sm font-medium text-atp-light-blue hover:underline">
            View all
          </Link>
        </div>
        <RecentMatches matches={recent} />
      </div>
    </div>
  );
}
