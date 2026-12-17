import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StatusBar } from "react-native";
import CircleUser from "lucide-react-native/icons/circle-user";
import Heart from "lucide-react-native/icons/heart";
import House from "lucide-react-native/icons/house";
import Search from "lucide-react-native/icons/search";

import HomeScreen from "@/screens/member/home";
import InterestsScreen from "@/screens/member/interests";
import ProfileScreen from "@/screens/member/profile";
import SearchProfilesScreen from "@/screens/member/search-profiles";

import { tabScreenOptions } from "./tab-options";
import type { MemberTabParamList } from "./types";

const Tab = createBottomTabNavigator<MemberTabParamList>();

export function MemberTabs() {
  return (
    <>
      {/* Signed-in screens are light, so use dark status bar icons. */}
      <StatusBar barStyle="dark-content" />
      <Tab.Navigator screenOptions={tabScreenOptions}>
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <House color={color} size={size} />
            ),
          }}
        />
        <Tab.Screen
          name="SearchProfiles"
          component={SearchProfilesScreen}
          options={{
            title: "Search Profiles",
            tabBarIcon: ({ color, size }) => (
              <Search color={color} size={size} />
            ),
          }}
        />
        <Tab.Screen
          name="Interests"
          component={InterestsScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Heart color={color} size={size} />
            ),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <CircleUser color={color} size={size} />
            ),
          }}
        />
      </Tab.Navigator>
    </>
  );
}
