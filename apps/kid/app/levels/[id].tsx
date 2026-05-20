import { useLocalSearchParams } from "expo-router";

import { KidPlaceholder } from "../placeholder";

export default function LevelScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return <KidPlaceholder title="Level briefing" subtitle={`Generated level placeholder: ${id ?? "pending"}`} />;
}
