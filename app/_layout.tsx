import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "피드" }} />
      <Stack.Screen name="write" options={{ title: "기록" }} />
      <Stack.Screen name="post/[id]" options={{ title: "글" }} />
    </Stack>
  );
}
