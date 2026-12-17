import { Bell } from "lucide-react-native";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import LinearGradient from "react-native-linear-gradient";

import { NotificationsList } from "@/components/notifications/notifications-list";
import { colors, tintGradient } from "@/constants/theme";
import { useGetUnreadNotificationCountQuery } from "@/services/notifications-api";
import { useAppSelector } from "@/store/hooks";

import FormBottomSheet from "./FormBottomSheet";

/** How often the bell's unread count is refreshed while a screen is open. */
const UNREAD_POLL_MS = 60_000;

const PageTitle = ({
  title,
  className,
}: {
  title: string;
  className?: string;
}) => {
  const [visible, setVisible] = useState(false);
  const isSignedIn = useAppSelector((state) => Boolean(state.auth.accessToken));

  const { data: unread = 0 } = useGetUnreadNotificationCountQuery(undefined, {
    skip: !isSignedIn,
    pollingInterval: UNREAD_POLL_MS,
    skipPollingIfUnfocused: true,
    refetchOnMountOrArgChange: true,
  });
  const badge = unread > 99 ? "99+" : String(unread);

  return (
    <View className="mb-2 w-full flex-row items-center justify-between gap-2">
      <Text
        accessibilityRole="header"
        className={`font-poppins-bold text-2xl text-ink ${className || ""}`}
      >
        {title}
      </Text>

      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel={
          unread ? `Notifications, ${unread} unread` : "Notifications"
        }
        activeOpacity={0.85}
        onPress={() => setVisible(true)}
      >
        <LinearGradient
          colors={tintGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.bell}
        >
          <Bell size={24} color={colors.primary.dark} />
        </LinearGradient>
        {unread ? (
          <View
            className="absolute -right-1.5 -top-1.5 h-6 min-w-6 items-center justify-center rounded-full border-2 border-surface bg-primary px-1"
            pointerEvents="none"
          >
            <Text className="font-poppins-bold text-[11px] text-white">
              {badge}
            </Text>
          </View>
        ) : null}
      </TouchableOpacity>

      <FormBottomSheet
        visible={visible}
        title="Notifications"
        description="Activity on your profile"
        isFooter={false}
        onClose={() => setVisible(false)}
      >
        {/* Mounted only while the sheet is open, so it loads fresh each time. */}
        <NotificationsList />
      </FormBottomSheet>
    </View>
  );
};

export default PageTitle;

const styles = StyleSheet.create({
  bell: {
    width: 45,
    height: 45,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(150, 150, 150, 0.35)",
    overflow: "hidden",
  },
});
