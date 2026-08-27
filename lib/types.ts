export type SetScore = {
  playerScore: number;
  opponentScore: number;
  /** Optional tiebreak points, for any set decided by a breaker (7-6, 4-3 Fast4 formats, match tiebreaks, etc). */
  tiebreak?: {
    playerPoints: number;
    opponentPoints: number;
  };
};

export type MatchResult = "WIN" | "LOSS" | "INCOMPLETE";

export type MatchStatistics = {
  playerAces: number;
  opponentAces: number;
  playerDoubleFaults: number;
  opponentDoubleFaults: number;
  playerWinners: number;
  opponentWinners: number;
  playerUnforcedErrors: number;
  opponentUnforcedErrors: number;
};

export type Match = {
  id: string;
  date: string; // ISO date string (yyyy-mm-dd)
  tournament: string;
  round: string;
  playerName: string;
  opponentName: string;
  sets: SetScore[];
  statistics: MatchStatistics;
  winner: "player" | "opponent" | null;
  result: MatchResult;
  /** True when the WIN/LOSS was decided by retirement/withdrawal rather than a completed match. */
  isWalkover: boolean;
  createdAt: string;
  updatedAt: string;
};

export type MatchInput = {
  date: string;
  tournament: string;
  round: string;
  playerName: string;
  opponentName: string;
  sets: SetScore[];
  statistics: MatchStatistics;
  /** Marks the match as not having been completed under normal play. */
  incomplete?: boolean;
  /** When incomplete, who is credited the win by walkover/retirement (null = no result / abandoned with no winner). */
  walkoverWinner?: "player" | "opponent" | null;
};

export type Settings = {
  playerName: string;
};

// Common round presets. The form also allows freeform custom round names,
// since tournament formats vary widely (round robin/group stages, qualifying
// rounds, third-place playoffs, etc).
export const ROUND_OPTIONS = [
  "Round Robin / Group Stage",
  "Qualifying",
  "Round of 128",
  "Round of 64",
  "Round of 32",
  "Round of 16",
  "Quarterfinal",
  "Semifinal",
  "Third Place Playoff",
  "Final",
] as const;

export const CUSTOM_ROUND_VALUE = "__custom__";

export const emptyStatistics: MatchStatistics = {
  playerAces: 0,
  opponentAces: 0,
  playerDoubleFaults: 0,
  opponentDoubleFaults: 0,
  playerWinners: 0,
  opponentWinners: 0,
  playerUnforcedErrors: 0,
  opponentUnforcedErrors: 0,
};
