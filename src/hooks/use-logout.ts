import { useCallback } from "react";

import { api } from "@/services/api";
import { useLogoutMutation } from "@/services/auth-api";
import { clearSession } from "@/store/auth-slice";
import { useAppDispatch } from "@/store/hooks";
import { clearStoredSession } from "@/utils/session-storage";

export function useLogout() {
  const dispatch = useAppDispatch();
  const [logoutRequest, { isLoading }] = useLogoutMutation();

  const logout = useCallback(async () => {
    try {
      await logoutRequest().unwrap();
    } catch {
      // Offline or server error: still sign out on this device.
    }
    await clearStoredSession();
    dispatch(clearSession());
    dispatch(api.util.resetApiState());
  }, [dispatch, logoutRequest]);

  return { logout, isLoggingOut: isLoading };
}
