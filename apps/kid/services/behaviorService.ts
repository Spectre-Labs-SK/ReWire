import type { BehaviorEventInput } from "./types";

export async function logBehaviorEvent(input: BehaviorEventInput): Promise<void> {
  void input;
}

export async function flushBehaviorEvents(): Promise<{ flushed: number }> {
  return { flushed: 0 };
}
