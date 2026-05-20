import type { Achievement, KidProgress } from "./types";

export async function getUnlockedAchievements(): Promise<Achievement[]> {
  return [];
}

export async function evaluateAchievements(progress: KidProgress): Promise<Achievement[]> {
  void progress;
  return [];
}
