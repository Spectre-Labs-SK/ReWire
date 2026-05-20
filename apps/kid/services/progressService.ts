import type { KidProgress } from "./types";

export async function getLevelProgress(kidId: string, levelId: string): Promise<KidProgress> {
  return {
    kidId,
    levelId,
    status: "not_started",
    updatedAt: new Date(0).toISOString()
  };
}

export async function saveLevelProgress(progress: KidProgress): Promise<KidProgress> {
  return progress;
}
