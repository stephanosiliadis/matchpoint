"use client";

import * as React from "react";

import { updateSettingsAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SettingsForm({ defaultPlayerName }: { defaultPlayerName: string }) {
  const [playerName, setPlayerName] = React.useState(defaultPlayerName);
  const [pending, setPending] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setSaved(false);
    setError(null);
    const result = await updateSettingsAction({ playerName });
    setPending(false);
    if (result.success) {
      setSaved(true);
    } else {
      setError(result.errors[0]);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Player Information</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="playerName">Your Name</Label>
            <Input
              id="playerName"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              className="mt-1 max-w-sm"
            />
            <p className="mt-1.5 text-xs text-medium-gray">
              This is how you&apos;ll appear as Player 1 on new matches.
            </p>
          </div>
          {error && <p className="text-sm font-medium text-loss">{error}</p>}
          <div className="flex items-center gap-3">
            <Button type="submit" variant="accent" disabled={pending}>
              {pending ? "Saving…" : "Save Changes"}
            </Button>
            {saved && <span className="text-sm font-medium text-win">Saved!</span>}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
