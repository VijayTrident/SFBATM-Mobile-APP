import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

import type { Session } from "@/types/auth";

// Only kept when the user ticks "Remember me". SecureStore is native-only, so on web
// the session lasts for the page's lifetime.
const SESSION_KEY = "sfbatm.session";
const supported = Platform.OS !== "web";

export async function saveSession(session: Session): Promise<void> {
  if (!supported) return;
  await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
}

export async function loadSession(): Promise<Session | null> {
  if (!supported) return null;
  try {
    const raw = await SecureStore.getItemAsync(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

/** Overwrites the stored session only if one was remembered. */
export async function updateStoredSession(session: Session): Promise<void> {
  if (!supported) return;
  if (await SecureStore.getItemAsync(SESSION_KEY)) await saveSession(session);
}

export async function clearStoredSession(): Promise<void> {
  if (!supported) return;
  await SecureStore.deleteItemAsync(SESSION_KEY);
}
