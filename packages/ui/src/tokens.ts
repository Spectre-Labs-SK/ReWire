export const rewiredColors = {
  primary: "#00FF41",
  background: "#0A0A0A",
  surface: "#111111",
  accent: "#00CFFF",
  warning: "#FFB800",
  text: "#CCFFCC",
  muted: "#3A3A3A"
} as const;

export const rewiredTypography = {
  family: "JetBrains Mono, Space Mono, monospace",
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 22
  },
  weights: {
    regular: "400",
    bold: "700"
  }
} as const;

export const rewiredSpacing = {
  base: 4,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32
} as const;

export const rewiredMotion = {
  glitchTransitionMs: 180,
  cursorBlinkMs: 720
} as const;
