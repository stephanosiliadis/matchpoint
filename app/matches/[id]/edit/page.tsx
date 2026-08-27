import { notFound } from "next/navigation";

import { PageHeader } from "@/components/layout/page-header";
import { MatchForm } from "@/components/match-form/match-form";
import { getMatchById, getSettings } from "@/lib/store";

export default async function EditMatchPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [match, settings] = await Promise.all([getMatchById(id), getSettings()]);

  if (!match) notFound();

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Edit Match" description={`${match.tournament} · ${match.round}`} />
      <MatchForm mode="edit" match={match} defaultPlayerName={settings.playerName} />
    </div>
  );
}
