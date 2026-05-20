import type { PropsWithChildren, ReactNode } from "react";
import {
  Pressable,
  StyleSheet,
  Text as NativeText,
  View,
  type PressableProps,
  type StyleProp,
  type TextStyle,
  type ViewStyle
} from "react-native";

import { rewiredColors, rewiredMotion, rewiredSpacing, rewiredTypography } from "../tokens";

export type ComponentVariant = "primary" | "secondary" | "ghost";
export type TextVariant = "eyebrow" | "title" | "body" | "caption";
export type BotCharacter = "ally" | "err";

export type ButtonSpec = {
  label: string;
  variant: ComponentVariant;
  minTouchTarget: 44;
};

export type CardSpec = {
  title?: string;
  hasHudBrackets: boolean;
};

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

type ScreenProps = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
}>;

export function Screen({ children, style }: ScreenProps) {
  return (
    <View style={styles.screen}>
      <View style={[styles.screenContent, style]}>{children}</View>
    </View>
  );
}

type RewiredTextProps = PropsWithChildren<{
  variant?: TextVariant;
  color?: string;
  style?: StyleProp<TextStyle>;
}>;

export function Text({ children, color, style, variant = "body" }: RewiredTextProps) {
  return <NativeText style={[styles.textBase, textVariants[variant], color ? { color } : undefined, style]}>{children}</NativeText>;
}

type ButtonProps = PressableProps & {
  label: string;
  variant?: ComponentVariant;
};

export function Button({ label, style, variant = "primary", ...props }: ButtonProps) {
  const staticStyle = typeof style === "function" ? undefined : style;

  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        buttonVariants[variant],
        pressed ? styles.buttonPressed : undefined,
        staticStyle
      ]}
      {...props}
    >
      <Text variant="eyebrow" color={variant === "primary" ? rewiredColors.background : rewiredColors.primary}>
        {label}
      </Text>
    </Pressable>
  );
}

type CardProps = PropsWithChildren<{
  title?: string;
  style?: StyleProp<ViewStyle>;
}>;

export function Card({ children, style, title }: CardProps) {
  return (
    <View style={[styles.card, style]}>
      <HUDBracket position="topLeft" />
      <HUDBracket position="bottomRight" />
      {title ? <Text variant="caption">{title}</Text> : null}
      {children}
    </View>
  );
}

type AvatarProps = {
  label: string;
  character?: BotCharacter;
  style?: StyleProp<ViewStyle>;
};

export function Avatar({ character = "ally", label, style }: AvatarProps) {
  const eyeColor = character === "err" ? rewiredColors.warning : rewiredColors.accent;

  return (
    <View accessibilityLabel={label} style={[styles.avatar, style]}>
      <View style={[styles.avatarEye, { backgroundColor: eyeColor }]} />
      <Text variant="caption">{character === "err" ? "ERR" : "BOT"}</Text>
    </View>
  );
}

type WaveformBarProps = {
  bars?: number;
  active?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function WaveformBar({ active = true, bars = 9, style }: WaveformBarProps) {
  return (
    <View style={[styles.waveform, style]}>
      {Array.from({ length: bars }, (_, index) => (
        <View
          key={`wave-${index}`}
          style={[
            styles.waveformBar,
            {
              height: 8 + ((index * 7) % 24),
              opacity: active ? 1 - index / (bars * 1.5) : 0.35
            }
          ]}
        />
      ))}
    </View>
  );
}

type IncomingTransmissionProps = {
  title: string;
  message: string;
  action?: ReactNode;
};

export function IncomingTransmission({ action, message, title }: IncomingTransmissionProps) {
  return (
    <Card title="INCOMING TRANSMISSION" style={styles.transmission}>
      <Text variant="title">{title}</Text>
      <Text>{message}</Text>
      <WaveformBar />
      {action}
    </Card>
  );
}

type BracketPosition = "topLeft" | "topRight" | "bottomLeft" | "bottomRight";

export function HUDBracket({ position }: { position: BracketPosition }) {
  return <View pointerEvents="none" style={[styles.bracket, bracketPositions[position]]} />;
}

export function GlitchTransition({ children }: PropsWithChildren) {
  return <View style={styles.glitch}>{children}</View>;
}

export function ERRBot({ message = "Signal fractured. Trying again." }: { message?: string }) {
  return (
    <View style={styles.errBot}>
      <Avatar character="err" label="ERR guide" />
      <View style={styles.errCopy}>
        <Text variant="caption">ERR GUIDE</Text>
        <Text>{message}</Text>
      </View>
    </View>
  );
}

const textVariants = StyleSheet.create<Record<TextVariant, TextStyle>>({
  eyebrow: {
    fontSize: rewiredTypography.sizes.xs,
    fontWeight: rewiredTypography.weights.bold,
    textTransform: "uppercase"
  },
  title: {
    color: rewiredColors.primary,
    fontSize: rewiredTypography.sizes.lg,
    fontWeight: rewiredTypography.weights.bold
  },
  body: {
    color: rewiredColors.text,
    fontSize: rewiredTypography.sizes.md,
    fontWeight: rewiredTypography.weights.regular
  },
  caption: {
    color: rewiredColors.muted,
    fontSize: rewiredTypography.sizes.sm,
    fontWeight: rewiredTypography.weights.regular,
    textTransform: "uppercase"
  }
});

const buttonVariants = StyleSheet.create<Record<ComponentVariant, ViewStyle>>({
  primary: {
    backgroundColor: rewiredColors.primary,
    borderColor: rewiredColors.primary
  },
  secondary: {
    backgroundColor: rewiredColors.surface,
    borderColor: rewiredColors.accent
  },
  ghost: {
    backgroundColor: "transparent",
    borderColor: rewiredColors.muted
  }
});

const bracketPositions = StyleSheet.create<Record<BracketPosition, ViewStyle>>({
  topLeft: {
    left: 0,
    top: 0
  },
  topRight: {
    right: 0,
    top: 0,
    transform: [{ rotate: "90deg" }]
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    transform: [{ rotate: "-90deg" }]
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    transform: [{ rotate: "180deg" }]
  }
});

const styles = StyleSheet.create({
  avatar: {
    alignItems: "center",
    borderColor: rewiredColors.primary,
    borderRadius: 6,
    borderWidth: 1,
    gap: rewiredSpacing.xs,
    height: 64,
    justifyContent: "center",
    width: 64
  },
  avatarEye: {
    borderRadius: 2,
    height: 6,
    width: 28
  },
  bracket: {
    borderColor: rewiredColors.primary,
    borderLeftWidth: 2,
    borderTopWidth: 2,
    height: 14,
    position: "absolute",
    width: 14
  },
  button: {
    alignItems: "center",
    borderRadius: 6,
    borderWidth: 1,
    justifyContent: "center",
    maxWidth: "100%",
    minHeight: 44,
    paddingHorizontal: rewiredSpacing.lg,
    paddingVertical: rewiredSpacing.sm
  },
  buttonPressed: {
    opacity: 0.72
  },
  card: {
    backgroundColor: rewiredColors.surface,
    borderColor: rewiredColors.muted,
    borderRadius: 8,
    borderWidth: 1,
    gap: rewiredSpacing.sm,
    maxWidth: "100%",
    overflow: "hidden",
    padding: rewiredSpacing.md,
    position: "relative"
  },
  errBot: {
    alignItems: "center",
    flexDirection: "row",
    gap: rewiredSpacing.md
  },
  errCopy: {
    flex: 1,
    gap: rewiredSpacing.xs
  },
  glitch: {
    transitionDuration: `${rewiredMotion.glitchTransitionMs}ms`
  } as ViewStyle,
  screen: {
    backgroundColor: rewiredColors.background,
    flex: 1,
    padding: rewiredSpacing.lg
  },
  screenContent: {
    flex: 1,
    gap: rewiredSpacing.md
  },
  textBase: {
    color: rewiredColors.text,
    flexShrink: 1,
    fontFamily: "monospace",
    letterSpacing: 0
  },
  transmission: {
    borderColor: rewiredColors.accent
  },
  waveform: {
    alignItems: "center",
    flexDirection: "row",
    gap: rewiredSpacing.xs,
    minHeight: 36
  },
  waveformBar: {
    backgroundColor: rewiredColors.primary,
    borderRadius: 2,
    width: 4
  }
});
