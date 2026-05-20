import type { CreationSummary } from "./types";

export async function listCreations(kidId: string): Promise<CreationSummary[]> {
  void kidId;
  return [];
}

export async function saveCreation(draft: Omit<CreationSummary, "createdAt" | "shareToken">): Promise<CreationSummary> {
  return {
    ...draft,
    createdAt: new Date(0).toISOString(),
    shareToken: "PHASE0"
  };
}
