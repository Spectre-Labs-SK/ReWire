import type { StreakState } from "./types";

export async function getStreakState(kidId: string): Promise<StreakState> {
  return {
    best: 0,
    current: 0,
    kidId
  };
}
