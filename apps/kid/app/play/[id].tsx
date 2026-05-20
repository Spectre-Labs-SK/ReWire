import { useLocalSearchParams } from "expo-router";

import { KidPlaceholder } from "../placeholder";

export default function PlayScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return <KidPlaceholder title="Play level" subtitle={`Blockly play surface placeholder: ${id ?? "pending"}`} />;
}
