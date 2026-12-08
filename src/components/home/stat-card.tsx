import type { LucideIcon } from "lucide-react-native";
import ArrowRight from "lucide-react-native/icons/arrow-right";
import { Pressable, Text, View } from "react-native";

import { colors } from "@/constants/theme";

const TONES = {
  primary: { fg: colors.primary.DEFAULT, bg: colors.primary.tint },
  info: { fg: colors.info.DEFAULT, bg: colors.info.bg },
  warning: { fg: colors.warning.DEFAULT, bg: colors.warning.bg },
  success: { fg: colors.success.icon, bg: colors.success.bg },
} as const;

type StatCardProps = {
  label: string;
  value: string | number;
  icon: LucideIcon;
  tone?: keyof typeof TONES;
  hint?: string;
  progress?: number;
  onPress?: () => void;
};

export function StatCard({
  label,
  value,
  icon: Icon,
  tone = "primary",
  hint,
  progress,
  onPress,
}: StatCardProps) {
  const { fg, bg } = TONES[tone];

  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      accessibilityLabel={`${label}: ${value}${hint ? `, ${hint}` : ""}`}
      onPress={onPress}
      disabled={!onPress}
      className="grow basis-[40%] rounded-2xl border border-line bg-surface p-4 active:opacity-80"
      style={{ boxShadow: "0 8px 24px rgba(17, 24, 39, 0.08)" }}
    >
      <View className="mb-3 flex-row items-start justify-between gap-2">
        <View className="flex-1 gap-1">
          <Text
            className="font-poppins-medium text-xs text-ink-muted"
            numberOfLines={2}
          >
            {label}
          </Text>
          <Text className="font-poppins-bold text-2xl text-ink">{value}</Text>
        </View>
        <View
          className="h-10 w-10 items-center justify-center rounded-xl"
          style={{ backgroundColor: bg }}
        >
          <Icon size={18} color={fg} />
        </View>
      </View>

      {progress !== undefined ? (
        <View className="h-1.5 overflow-hidden rounded-full bg-line">
          <View
            className="h-full rounded-full"
            style={{
              width: `${Math.min(Math.max(progress, 0), 100)}%`,
              backgroundColor: fg,
            }}
          />
        </View>
      ) : null}

      {hint || onPress ? (
        <View className="mt-auto flex-row items-center justify-between pt-1">
          <Text className="font-poppins text-[11px] text-ink-muted">
            {hint}
          </Text>
          {onPress ? <ArrowRight size={14} color={colors.ink.muted} /> : null}
        </View>
      ) : null}
    </Pressable>
  );
}
