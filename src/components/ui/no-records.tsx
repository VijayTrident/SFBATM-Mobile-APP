import type { LucideIcon } from "lucide-react-native";
import Inbox from "lucide-react-native/icons/inbox";
import { Pressable, Text, View } from "react-native";

import { colors } from "@/constants/theme";

type NoRecordsProps = {
  /** Main line, e.g. "No interests yet". */
  title?: string;
  /** Optional second line saying what to do next. */
  description?: string;
  /** Any Lucide icon; defaults to an empty inbox. */
  icon?: LucideIcon;
  /** Shows a text button, e.g. "Browse profiles". */
  actionLabel?: string;
  onAction?: () => void;
  /** `card` draws its own bordered box; `plain` sits inside an existing card. */
  variant?: "card" | "plain";
};

/** Empty state for lists and sections with nothing to show. */
export function NoRecords({
  title = "No records found",
  description,
  icon: Icon = Inbox,
  actionLabel,
  onAction,
  variant = "plain",
}: NoRecordsProps) {
  return (
    <View
      accessibilityRole="summary"
      className={
        variant === "card"
          ? "w-full items-center gap-2 rounded-2xl border border-line bg-surface px-6 py-8"
          : "w-full items-center gap-2 px-6 py-8"
      }
    >
      <View className="mb-1 h-14 w-14 items-center justify-center rounded-full bg-primary-tint">
        <Icon size={26} color={colors.primary.DEFAULT} strokeWidth={1.75} />
      </View>

      <Text className="text-center font-poppins-semibold text-base text-ink">
        {title}
      </Text>

      {description ? (
        <Text className="text-center font-poppins text-sm text-ink-muted">
          {description}
        </Text>
      ) : null}

      {actionLabel && onAction ? (
        <Pressable
          accessibilityRole="button"
          onPress={onAction}
          hitSlop={8}
          className="mt-2 rounded-full border border-primary px-5 py-2 active:opacity-70"
        >
          <Text className="font-poppins-semibold text-sm text-primary">
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}
