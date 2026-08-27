import { PageHeader } from "@/components/layout/page-header";
import { MatchForm } from "@/components/match-form/match-form";
import { getSettings } from "@/lib/store";

export default async function NewMatchPage() {
  const settings = await getSettings();

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Add Match" description="Record a new match to your career journal." />
      <MatchForm mode="create" defaultPlayerName={settings.playerName} />
    </div>
  );
}
