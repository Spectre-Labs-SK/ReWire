import type { KidSession, RandomKidProfileDraft } from "./types";

const adjectives = ["Neon", "Static", "Clever", "Signal"];
const names = ["Coder", "Bot", "Spark", "Builder"];

export function createRandomProfileDraft(seed = 0): RandomKidProfileDraft {
  const adjective = adjectives[seed % adjectives.length] ?? "Neon";
  const name = names[(seed + 1) % names.length] ?? "Coder";

  return {
    avatarId: "main-bot-01",
    currentChapter: 1,
    displayName: `${adjective}${name}${100 + seed}`
  };
}

export async function startAnonymousSession(): Promise<KidSession> {
  return {
    kidId: "phase-0-kid",
    sessionId: "phase-0-session",
    startedAt: new Date(0).toISOString()
  };
}
