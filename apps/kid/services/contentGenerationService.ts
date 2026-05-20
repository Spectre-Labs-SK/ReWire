import type { MockGeneratedLevel } from "./types";

export async function requestGeneratedLevel(kidId: string): Promise<MockGeneratedLevel> {
  return {
    adaptiveInsights: { kidId, status: "mock" },
    learningPathway: { next: "phase-1-edge-function" },
    levelData: { title: "Phase 0 Mock Level" },
    source: "phase-0-mock"
  };
}
