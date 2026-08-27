import type { Match } from "./types";
import { setsWon } from "./match-logic";

export type CareerRecord = {
  totalMatches: number;
  completedMatches: number;
  wins: number;
  losses: number;
  incomplete: number;
  winPercentage: number; // 0-100
  setsWon: number;
  setsLost: number;
  setWinPercentage: number;
};

export function computeCareerRecord(matches: Match[]): CareerRecord {
  let wins = 0;
  let losses = 0;
  let incomplete = 0;
  let setsWonTotal = 0;
  let setsLostTotal = 0;

  for (const match of matches) {
    if (match.result === "WIN") wins++;
    else if (match.result === "LOSS") losses++;
    else incomplete++;

    const { player, opponent } = setsWon(match);
    setsWonTotal += player;
    setsLostTotal += opponent;
  }

  const completedMatches = wins + losses;
  const winPercentage = completedMatches > 0 ? (wins / completedMatches) * 100 : 0;
  const totalSets = setsWonTotal + setsLostTotal;
  const setWinPercentage = totalSets > 0 ? (setsWonTotal / totalSets) * 100 : 0;

  return {
    totalMatches: matches.length,
    completedMatches,
    wins,
    losses,
    incomplete,
    winPercentage,
    setsWon: setsWonTotal,
    setsLost: setsLostTotal,
    setWinPercentage,
  };
}

export type PerformanceStats = {
  totalAces: number;
  avgAces: number;
  totalDoubleFaults: number;
  avgDoubleFaults: number;
  totalWinners: number;
  avgWinners: number;
  totalUnforcedErrors: number;
  avgUnforcedErrors: number;
};

export function computePerformanceStats(matches: Match[]): PerformanceStats {
  const completed = matches.filter((m) => m.result !== "INCOMPLETE");
  const n = completed.length || 1;

  const totals = completed.reduce(
    (acc, m) => {
      acc.aces += m.statistics.playerAces;
      acc.doubleFaults += m.statistics.playerDoubleFaults;
      acc.winners += m.statistics.playerWinners;
      acc.unforcedErrors += m.statistics.playerUnforcedErrors;
      return acc;
    },
    { aces: 0, doubleFaults: 0, winners: 0, unforcedErrors: 0 }
  );

  return {
    totalAces: totals.aces,
    avgAces: totals.aces / n,
    totalDoubleFaults: totals.doubleFaults,
    avgDoubleFaults: totals.doubleFaults / n,
    totalWinners: totals.winners,
    avgWinners: totals.winners / n,
    totalUnforcedErrors: totals.unforcedErrors,
    avgUnforcedErrors: totals.unforcedErrors / n,
  };
}

export type CareerBests = {
  mostAces: number;
  mostWinners: number;
  fewestDoubleFaults: number | null;
  fewestUnforcedErrors: number | null;
  bestWinStreak: number;
};

export function computeCareerBests(matches: Match[]): CareerBests {
  const completed = matches.filter((m) => m.result !== "INCOMPLETE");

  const mostAces = completed.reduce((max, m) => Math.max(max, m.statistics.playerAces), 0);
  const mostWinners = completed.reduce(
    (max, m) => Math.max(max, m.statistics.playerWinners),
    0
  );
  const fewestDoubleFaults =
    completed.length > 0
      ? completed.reduce(
          (min, m) => Math.min(min, m.statistics.playerDoubleFaults),
          Infinity
        )
      : null;
  const fewestUnforcedErrors =
    completed.length > 0
      ? completed.reduce(
          (min, m) => Math.min(min, m.statistics.playerUnforcedErrors),
          Infinity
        )
      : null;

  // Win streak: iterate matches in chronological order.
  const chronological = [...completed].sort((a, b) => (a.date > b.date ? 1 : -1));
  let bestStreak = 0;
  let currentStreak = 0;
  for (const match of chronological) {
    if (match.result === "WIN") {
      currentStreak++;
      bestStreak = Math.max(bestStreak, currentStreak);
    } else {
      currentStreak = 0;
    }
  }

  return {
    mostAces,
    mostWinners,
    fewestDoubleFaults,
    fewestUnforcedErrors,
    bestWinStreak: bestStreak,
  };
}

export type TournamentSummary = {
  name: string;
  matches: Match[];
  wins: number;
  losses: number;
  incomplete: number;
  winPercentage: number;
  bestRound: string;
  years: string[];
};

const ROUND_RANK: Record<string, number> = {
  "Round Robin / Group Stage": 1,
  Qualifying: 1,
  "Round of 128": 2,
  "Round of 64": 3,
  "Round of 32": 4,
  "Round of 16": 5,
  Quarterfinal: 6,
  "Third Place Playoff": 6,
  Semifinal: 7,
  Final: 8,
};

export function computeTournamentSummaries(matches: Match[]): TournamentSummary[] {
  const groups = new Map<string, Match[]>();
  for (const match of matches) {
    const key = match.tournament;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(match);
  }

  const summaries: TournamentSummary[] = [];
  for (const [name, group] of groups.entries()) {
    const wins = group.filter((m) => m.result === "WIN").length;
    const losses = group.filter((m) => m.result === "LOSS").length;
    const incomplete = group.filter((m) => m.result === "INCOMPLETE").length;
    const completed = wins + losses;
    const winPercentage = completed > 0 ? (wins / completed) * 100 : 0;

    let bestRound = group[0]?.round ?? "";
    let bestRank = -1;
    for (const m of group) {
      // Only the best round reached in a WIN or as far as they got counts.
      const rank = ROUND_RANK[m.round] ?? 0;
      if (rank >= bestRank) {
        bestRank = rank;
        bestRound = m.round;
      }
    }

    const years = Array.from(
      new Set(group.map((m) => new Date(m.date).getFullYear().toString()))
    ).sort();

    summaries.push({ name, matches: group, wins, losses, incomplete, winPercentage, bestRound, years });
  }

  return summaries.sort((a, b) => b.matches.length - a.matches.length);
}
