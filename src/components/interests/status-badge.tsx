import { Text, View } from "react-native";

import type { InterestStatus } from "@/types/dashboard";

export const STATUS_BADGE: Record<
  InterestStatus,
  { label: string; container: string; text: string }
> = {
  PENDING: {
    label: "Pending",
    container: "bg-warning-bg",
    text: "text-warning",
  },
  ACCEPTED: {
    label: "Accepted",
    container: "bg-success-bg",
    text: "text-success-text",
  },
  DECLINED: { label: "Declined", container: "bg-line", text: "text-ink-muted" },
};

export function StatusBadge({ status }: { status: InterestStatus }) {
  const badge = STATUS_BADGE[status];
  return (
    <View className={`rounded-full px-2.5 py-1 ${badge.container}`}>
      <Text className={`font-poppins-medium text-xs ${badge.text}`}>
        {badge.label}
      </Text>
    </View>
  );
}
