import { StyleSheet, Text, View } from "react-native";

import { Stack, useLocalSearchParams } from "expo-router";
import { Card } from "@/components/Card";
import { EmptyState } from "@/components/EmptyState";
import { MOCK_POSTS } from "@/data/mock-posts";

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const entry = MOCK_POSTS.find((p) => p.id === Number(id));

  if (!entry) {
    return <EmptyState message="글을 찾을 수 없어요" />;
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: entry.title }} />
      <Card style={styles.card}>
        <Text style={styles.title}>{entry.title}</Text>
        <Text>{entry.body}</Text>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { gap: 8 },
  title: { fontSize: 20, fontWeight: "600" },
});
