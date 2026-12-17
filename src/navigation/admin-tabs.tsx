import { IS_ANNOUNCEMENT_TAB_VISIBLE } from "@env";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import CircleUser from "lucide-react-native/icons/circle-user";
import Megaphone from "lucide-react-native/icons/megaphone";
import Star from "lucide-react-native/icons/star";
import Users from "lucide-react-native/icons/users";
import { StatusBar } from "react-native";

import AdminAccountScreen from "@/screens/admin/account";
import AnnouncementsScreen from "@/screens/admin/announcements";
import SponsorsScreen from "@/screens/admin/sponsors";
import UsersScreen from "@/screens/admin/users";

import { AnimatedTabIcon } from "./animated-tab-icon";
import { tabScreenOptions } from "./tab-options";
import type { AdminTabParamList } from "./types";

const Tab = createBottomTabNavigator<AdminTabParamList>();

const isAnnouncementTabVisible = IS_ANNOUNCEMENT_TAB_VISIBLE === "true";

export function AdminTabs() {
  return (
    <>
      {/* Signed-in screens are light, so use dark status bar icons. */}
      <StatusBar barStyle="dark-content" />
      <Tab.Navigator screenOptions={tabScreenOptions}>
        <Tab.Screen
          name="Users"
          component={UsersScreen}
          options={{
            tabBarIcon: ({ color, focused }) => (
              <AnimatedTabIcon Icon={Users} color={color} focused={focused} />
            ),
          }}
        />
        <Tab.Screen
          name="Sponsors"
          component={SponsorsScreen}
          options={{
            tabBarIcon: ({ color, focused }) => (
              <AnimatedTabIcon Icon={Star} color={color} focused={focused} />
            ),
          }}
        />
        {/* Left out entirely when hidden, so it can't be navigated to. */}
        {isAnnouncementTabVisible ? (
          <Tab.Screen
            name="Announcements"
            component={AnnouncementsScreen}
            options={{
              tabBarIcon: ({ color, focused }) => (
                <AnimatedTabIcon
                  Icon={Megaphone}
                  color={color}
                  focused={focused}
                />
              ),
            }}
          />
        ) : null}
        <Tab.Screen
          name="Account"
          component={AdminAccountScreen}
          options={{
            tabBarIcon: ({ color, focused }) => (
              <AnimatedTabIcon
                Icon={CircleUser}
                color={color}
                focused={focused}
              />
            ),
          }}
        />
      </Tab.Navigator>
    </>
  );
}
