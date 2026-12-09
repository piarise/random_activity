import { Stack } from "expo-router";

export default function ActivityLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Activity" }} />
      <Stack.Screen name="celsius-fahrenheit" options={{ title: "C ↔ F" }} />
      <Stack.Screen name="kb-gb" options={{ title: "KB ↔ GB" }} />
      <Stack.Screen name="php-usd" options={{ title: "₱ ↔ $" }} />
    </Stack>
  );
}
