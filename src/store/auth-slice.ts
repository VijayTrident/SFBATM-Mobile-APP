import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { Session, User } from "@/types/auth";

type AuthState = {
  user: User | null;
  accessToken: string | null;
};

const initialState: AuthState = { user: null, accessToken: null };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSession(state, action: PayloadAction<Session>) {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
    },
    clearSession() {
      return initialState;
    },
  },
  selectors: {
    selectCurrentUser: (state) => state.user,
    selectAccessToken: (state) => state.accessToken,
    selectIsAuthenticated: (state) => state.accessToken !== null,
    selectRole: (state) => state.user?.role ?? null,
  },
});

export const { setSession, clearSession } = authSlice.actions;
export const {
  selectCurrentUser,
  selectAccessToken,
  selectIsAuthenticated,
  selectRole,
} = authSlice.selectors;
export default authSlice.reducer;
