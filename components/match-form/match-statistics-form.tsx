"use client";

import type { MatchStatistics } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const FIELDS: {
  label: string;
  playerKey: keyof MatchStatistics;
  opponentKey: keyof MatchStatistics;
}[] = [
  { label: "Aces", playerKey: "playerAces", opponentKey: "opponentAces" },
  {
    label: "Double Faults",
    playerKey: "playerDoubleFaults",
    opponentKey: "opponentDoubleFaults",
  },
  { label: "Winners", playerKey: "playerWinners", opponentKey: "opponentWinners" },
  {
    label: "Unforced Errors",
    playerKey: "playerUnforcedErrors",
    opponentKey: "opponentUnforcedErrors",
  },
];

export function MatchStatisticsForm({
  statistics,
  onChange,
  playerName,
  opponentName,
}: {
  statistics: MatchStatistics;
  onChange: (statistics: MatchStatistics) => void;
  playerName: string;
  opponentName: string;
}) {
  function update(key: keyof MatchStatistics, value: number) {
    onChange({ ...statistics, [key]: Math.max(0, value) });
  }

  return (
    <div className="space-y-4">
      {FIELDS.map((field) => (
        <div
          key={field.label}
          className="rounded-lg border border-border bg-white p-4"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-medium-gray">
            {field.label}
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor={field.playerKey}>{playerName || "You"}</Label>
              <Input
                id={field.playerKey}
                type="number"
                min={0}
                value={statistics[field.playerKey]}
                onChange={(e) => update(field.playerKey, Number(e.target.value))}
                className="font-stat mt-1"
              />
            </div>
            <div>
              <Label htmlFor={field.opponentKey}>{opponentName || "Opponent"}</Label>
              <Input
                id={field.opponentKey}
                type="number"
                min={0}
                value={statistics[field.opponentKey]}
                onChange={(e) => update(field.opponentKey, Number(e.target.value))}
                className="font-stat mt-1"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
