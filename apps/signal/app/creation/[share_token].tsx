import { useLocalSearchParams } from "expo-router";

import { SignalPlaceholder } from "../placeholder";

export default function CreationScreen() {
  const { share_token: shareToken } = useLocalSearchParams<{ share_token: string }>();

  return <SignalPlaceholder title="Creation received" subtitle={`Share token placeholder: ${shareToken ?? "pending"}`} />;
}
