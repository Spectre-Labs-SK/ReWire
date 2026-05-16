export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export type KidProfile = {
  id: string;
  userId: string;
  displayName: string;
  emailBackup?: string | null;
  birthYear?: number | null;
  avatarId?: string | null;
  currentChapter: number;
  createdAt: string;
};

export type AdultProfile = {
  id: string;
  email: string;
  displayName?: string | null;
  progressionStage: 0 | 1 | 2 | 3 | 4;
  createdAt: string;
};

export type BehaviorEvent = {
  id: string;
  kidId: string;
  eventType: string;
  eventData: Json;
  sessionId: string;
  createdAt: string;
};

export type GeneratedLevelResponse = {
  levelData: Json;
  learningPathway: Json;
  adaptiveInsights: Json;
};
