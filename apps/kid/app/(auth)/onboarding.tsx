import { StyleSheet, Text, View } from "react-native";

import { colors } from "../../constants/colors";
import { fonts } from "../../constants/fonts";

export default function OnboardingScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.copy}>BOOT SEQUENCE PENDING</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    alignItems: "center",
    backgroundColor: colors.background,
    flex: 1,
    justifyContent: "center",
    padding: 24
  },
  copy: {
    color: colors.terminalGreen,
    fontFamily: fonts.monospace,
    fontSize: 18,
    letterSpacing: 0
  }
});
