import Circle from "lucide-react-native/icons/circle";
import CircleCheck from "lucide-react-native/icons/circle-check";
import { Pressable, Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { colors } from "@/constants/theme";
import type { ProfileTip } from "@/types/dashboard";

type ProfileTipsProps = {
  tips: ProfileTip[];
  /** Opens the part of the profile a tip refers to. */
  onTipPress: (tip: ProfileTip) => void;
  onContinue: () => void;
};

export function ProfileTips({
  tips,
  onTipPress,
  onContinue,
}: ProfileTipsProps) {
  if (!tips.length) return null;

  return (
    <View
      className="w-full gap-3 rounded-2xl border border-line bg-surface p-5"
      style={{ boxShadow: "0 8px 24px rgba(17, 24, 39, 0.08)" }}
    >
      <Text
        accessibilityRole="header"
        className="font-poppins-bold text-base text-ink"
      >
        Profile Tips
      </Text>

      <View className="gap-2">
        {tips.map((tip) => (
          <Pressable
            key={tip.key}
            accessibilityRole="button"
            accessibilityState={{ checked: tip.done }}
            accessibilityLabel={`${tip.label}${tip.detail ? `, ${tip.detail}` : ""}${tip.done ? ", done" : ""}`}
            onPress={() => onTipPress(tip)}
            className={`min-h-12 flex-row items-center gap-3 rounded-2xl px-3 active:opacity-70 ${
              tip.done ? "bg-background" : ""
            }`}
          >
            {tip.done ? (
              <CircleCheck size={20} color={colors.success.icon} />
            ) : (
              <Circle size={20} color={colors.line.strong} />
            )}
            <Text
              className={`flex-1 text-sm ${
                tip.done
                  ? "font-poppins text-ink-placeholder line-through"
                  : "font-poppins-medium text-ink"
              }`}
            >
              {tip.label}
            </Text>
            {tip.detail ? (
              <Text className="font-poppins text-xs text-ink-muted">
                {tip.detail}
              </Text>
            ) : null}
          </Pressable>
        ))}
      </View>

      <View className="mt-2 gap-4 rounded-2xl border border-primary/20 bg-primary-tint p-5">
        <Text className="font-poppins-medium text-sm text-primary-dark">
          Complete your profile to get better matches.
        </Text>
        <Button label="Continue" onPress={onContinue} />
      </View>
    </View>
  );
}
