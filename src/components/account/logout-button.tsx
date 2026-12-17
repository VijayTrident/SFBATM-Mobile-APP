import LogOut from "lucide-react-native/icons/log-out";
import { useState } from "react";
import { ActivityIndicator, Pressable, Text } from "react-native";

import ConfirmationModal from "@/components/ui/ConfirmationModal";
import { colors } from "@/constants/theme";
import { useLogout } from "@/hooks/use-logout";

export function LogoutButton() {
  const { logout, isLoggingOut } = useLogout();
  const [confirmVisible, setConfirmVisible] = useState(false);

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: isLoggingOut, busy: isLoggingOut }}
        onPress={() => setConfirmVisible(true)}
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

      <ConfirmationModal
        visible={confirmVisible}
        title="Log out?"
        message="Are you sure you want to log out? You'll need to sign in again to access your account."
        confirmText="Log out"
        cancelText="Cancel"
        variant="danger"
        loading={isLoggingOut}
        onCancel={() => setConfirmVisible(false)}
        onConfirm={() => void logout()}
      />
    </>
  );
}
