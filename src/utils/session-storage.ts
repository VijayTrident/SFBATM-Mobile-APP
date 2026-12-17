import * as Keychain from "react-native-keychain";

import type { Session } from "@/types/auth";

// Only kept when the user ticks "Remember me". Stored in the iOS Keychain or
// the Android Keystore.
const SERVICE = "sfbatm.session";
const ACCOUNT = "session";

export async function saveSession(session: Session): Promise<void> {
  await Keychain.setGenericPassword(ACCOUNT, JSON.stringify(session), {
    service: SERVICE,
  });
}

export async function loadSession(): Promise<Session | null> {
  try {
    const stored = await Keychain.getGenericPassword({ service: SERVICE });
    return stored ? (JSON.parse(stored.password) as Session) : null;
  } catch {
    return null;
  }
}

/** Overwrites the stored session only if one was remembered. */
export async function updateStoredSession(session: Session): Promise<void> {
  if (await Keychain.hasGenericPassword({ service: SERVICE })) {
    await saveSession(session);
  }
}

export async function clearStoredSession(): Promise<void> {
  await Keychain.resetGenericPassword({ service: SERVICE });
}
