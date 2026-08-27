import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

import type { Match, MatchInput, Settings } from "./types";
import { computeMatchOutcome } from "./match-logic";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

type Database = {
  matches: Match[];
  settings: Settings;
};

const DEFAULT_DB: Database = {
  matches: [],
  settings: { playerName: "You" },
};

// Serialize writes so concurrent server actions don't clobber each other.
let writeQueue: Promise<void> = Promise.resolve();

async function ensureDb(): Promise<Database> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const raw = await fs.readFile(DB_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Database;
    return {
      matches: parsed.matches ?? [],
      settings: parsed.settings ?? DEFAULT_DB.settings,
    };
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DB_FILE, JSON.stringify(DEFAULT_DB, null, 2), "utf-8");
    return DEFAULT_DB;
  }
}

async function saveDb(db: Database): Promise<void> {
  const run = async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DB_FILE, JSON.stringify(db, null, 2), "utf-8");
  };
  writeQueue = writeQueue.then(run, run);
  return writeQueue;
}

export async function getAllMatches(): Promise<Match[]> {
  const db = await ensureDb();
  return [...db.matches].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getMatchById(id: string): Promise<Match | undefined> {
  const db = await ensureDb();
  return db.matches.find((m) => m.id === id);
}

export async function createMatch(input: MatchInput): Promise<Match> {
  const db = await ensureDb();
  const { winner, result, isWalkover } = computeMatchOutcome(
    input.sets,
    input.incomplete,
    input.walkoverWinner
  );
  const now = new Date().toISOString();
  const match: Match = {
    id: randomUUID(),
    date: input.date,
    tournament: input.tournament.trim(),
    round: input.round.trim(),
    playerName: input.playerName.trim(),
    opponentName: input.opponentName.trim(),
    sets: input.sets,
    statistics: input.statistics,
    winner,
    result,
    isWalkover,
    createdAt: now,
    updatedAt: now,
  };
  db.matches.push(match);
  await saveDb(db);
  return match;
}

export async function updateMatch(
  id: string,
  input: MatchInput
): Promise<Match | undefined> {
  const db = await ensureDb();
  const index = db.matches.findIndex((m) => m.id === id);
  if (index === -1) return undefined;

  const { winner, result, isWalkover } = computeMatchOutcome(
    input.sets,
    input.incomplete,
    input.walkoverWinner
  );
  const existing = db.matches[index];
  const updated: Match = {
    ...existing,
    date: input.date,
    tournament: input.tournament.trim(),
    round: input.round.trim(),
    playerName: input.playerName.trim(),
    opponentName: input.opponentName.trim(),
    sets: input.sets,
    statistics: input.statistics,
    winner,
    result,
    isWalkover,
    updatedAt: new Date().toISOString(),
  };
  db.matches[index] = updated;
  await saveDb(db);
  return updated;
}

export async function deleteMatch(id: string): Promise<boolean> {
  const db = await ensureDb();
  const before = db.matches.length;
  db.matches = db.matches.filter((m) => m.id !== id);
  await saveDb(db);
  return db.matches.length < before;
}

export async function getSettings(): Promise<Settings> {
  const db = await ensureDb();
  return db.settings;
}

export async function updateSettings(settings: Settings): Promise<Settings> {
  const db = await ensureDb();
  db.settings = settings;
  await saveDb(db);
  return settings;
}
