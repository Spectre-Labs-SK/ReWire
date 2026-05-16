import { componentInventory, rewiredColors } from "@rewired/ui";

export const kidApp = {
  name: "ReWired",
  platforms: ["android", "web"],
  routes: [
    "/onboarding",
    "/home",
    "/worlds",
    "/worlds/[id]",
    "/levels/[id]",
    "/play/[id]",
    "/settings"
  ],
  tabs: ["Home", "Worlds", "Settings"],
  theme: rewiredColors,
  sharedComponents: componentInventory
} as const;
