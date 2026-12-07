import "../../global.css";

import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts,
} from "@expo-google-fonts/poppins";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { Provider } from "react-redux";

import { colors } from "@/constants/theme";
import { store } from "@/store";
import { setSession } from "@/store/auth-slice";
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
  // A font failure falls back to system fonts rather than blocking the app.
  const ready = (fontsLoaded || fontError !== null) && sessionLoaded;

  // Restore a "Remember me" session before the first screen decides where to go.
  useEffect(() => {
    loadSession()
      .then((session) => {
        if (session) store.dispatch(setSession(session));
      })
      .finally(() => setSessionLoaded(true));
  }, []);

  useEffect(() => {
    if (ready) SplashScreen.hide();
  }, [ready]);

  if (!ready) return null;

  return (
    <Provider store={store}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      />
    </Provider>
  );
}
