import { NativeTabs } from "expo-router/native-tabs";
import { StatusBar } from "expo-status-bar";

import { colors } from "@/constants/theme";

export default function TabLayout() {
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
        <NativeTabs.Trigger name="home">
          <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf={{ default: "house", selected: "house.fill" }}
            md="home"
          />
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="search-profiles">
          <NativeTabs.Trigger.Label>Search Profiles</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf={{ default: "magnifyingglass", selected: "magnifyingglass" }}
            md="search"
          />
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="interests">
          <NativeTabs.Trigger.Label>Interests</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf={{ default: "heart", selected: "heart.fill" }}
            md="favorite"
          />
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="profile">
          <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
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
