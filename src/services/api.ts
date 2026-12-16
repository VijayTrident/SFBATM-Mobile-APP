import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

import type { RootState } from "@/store";
import { clearSession, setSession } from "@/store/auth-slice";
import type { Session } from "@/types/auth";
import {
  clearStoredSession,
  updateStoredSession,
} from "@/utils/session-storage";

export const API_URL = `${process.env.EXPO_PUBLIC_API_URL ?? ""}/api`;

/** A file the API serves from its root (e.g. a photo's "/uploads/…" path) as a full URL. */
export const fileUrl = (path: string) =>
  /^https?:\/\//.test(path)
    ? path
    : `${process.env.EXPO_PUBLIC_API_URL ?? ""}${path}`;
console.log("API_URL", API_URL);
const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken;
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return headers;
  },
});

let refreshing: Promise<Session | null> | null = null;

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, apiContext, extraOptions) => {
  let result = await rawBaseQuery(args, apiContext, extraOptions);

  const url = typeof args === "string" ? args : args.url;
  const hadToken = (apiContext.getState() as RootState).auth.accessToken;
  // A 401 from login itself means wrong credentials, not an expired session.
  if (result.error?.status !== 401 || !hadToken || url.startsWith("/auth/")) {
    return result;
  }

  refreshing ??= (async () => {
    const refreshResult = await rawBaseQuery(
      { url: "/auth/refresh", method: "POST" },
      apiContext,
      extraOptions,
    );
    return (refreshResult.data as Session | undefined) ?? null;
  })().finally(() => {
    refreshing = null;
  });

  const session = await refreshing;
  if (session) {
    apiContext.dispatch(setSession(session));
    await updateStoredSession(session);
    result = await rawBaseQuery(args, apiContext, extraOptions);
  } else {
    apiContext.dispatch(clearSession());
    await clearStoredSession();
  }
  return result;
};

export const api = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Me"],
  endpoints: () => ({}),
});
