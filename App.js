import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

function getHermesVersion() {
  // @ts-expect-error
  const HERMES_RUNTIME = global.HermesInternal?.getRuntimeProperties?.() ?? {};
  const HERMES_VERSION = HERMES_RUNTIME["OSS Release Version"];
  const isStaticHermes = HERMES_RUNTIME["Static Hermes"];

  if (!HERMES_RUNTIME) {
    return null;
  }

  if (isStaticHermes) {
    return `${HERMES_VERSION} (shermes)`;
  }
  return HERMES_VERSION;
}

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <Text>Hermes: {getHermesVersion()}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
