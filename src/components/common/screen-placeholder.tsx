import { Text, View } from "react-native";

/** Stand-in for a tab whose screen hasn't been built yet. */
export function ScreenPlaceholder({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <View className="flex-1 items-center justify-center gap-2 bg-background px-6">
      <Text className="font-poppins-bold text-2xl text-ink">{title}</Text>
      {description ? (
        <Text className="text-center font-poppins text-sm text-ink-muted">
          {description}
        </Text>
      ) : null}
    </View>
  );
}
