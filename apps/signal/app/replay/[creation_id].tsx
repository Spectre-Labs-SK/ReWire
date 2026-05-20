import { useLocalSearchParams } from "expo-router";

import { SignalPlaceholder } from "../placeholder";

export default function ReplayScreen() {
  const { creation_id: creationId } = useLocalSearchParams<{ creation_id: string }>();

  return <SignalPlaceholder title="Replay buffer" subtitle={`Creation replay placeholder: ${creationId ?? "pending"}`} />;
}
