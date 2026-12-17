import { NativeTabs } from "expo-router/native-tabs";
import { StatusBar } from "expo-status-bar";

import { colors } from "@/constants/theme";

/** Tabs for SUPER_ADMIN only; the root layout's guard keeps members out. */
export default function AdminTabLayout() {
  const isAnnouncementTabVisible =
    process.env.EXPO_PUBLIC_IS_ANNOUNCEMENT_TAB_VISIBLE === "true";

  return (
    <>
      {/* Auth screens use light icons on the maroon header; signed-in screens are light, so use dark icons. */}
      <StatusBar style="dark" />
      <NativeTabs
        tintColor={colors.primary.DEFAULT}
        backgroundColor={colors.surface}
        iconColor={{
          default: colors.ink.muted,
          selected: colors.primary.DEFAULT,
        }}
        labelStyle={{
          default: { color: colors.ink.muted },
          selected: { color: colors.primary.DEFAULT },
        }}
        indicatorColor={colors.primary.tint}
        badgeBackgroundColor={colors.primary.DEFAULT}
      >
        <NativeTabs.Trigger name="users">
          <NativeTabs.Trigger.Label>Users</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf={{ default: "person.3", selected: "person.3.fill" }}
            md="manage_accounts"
          />
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="sponsors">
          <NativeTabs.Trigger.Label>Sponsors</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf={{ default: "star", selected: "star.fill" }}
            md="star"
          />
        </NativeTabs.Trigger>

        {/* Hidden tabs can't be navigated to at all, as on the web. */}
        <NativeTabs.Trigger
          name="announcements"
          hidden={!isAnnouncementTabVisible}
        >
          <NativeTabs.Trigger.Label>Announcements</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf={{ default: "megaphone", selected: "megaphone.fill" }}
            md="campaign"
          />
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="account">
          <NativeTabs.Trigger.Label>Account</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf={{
              default: "person.crop.circle",
              selected: "person.crop.circle.fill",
            }}
            md="account_circle"
          />
        </NativeTabs.Trigger>
      </NativeTabs>
    </>
  );
}
