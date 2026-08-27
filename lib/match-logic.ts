import type { Match, MatchInput, MatchResult, MatchStatistics, SetScore } from "./types";

/**
 * Validates a set score. Tennis is played under many different formats
 * across tournaments and leagues (standard sets to 6, Fast4 sets to 4 with
 * a breaker at 3-3, pro-sets to 8/10, match tiebreaks as a "third set", etc),
 * so this intentionally does NOT enforce the standard 6/7-game rule. It only
 * rejects scores that can never be right: negative numbers, non-integers,
 * or a tied score (every set format needs a winner).
 */
export function isValidSetScore(playerScore: number, opponentScore: number): boolean {
  if (
    !Number.isInteger(playerScore) ||
    !Number.isInteger(opponentScore) ||
    playerScore < 0 ||
    opponentScore < 0
  ) {
    return false;
  }
  return playerScore !== opponentScore;
}

export function getSetWinner(set: SetScore): "player" | "opponent" | null {
  if (!isValidSetScore(set.playerScore, set.opponentScore)) return null;
  return set.playerScore > set.opponentScore ? "player" : "opponent";
}

/** Tiebreak points belonging to the side that lost the set (standard tennis notation, e.g. 7-6(4)). */
export function getTiebreakLoserPoints(set: SetScore): number | null {
  if (!set.tiebreak) return null;
  const winner = getSetWinner(set);
  if (!winner) return null;
  return winner === "player" ? set.tiebreak.opponentPoints : set.tiebreak.playerPoints;
}

export type MatchOutcome = {
  winner: Match["winner"];
  result: MatchResult;
  isWalkover: boolean;
};

export function computeMatchOutcome(
  sets: SetScore[],
  incomplete?: boolean,
  walkoverWinner?: "player" | "opponent" | null
): MatchOutcome {
  if (incomplete) {
    if (walkoverWinner === "player") {
      return { winner: "player", result: "WIN", isWalkover: true };
    }
    if (walkoverWinner === "opponent") {
      return { winner: "opponent", result: "LOSS", isWalkover: true };
    }
    return { winner: null, result: "INCOMPLETE", isWalkover: false };
  }

  let playerSets = 0;
  let opponentSets = 0;

  for (const set of sets) {
    const setWinner = getSetWinner(set);
    if (setWinner === "player") playerSets++;
    else if (setWinner === "opponent") opponentSets++;
  }

  if (playerSets === opponentSets) {
    return { winner: null, result: "INCOMPLETE", isWalkover: false };
  }

  return playerSets > opponentSets
    ? { winner: "player", result: "WIN", isWalkover: false }
    : { winner: "opponent", result: "LOSS", isWalkover: false };
}

export function validateMatchInput(input: MatchInput): string[] {
  const errors: string[] = [];

  if (!input.tournament?.trim()) errors.push("Tournament is required.");
  if (!input.round?.trim()) errors.push("Round is required.");
  if (!input.playerName?.trim()) errors.push("Player name is required.");
  if (!input.opponentName?.trim()) errors.push("Opponent name is required.");
  if (!input.date) errors.push("Match date is required.");

  if (input.incomplete) {
    // Partial/abandoned matches may have zero or more (possibly unfinished) sets.
    input.sets?.forEach((set, index) => {
      if (
        !Number.isInteger(set.playerScore) ||
        !Number.isInteger(set.opponentScore) ||
        set.playerScore < 0 ||
        set.opponentScore < 0
      ) {
        errors.push(`Set ${index + 1} has an invalid score.`);
      }
    });
  } else if (!input.sets || input.sets.length === 0) {
    errors.push("At least one set is required.");
  } else {
    input.sets.forEach((set, index) => {
      if (!isValidSetScore(set.playerScore, set.opponentScore)) {
        errors.push(`Set ${index + 1} has an invalid score (${set.playerScore}-${set.opponentScore}).`);
      }
    });
  }

  const stats = input.statistics;
  if (stats) {
    (Object.keys(stats) as (keyof MatchStatistics)[]).forEach((key) => {
      const value = stats[key];
      if (!Number.isInteger(value) || value < 0) {
        errors.push("All statistics must be non-negative whole numbers.");
      }
    });
  }

  return errors;
}

export function setsWon(match: Pick<Match, "sets">) {
  let player = 0;
  let opponent = 0;
  for (const set of match.sets) {
    const winner = getSetWinner(set);
    if (winner === "player") player++;
    else if (winner === "opponent") opponent++;
  }
  return { player, opponent };
}

/** Which side (player/opponent) has the "better" value for a given stat, or null if tied. */
export function betterStatSide(
  stats: MatchStatistics,
  field: "aces" | "winners" | "doubleFaults" | "unforcedErrors"
): "player" | "opponent" | null {
  const higherIsBetter = field === "aces" || field === "winners";
  const playerKey = `player${capitalize(field)}` as keyof MatchStatistics;
  const opponentKey = `opponent${capitalize(field)}` as keyof MatchStatistics;
  const playerValue = stats[playerKey];
  const opponentValue = stats[opponentKey];

  if (playerValue === opponentValue) return null;
  if (higherIsBetter) {
    return playerValue > opponentValue ? "player" : "opponent";
  }
  return playerValue < opponentValue ? "player" : "opponent";
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
