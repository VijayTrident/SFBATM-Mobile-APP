import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { colors } from "@/constants/theme";
import { selectRole } from "@/store/auth-slice";
import { useAppSelector } from "@/store/hooks";

import { AdminTabs } from "./admin-tabs";
import { AuthStack } from "./auth-stack";
import { MemberTabs } from "./member-tabs";
import type { RootStackParamList } from "./types";

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Shows only the screens the current role may use. Signing in or out changes
 * the role, and React Navigation switches to the matching navigator on its own.
 */
export function RootNavigator() {
  const role = useAppSelector(selectRole);

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      {role === "USER" ? (
        <Stack.Screen name="Member" component={MemberTabs} />
      ) : role === "SUPER_ADMIN" ? (
        <Stack.Screen name="Admin" component={AdminTabs} />
      ) : (
        <Stack.Screen name="Auth" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
}
