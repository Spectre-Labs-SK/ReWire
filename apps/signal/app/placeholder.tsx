import { ERRBot, Screen, Text } from "@rewired/ui";

type PlaceholderProps = {
  title: string;
  subtitle: string;
};

export function SignalPlaceholder({ subtitle, title }: PlaceholderProps) {
  return (
    <Screen style={{ justifyContent: "center" }}>
      <Text variant="caption">REWIRED SIGNAL</Text>
      <Text variant="title">{title}</Text>
      <Text>{subtitle}</Text>
      <ERRBot />
    </Screen>
  );
}
