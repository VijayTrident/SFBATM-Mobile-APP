import LinearGradient from "react-native-linear-gradient";
import { ActivityIndicator, Pressable, Text } from "react-native";

import { primaryGradient } from "@/constants/theme";

type ButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  /** Shows a spinner in place of the label and blocks presses. */
  loading?: boolean;
};

export function Button({
  label,
  onPress,
  disabled = false,
  loading = false,
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      onPress={onPress}
      className="overflow-hidden rounded-full active:opacity-80"
      disabled={disabled || loading}
      style={{ boxShadow: "0 4px 14px rgba(133, 0, 31, 0.3)" }}
    >
      <LinearGradient
        colors={disabled ? ["#A9A9A9", "#808080"] : primaryGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{
          minHeight: 52,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text className="font-poppins-semibold text-base text-white">
            {label}
          </Text>
        )}
      </LinearGradient>
    </Pressable>
  );
}
