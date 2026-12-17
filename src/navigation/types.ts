import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import type { NavigatorScreenParams } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type MemberTabParamList = {
  Home: undefined;
  SearchProfiles: undefined;
  Interests: undefined;
  Profile: undefined;
};

export type AdminTabParamList = {
  Users: undefined;
  Sponsors: undefined;
  Announcements: undefined;
  Account: undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Member: NavigatorScreenParams<MemberTabParamList>;
  Admin: NavigatorScreenParams<AdminTabParamList>;
};

export type AuthNavigation = NativeStackNavigationProp<AuthStackParamList>;
export type MemberNavigation = BottomTabNavigationProp<MemberTabParamList>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
