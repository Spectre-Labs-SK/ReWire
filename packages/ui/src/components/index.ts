export type ComponentVariant = "primary" | "secondary" | "ghost";

export type ButtonSpec = {
  label: string;
  variant: ComponentVariant;
  minTouchTarget: 44;
};

export type CardSpec = {
  title?: string;
  hasHudBrackets: boolean;
};

export type BotCharacter = "ally" | "err";

export const componentInventory = [
  "Button",
  "Card",
  "Text",
  "Avatar",
  "Screen",
  "WaveformBar",
  "IncomingTransmission",
  "HUDBracket",
  "GlitchTransition",
  "ERRBot"
] as const;
