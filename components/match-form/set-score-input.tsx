"use client";

import { Plus, X } from "lucide-react";

import type { SetScore } from "@/lib/types";
import { isValidSetScore } from "@/lib/match-logic";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function SetScoreInput({
  sets,
  onChange,
  playerName,
  opponentName,
  disabled,
}: {
  sets: SetScore[];
  onChange: (sets: SetScore[]) => void;
  playerName: string;
  opponentName: string;
  disabled?: boolean;
}) {
  function updateSet(index: number, field: "playerScore" | "opponentScore", value: number) {
    const next = sets.map((s, i) => (i === index ? { ...s, [field]: value } : s));
    onChange(next);
  }

  function toggleTiebreak(index: number, enabled: boolean) {
    const next = sets.map((s, i) =>
      i === index
        ? {
            ...s,
            tiebreak: enabled ? { playerPoints: 0, opponentPoints: 0 } : undefined,
          }
        : s
    );
    onChange(next);
  }

  function updateTiebreak(index: number, field: "playerPoints" | "opponentPoints", value: number) {
    const next = sets.map((s, i) =>
      i === index && s.tiebreak ? { ...s, tiebreak: { ...s.tiebreak, [field]: value } } : s
    );
    onChange(next);
  }

  function addSet() {
    if (sets.length >= 7) return;
    onChange([...sets, { playerScore: 0, opponentScore: 0 }]);
  }

  function removeSet(index: number) {
    onChange(sets.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-3">
      {sets.map((set, index) => {
        const touched = set.playerScore > 0 || set.opponentScore > 0;
        const valid = disabled || !touched || isValidSetScore(set.playerScore, set.opponentScore);
        return (
          <div
            key={index}
            className={cn(
              "rounded-lg border border-border bg-white p-4",
              !valid && "border-loss/50 bg-loss/5"
            )}
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wide text-medium-gray">
                Set {index + 1}
              </p>
              {sets.length > 1 && !disabled && (
                <button
                  type="button"
                  onClick={() => removeSet(index)}
                  className="text-medium-gray hover:text-loss"
                  aria-label={`Remove set ${index + 1}`}
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor={`set-${index}-player`}>{playerName || "You"}</Label>
                <Input
                  id={`set-${index}-player`}
                  type="number"
                  min={0}
                  max={30}
                  disabled={disabled}
                  value={set.playerScore}
                  onChange={(e) => updateSet(index, "playerScore", Number(e.target.value))}
                  className="font-stat mt-1"
                />
              </div>
              <div>
                <Label htmlFor={`set-${index}-opponent`}>{opponentName || "Opponent"}</Label>
                <Input
                  id={`set-${index}-opponent`}
                  type="number"
                  min={0}
                  max={30}
                  disabled={disabled}
                  value={set.opponentScore}
                  onChange={(e) =>
                    updateSet(index, "opponentScore", Number(e.target.value))
                  }
                  className="font-stat mt-1"
                />
              </div>
            </div>

            {!valid && (
              <p className="mt-2 text-xs font-medium text-loss">
                A set can&apos;t end in a tie — enter a winning score for one side.
              </p>
            )}

            {!disabled && (
              <div className="mt-3 border-t border-border pt-3">
                <label className="flex items-center gap-2 text-xs font-medium text-medium-gray">
                  <input
                    type="checkbox"
                    checked={!!set.tiebreak}
                    onChange={(e) => toggleTiebreak(index, e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-border accent-atp-navy"
                  />
                  This set was decided by a tiebreak
                </label>
                {set.tiebreak && (
                  <div className="mt-2 grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor={`set-${index}-tb-player`}>
                        {playerName || "You"} (tiebreak pts)
                      </Label>
                      <Input
                        id={`set-${index}-tb-player`}
                        type="number"
                        min={0}
                        max={99}
                        value={set.tiebreak.playerPoints}
                        onChange={(e) =>
                          updateTiebreak(index, "playerPoints", Number(e.target.value))
                        }
                        className="font-stat mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`set-${index}-tb-opponent`}>
                        {opponentName || "Opponent"} (tiebreak pts)
                      </Label>
                      <Input
                        id={`set-${index}-tb-opponent`}
                        type="number"
                        min={0}
                        max={99}
                        value={set.tiebreak.opponentPoints}
                        onChange={(e) =>
                          updateTiebreak(index, "opponentPoints", Number(e.target.value))
                        }
                        className="font-stat mt-1"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}

      {!disabled && sets.length < 7 && (
        <Button type="button" variant="outline" size="sm" onClick={addSet}>
          <Plus className="h-4 w-4" />
          Add Set
        </Button>
      )}

      <p className="text-xs text-medium-gray">
        Enter the final game score for each set (e.g. a Fast4 set won 4-3 in a
        breaker, or a standard set won 7-6). Formats vary by tournament, so any
        non-tied score is accepted.
      </p>
    </div>
  );
}
