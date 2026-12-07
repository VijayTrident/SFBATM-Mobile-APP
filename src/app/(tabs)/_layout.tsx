import { NativeTabs } from "expo-router/native-tabs";

import { colors } from "@/constants/theme";

export default function TabLayout() {
  return (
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
      {/* `name` is the route file in this folder, not a URL path. */}
      <NativeTabs.Trigger name="home">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: "house", selected: "house.fill" }}
          md="home"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="matches">
        <NativeTabs.Trigger.Label>Matches</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: "person.2", selected: "person.2.fill" }}
          md="group"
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
  );
}
