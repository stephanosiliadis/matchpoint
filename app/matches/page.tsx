import Link from "next/link";
import { Plus, ListOrdered } from "lucide-react";

import { getAllMatches } from "@/lib/store";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { MatchesExplorer } from "@/components/matches/matches-explorer";
import { EmptyState } from "@/components/empty-state";

export default async function MatchesPage() {
  const matches = await getAllMatches();

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title="Matches"
        description={`${matches.length} match${matches.length === 1 ? "" : "es"} recorded`}
        action={
          <Button asChild variant="accent">
            <Link href="/matches/new">
              <Plus className="h-4 w-4" />
              Add Match
            </Link>
          </Button>
        }
      />

      {matches.length === 0 ? (
        <EmptyState
          icon={ListOrdered}
          title="No matches yet"
          description="Add your first match to start your career journal."
          actionHref="/matches/new"
          actionLabel="Add Match"
        />
      ) : (
        <MatchesExplorer matches={matches} />
      )}
    </div>
  );
}
