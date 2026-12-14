import countries from "./countries.json";

import type { Option } from "@/constants/profile-options";

/** Resident countries and their states. Same dataset as the web app's constants/countries.json. */
export const COUNTRIES: { name: string; iso: string; states: string[] }[] =
  countries;

export const DEFAULT_RESIDENT_COUNTRY = "United States";

/** Names as options, with `saved` added first when the list doesn't have it (as on the web). */
export const withSaved = (names: string[], saved?: string | null): Option[] =>
  (saved && !names.includes(saved) ? [saved, ...names] : names).map(
    (name) => ({ value: name, label: name }),
  );

export const statesOf = (country: string) =>
  COUNTRIES.find((c) => c.name === country)?.states ?? [];
