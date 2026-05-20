import { IncomingTransmission, Screen, Text } from "@rewired/ui";

type KidPlaceholderProps = {
  title: string;
  subtitle: string;
};

export function KidPlaceholder({ subtitle, title }: KidPlaceholderProps) {
  return (
    <Screen style={{ justifyContent: "center" }}>
      <Text variant="caption">CHAPTER 1 UPLINK</Text>
      <Text variant="title">{title}</Text>
      <Text>{subtitle}</Text>
      <IncomingTransmission title="Main bot standing by" message="Phase 0 route stub. No live content generation yet." />
    </Screen>
  );
}
