"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

import type { Match, MatchInput } from "@/lib/types";
import { ROUND_OPTIONS, CUSTOM_ROUND_VALUE, emptyStatistics } from "@/lib/types";
import { validateMatchInput } from "@/lib/match-logic";
import { todayIso } from "@/lib/format";
import { createMatchAction, updateMatchAction } from "@/app/actions";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SetScoreInput } from "@/components/match-form/set-score-input";
import { MatchStatisticsForm } from "@/components/match-form/match-statistics-form";

type Props = {
  mode: "create" | "edit";
  match?: Match;
  defaultPlayerName: string;
};

type WalkoverChoice = "none" | "player" | "opponent";

function deriveInitialRound(round: string | undefined) {
  if (!round) return { preset: ROUND_OPTIONS[0] as string, custom: "" };
  const isPreset = (ROUND_OPTIONS as readonly string[]).includes(round);
  return isPreset
    ? { preset: round, custom: "" }
    : { preset: CUSTOM_ROUND_VALUE, custom: round };
}

export function MatchForm({ mode, match, defaultPlayerName }: Props) {
  const router = useRouter();
  const [pending, setPending] = React.useState(false);
  const [errors, setErrors] = React.useState<string[]>([]);

  const initialRound = deriveInitialRound(match?.round);

  const [tournament, setTournament] = React.useState(match?.tournament ?? "");
  const [roundPreset, setRoundPreset] = React.useState(initialRound.preset);
  const [customRound, setCustomRound] = React.useState(initialRound.custom);
  const [date, setDate] = React.useState(match?.date ?? todayIso());
  const [playerName, setPlayerName] = React.useState(
    match?.playerName ?? defaultPlayerName
  );
  const [opponentName, setOpponentName] = React.useState(match?.opponentName ?? "");
  const [sets, setSets] = React.useState(
    match?.sets ?? [{ playerScore: 0, opponentScore: 0 }]
  );
  const [statistics, setStatistics] = React.useState(
    match?.statistics ?? emptyStatistics
  );

  const initialIncomplete = match ? match.result === "INCOMPLETE" || match.isWalkover : false;
  const initialWalkoverChoice: WalkoverChoice = match?.isWalkover
    ? match.winner === "player"
      ? "player"
      : "opponent"
    : "none";

  const [incomplete, setIncomplete] = React.useState(initialIncomplete);
  const [walkoverChoice, setWalkoverChoice] =
    React.useState<WalkoverChoice>(initialWalkoverChoice);

  const effectiveRound = roundPreset === CUSTOM_ROUND_VALUE ? customRound : roundPreset;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const input: MatchInput = {
      date,
      tournament,
      round: effectiveRound,
      playerName,
      opponentName,
      sets,
      statistics,
      incomplete,
      walkoverWinner: incomplete
        ? walkoverChoice === "none"
          ? null
          : walkoverChoice
        : null,
    };

    const clientErrors = validateMatchInput(input);
    if (clientErrors.length > 0) {
      setErrors(clientErrors);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setErrors([]);
    setPending(true);
    try {
      const result =
        mode === "create"
          ? await createMatchAction(input)
          : await updateMatchAction(match!.id, input);

      // If we got here, the server action returned instead of redirecting,
      // which only happens on validation failure.
      if (result && !result.success) {
        setErrors(result.errors);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch (err) {
      // Next.js redirect() throws a special error to perform navigation;
      // rethrow anything that isn't that.
      if (err instanceof Error && err.message === "NEXT_REDIRECT") throw err;
      setErrors(["Something went wrong. Your match was not saved. Please try again."]);
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 pb-16">
      {errors.length > 0 && (
        <div className="rounded-lg border border-loss/40 bg-loss/5 p-4">
          <p className="text-sm font-semibold text-loss">
            Unable to save match. Please fix the following:
          </p>
          <ul className="mt-2 list-inside list-disc text-sm text-loss">
            {errors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Match Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="tournament">Tournament</Label>
            <Input
              id="tournament"
              placeholder="e.g. Patras Open"
              value={tournament}
              onChange={(e) => setTournament(e.target.value)}
              className="mt-1"
              required
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="round">Round</Label>
              <Select value={roundPreset} onValueChange={setRoundPreset}>
                <SelectTrigger id="round" className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ROUND_OPTIONS.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                  <SelectItem value={CUSTOM_ROUND_VALUE}>Custom…</SelectItem>
                </SelectContent>
              </Select>
              {roundPreset === CUSTOM_ROUND_VALUE && (
                <Input
                  placeholder="e.g. Pool B, Consolation Final"
                  value={customRound}
                  onChange={(e) => setCustomRound(e.target.value)}
                  className="mt-2"
                  required
                />
              )}
            </div>
            <div>
              <Label htmlFor="date">Match Date</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1"
                required
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Players</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="playerName">Player 1 (You)</Label>
            <Input
              id="playerName"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              className="mt-1"
              required
            />
          </div>
          <div>
            <Label htmlFor="opponentName">Player 2 (Opponent)</Label>
            <Input
              id="opponentName"
              placeholder="Opponent name"
              value={opponentName}
              onChange={(e) => setOpponentName(e.target.value)}
              className="mt-1"
              required
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sets & Scores</CardTitle>
        </CardHeader>
        <CardContent>
          <SetScoreInput
            sets={sets}
            onChange={setSets}
            playerName={playerName}
            opponentName={opponentName}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Match Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <MatchStatisticsForm
            statistics={statistics}
            onChange={setStatistics}
            playerName={playerName}
            opponentName={opponentName}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Match Ended Early?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-medium text-charcoal">
            <input
              type="checkbox"
              checked={incomplete}
              onChange={(e) => {
                setIncomplete(e.target.checked);
                if (!e.target.checked) setWalkoverChoice("none");
              }}
              className="h-4 w-4 rounded border-border accent-atp-navy"
            />
            This match wasn&apos;t finished under normal play (retirement, withdrawal, abandoned)
          </label>

          {incomplete && (
            <div>
              <Label htmlFor="walkover">Result</Label>
              <Select
                value={walkoverChoice}
                onValueChange={(v) => setWalkoverChoice(v as WalkoverChoice)}
              >
                <SelectTrigger id="walkover" className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="player">
                    {playerName || "You"} won by walkover / retirement
                  </SelectItem>
                  <SelectItem value="opponent">
                    {opponentName || "Opponent"} won by walkover / retirement
                  </SelectItem>
                  <SelectItem value="none">No result (abandoned, no winner)</SelectItem>
                </SelectContent>
              </Select>
              <p className="mt-1.5 text-xs text-medium-gray">
                A walkover result still counts toward your win/loss record. Any
                sets played before the match ended can still be entered above.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button type="submit" variant="accent" disabled={pending}>
          {pending ? "Saving…" : mode === "create" ? "Save Match" : "Save Changes"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={pending}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
