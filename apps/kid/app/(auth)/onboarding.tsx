import { Button, Card, Screen, Text } from "@rewired/ui";

export default function OnboardingScreen() {
  return (
    <Screen style={{ justifyContent: "center" }}>
      <Text variant="caption">BOOT SEQUENCE</Text>
      <Text variant="title">Name and avatar pending</Text>
      <Card>
        <Text>Anonymous auth, random name, avatar, and optional backup email will wire in after Supabase exists.</Text>
      </Card>
      <Button label="Reroll name" variant="ghost" disabled />
    </Screen>
  );
}
