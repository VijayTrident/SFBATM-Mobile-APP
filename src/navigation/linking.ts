import type { LinkingOptions } from "@react-navigation/native";

import type { RootStackParamList } from "./types";

/** Keeps the URLs the app had under Expo Router (deep links and web). */
export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ["sfbatmmobile://"],
  config: {
    screens: {
      Auth: {
        screens: {
          Login: "login",
          Register: "register",
          ForgotPassword: "forgot-password",
        },
      },
      Member: {
        screens: {
          Home: "home",
          SearchProfiles: "search-profiles",
          Interests: "interests",
          Profile: "profile",
        },
      },
      Admin: {
        screens: {
          Users: "users",
          Sponsors: "sponsors",
          Announcements: "announcements",
          Account: "account",
        },
      },
    },
  },
};
