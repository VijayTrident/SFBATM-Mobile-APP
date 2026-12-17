import "../global.css";

import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import { useEffect, useState } from "react";
import BootSplash from "react-native-bootsplash";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";

import { colors } from "@/constants/theme";
import { linking } from "@/navigation/linking";
import { RootNavigator } from "@/navigation/root-navigator";
import { store } from "@/store";
import { setSession } from "@/store/auth-slice";
import { loadSession } from "@/utils/session-storage";

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary.DEFAULT,
    background: colors.background,
    card: colors.surface,
    text: colors.ink.DEFAULT,
    border: colors.line.DEFAULT,
  },
};

export default function App() {
  // Fonts ship inside the app, so only the saved session needs loading.
  // The native splash screen stays up until navigation is ready.
  const [sessionLoaded, setSessionLoaded] = useState(false);

  useEffect(() => {
    loadSession()
      .then((session) => {
        if (session) store.dispatch(setSession(session));
      })
      .finally(() => setSessionLoaded(true));
  }, []);

  if (!sessionLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <Provider store={store}>
          <NavigationContainer
            theme={navigationTheme}
            linking={linking}
            onReady={() => void BootSplash.hide({ fade: true })}
          >
            <BottomSheetModalProvider>
              <RootNavigator />
            </BottomSheetModalProvider>
          </NavigationContainer>
        </Provider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
