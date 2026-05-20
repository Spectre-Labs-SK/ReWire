import type { AdaptiveProfile } from "./types";

export async function getAdaptiveProfile(kidId: string): Promise<AdaptiveProfile> {
  return {
    kidId,
    interests: [],
    preferredPace: "steady",
    sessionsObserved: 0
  };
}

export function shouldGenerateNewContent(profile: AdaptiveProfile): boolean {
  return profile.sessionsObserved >= 10;
}
