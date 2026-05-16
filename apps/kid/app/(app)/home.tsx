import { StyleSheet, Text, View } from "react-native";

import { colors } from "../../constants/colors";
import { fonts } from "../../constants/fonts";

export default function HomeScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.signal}>REWIRED</Text>
      <Text style={styles.subsignal}>kid uplink online</Text>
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
  signal: {
    color: colors.terminalGreen,
    fontFamily: fonts.monospace,
    fontSize: 44,
    fontWeight: "700",
    letterSpacing: 0
  },
  subsignal: {
    color: colors.terminalDim,
    fontFamily: fonts.monospace,
    fontSize: 14,
    letterSpacing: 0,
    marginTop: 10,
    textTransform: "uppercase"
  }
});
