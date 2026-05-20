import { Avatar, Button, Card, Screen, Text, WaveformBar } from "@rewired/ui";

export default function HomeScreen() {
  return (
    <Screen style={{ justifyContent: "center" }}>
      <Avatar label="Main bot" />
      <Text variant="caption">kid uplink online</Text>
      <Text variant="title">REWIRED</Text>
      <Card title="WORLD SIGNAL">
        <Text>{"Persistent world placeholder.\nCoding loop comes after Phase 0."}</Text>
        <WaveformBar />
      </Card>
      <Button label="Start daily challenge" variant="secondary" disabled />
    </Screen>
  );
}
