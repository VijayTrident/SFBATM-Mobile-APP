import "../../global.css";

import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts,
} from "@expo-google-fonts/poppins";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Provider } from "react-redux";

import { colors } from "@/constants/theme";
import { store } from "@/store";
import { selectRole, setSession } from "@/store/auth-slice";
import { useAppSelector } from "@/store/hooks";
import { loadSession } from "@/utils/session-storage";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });
  const [sessionLoaded, setSessionLoaded] = useState(false);
  const ready = (fontsLoaded || fontError !== null) && sessionLoaded;

  useEffect(() => {
    loadSession()
      .then((session) => {
        if (session) store.dispatch(setSession(session));
      })
      .finally(() => setSessionLoaded(true));
  }, []);

  useEffect(() => {
    SplashScreen.setOptions({
      duration: 1000,
      fade: true,
    });
    if (ready) SplashScreen.hide();
  }, [ready]);

  if (!ready) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <BottomSheetModalProvider>
          <RootNavigator />
        </BottomSheetModalProvider>
      </Provider>
    </GestureHandlerRootView>
  );
}

function RootNavigator() {
  const role = useAppSelector(selectRole);
  console.log("role", role);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="index" />

      <Stack.Protected guard={role === null}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>

      <Stack.Protected guard={role === "USER"}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>

      <Stack.Protected guard={role === "SUPER_ADMIN"}>
        <Stack.Screen name="(admin)" />
      </Stack.Protected>
    </Stack>
  );
}
