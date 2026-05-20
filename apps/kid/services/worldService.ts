import type { WorldSummary } from "./types";

export async function listWorlds(kidId: string): Promise<WorldSummary[]> {
  return [
    {
      contributionCount: 0,
      id: "phase-0-world",
      kidId,
      title: "First Signal"
    }
  ];
}

export async function getWorld(kidId: string, worldId: string): Promise<WorldSummary> {
  return {
    contributionCount: 0,
    id: worldId,
    kidId,
    title: "First Signal"
  };
}
