import type { BottomTabNavigationOptions } from "@react-navigation/bottom-tabs";

import { colors } from "@/constants/theme";

export const tabScreenOptions: BottomTabNavigationOptions = {
  headerShown: false,
  tabBarActiveTintColor: colors.primary.DEFAULT,
  tabBarInactiveTintColor: colors.ink.muted,
  tabBarStyle: {
    backgroundColor: colors.surface,
    borderTopColor: colors.line.DEFAULT,
  },
  tabBarLabelStyle: { fontFamily: "Poppins-Medium", fontSize: 11 },
  tabBarItemStyle: { paddingTop: 4 },
  sceneStyle: { backgroundColor: colors.background },
  // Screens slide slightly toward the tab you picked, with a cross-fade.
  animation: "shift",
  transitionSpec: { animation: "timing", config: { duration: 220 } },
};
