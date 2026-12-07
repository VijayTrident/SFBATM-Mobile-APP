import type { SerializedError } from "@reduxjs/toolkit";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";

import type { ApiErrorBody } from "@/types/auth";

type MutationError = FetchBaseQueryError | SerializedError | undefined;

/** The backend's JSON error body, when the error came from the server. */
export function getApiErrorBody(error: MutationError): ApiErrorBody | undefined {
  if (error && "status" in error && typeof error.data === "object") {
    return (error.data ?? undefined) as ApiErrorBody | undefined;
  }
}

/** One readable message for any RTK Query error, like the web app's apiErrorMessage. */
export function getApiErrorMessage(error: MutationError): string {
  const fallback = "Something went wrong. Please try again.";
  if (!error) return fallback;

  if ("status" in error) {
    if (error.status === "FETCH_ERROR") {
      return "Can't reach the server. Check your connection and try again.";
    }
    // Validation failures carry a generic message plus per-field details.
    const body = getApiErrorBody(error);
    if (body?.details?.length) return body.details.map((d) => d.message).join(" ");
    return body?.message ?? fallback;
  }
  return error.message ?? fallback;
}
