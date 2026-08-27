"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import type { MatchInput, Settings } from "@/lib/types";
import { validateMatchInput } from "@/lib/match-logic";
import * as store from "@/lib/store";

export type ActionResult = { success: true } | { success: false; errors: string[] };

export async function createMatchAction(input: MatchInput): Promise<ActionResult> {
  const errors = validateMatchInput(input);
  if (errors.length > 0) {
    return { success: false, errors };
  }

  const match = await store.createMatch(input);
  revalidatePath("/");
  revalidatePath("/matches");
  revalidatePath("/statistics");
  revalidatePath("/tournaments");
  redirect(`/matches/${match.id}`);
}

export async function updateMatchAction(
  id: string,
  input: MatchInput
): Promise<ActionResult> {
  const errors = validateMatchInput(input);
  if (errors.length > 0) {
    return { success: false, errors };
  }

  const match = await store.updateMatch(id, input);
  if (!match) {
    return { success: false, errors: ["Match not found."] };
  }

  revalidatePath("/");
  revalidatePath("/matches");
  revalidatePath(`/matches/${id}`);
  revalidatePath("/statistics");
  revalidatePath("/tournaments");
  redirect(`/matches/${id}`);
}

export async function deleteMatchAction(id: string): Promise<void> {
  await store.deleteMatch(id);
  revalidatePath("/");
  revalidatePath("/matches");
  revalidatePath("/statistics");
  revalidatePath("/tournaments");
  redirect("/matches");
}

export async function updateSettingsAction(settings: Settings): Promise<ActionResult> {
  if (!settings.playerName?.trim()) {
    return { success: false, errors: ["Player name is required."] };
  }
  await store.updateSettings({ playerName: settings.playerName.trim() });
  revalidatePath("/", "layout");
  return { success: true };
}
