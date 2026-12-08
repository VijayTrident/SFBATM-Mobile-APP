import LogOut from "lucide-react-native/icons/log-out";
import { ActivityIndicator, Pressable, Text } from "react-native";

import { colors } from "@/constants/theme";
import { useLogout } from "@/hooks/use-logout";

export function LogoutButton() {
  const { confirmLogout, isLoggingOut } = useLogout();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isLoggingOut, busy: isLoggingOut }}
      onPress={confirmLogout}
      disabled={isLoggingOut}
      className="min-h-[52px] flex-row items-center justify-center gap-2 rounded-full bg-surface active:opacity-70"
      style={{ borderWidth: 1.5, borderColor: colors.danger }}
    >
      {isLoggingOut ? (
        <ActivityIndicator color={colors.danger} />
      ) : (
        <>
          <LogOut size={18} color={colors.danger} />
          <Text className="font-poppins-semibold text-base text-danger">
            Log out
          </Text>
        </>
      )}
    </Pressable>
  );
}
