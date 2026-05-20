import { useLocalSearchParams } from "expo-router";

import { KidPlaceholder } from "../placeholder";

export default function WorldDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return <KidPlaceholder title="World detail" subtitle={`World placeholder: ${id ?? "pending"}`} />;
}
