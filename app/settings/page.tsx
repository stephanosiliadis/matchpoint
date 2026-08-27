import { getSettings } from "@/lib/store";
import { PageHeader } from "@/components/layout/page-header";
import { SettingsForm } from "@/components/settings/settings-form";

export default async function SettingsPage() {
  const settings = await getSettings();

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Settings" description="Manage your Matchpoint preferences." />
      <SettingsForm defaultPlayerName={settings.playerName} />
    </div>
  );
}
