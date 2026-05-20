import type { GeneratedLevelResponse, Json, KidProfile } from "@rewired/db";

export type KidSession = {
  sessionId: string;
  kidId: string;
  startedAt: string;
};

export type BehaviorEventInput = {
  eventType: string;
  eventData?: Json;
  sessionId: string;
};

export type AdaptiveProfile = {
  kidId: string;
  sessionsObserved: number;
  preferredPace: "slow" | "steady" | "fast";
  interests: string[];
};

export type KidProgress = {
  kidId: string;
  levelId: string;
  status: "not_started" | "in_progress" | "complete";
  updatedAt: string;
};

export type StreakState = {
  kidId: string;
  current: number;
  best: number;
};

export type Achievement = {
  id: string;
  title: string;
  unlockedAt: string;
};

export type WorldSummary = {
  id: string;
  kidId: string;
  title: string;
  contributionCount: number;
};

export type CreationSummary = {
  id: string;
  kidId: string;
  title: string;
  shareToken: string;
  createdAt: string;
};

export type RandomKidProfileDraft = Pick<KidProfile, "displayName" | "avatarId" | "currentChapter">;

export type MockGeneratedLevel = GeneratedLevelResponse & {
  source: "phase-0-mock";
};
