import { componentInventory, rewiredColors } from "@rewired/ui";

export const signalApp = {
  name: "ReWired Signal",
  platforms: ["android"],
  routes: ["/onboarding", "/connect", "/home", "/creation/[share_token]", "/replay/[creation_id]", "/progress", "/learn"],
  guide: "ERR",
  theme: rewiredColors,
  sharedComponents: componentInventory
} as const;
