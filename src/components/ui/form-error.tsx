import CircleAlert from "lucide-react-native/icons/circle-alert";
import { Text, View } from "react-native";

import { colors } from "@/constants/theme";

/** A form-level error, such as a failed API call. Renders nothing without a message. */
export function FormError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <View
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      className="flex-row items-center gap-2 rounded-xl px-4 py-3"
      style={{ borderWidth: 1, borderColor: colors.danger }}
    >
      <CircleAlert size={18} color={colors.danger} />
      <Text className="flex-1 font-poppins text-sm text-danger">{message}</Text>
    </View>
  );
}
