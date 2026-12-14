import countries from "./country-codes.json";

export const COUNTRY_CODE_OPTIONS = countries.map((c) => ({
  value: c.iso,
  label: `${c.flag} ${c.code}`,
  code: c.code,
  name: `${c.flag}  ${c.name} (${c.code})`,
  keywords: `${c.name} ${c.iso} ${c.code}`,
}));

export const DEFAULT_COUNTRY = "US";

export const dialCodeFor = (iso: string) =>
  COUNTRY_CODE_OPTIONS.find((c) => c.value === iso)?.code ?? "";

/** The country to preselect for a saved dial code. "+1" is shared, so prefer the default (US). */
export const isoForDialCode = (code: string) => {
  if (dialCodeFor(DEFAULT_COUNTRY) === code) return DEFAULT_COUNTRY;
  return COUNTRY_CODE_OPTIONS.find((c) => c.code === code)?.value ?? DEFAULT_COUNTRY;
};
