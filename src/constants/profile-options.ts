// Values must match the backend enums. Copied from the web app's Register page.

export type Option = { label: string; value: string };

export const PROFILE_FOR = [
  { value: "MYSELF", label: "Myself", asksGender: true },
  { value: "DAUGHTER", label: "Daughter", asksGender: false },
  { value: "SON", label: "Son", asksGender: false },
  { value: "SISTER", label: "Sister", asksGender: false },
  { value: "BROTHER", label: "Brother", asksGender: false },
  { value: "RELATIVE", label: "Relative", asksGender: true },
];

export const GENDERS: Option[] = [
  { value: "MALE", label: "Male" },
  { value: "FEMALE", label: "Female" },
  { value: "OTHER", label: "Other" },
];

// Basic Details options. Copied from the web app's constants/profileOptions.js,
// constants/height.js and constants/weight.js — keep them in sync.

const toOptions = (values: string[]): Option[] =>
  values.map((value) => ({ value, label: value }));

export const COMPLEXIONS = toOptions([
  "Very Fair",
  "Fair",
  "Wheatish",
  "Wheatish Brown",
  "Dark",
  "Prefer not to say",
]);

export const MARITAL_STATUSES = toOptions([
  "Single",
  "Separated",
  "Widowed",
  "Divorced",
  "Other",
]);

export const NUMBER_OF_CHILDREN = toOptions(["None", "1", "2", "3", "4+"]);

export const YES_NO: Option[] = [
  { value: "true", label: "Yes" },
  { value: "false", label: "No" },
];

const HEIGHT_CM = [
  122, 125, 127, 130, 133, 135, 138, 140, 143, 145, 148, 150, 153, 155, 158,
  161, 163, 166, 168, 171, 173, 176, 178, 181, 183, 186, 188, 191, 194, 196,
  199, 201, 204, 206, 209, 211, 214, 216, 219, 221, 224, 227, 229, 232, 234,
  237, 239, 242, 244, 247, 249, 252, 254, 257, 260, 262, 265, 267, 270, 272,
  275, 277, 280, 282,
];

/** The backend stores the key (1 = 4ft, one inch per step), not the cm value. */
export const HEIGHT_OPTIONS: Option[] = HEIGHT_CM.map((cm, i) => {
  const totalInches = i + 48;
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;
  return {
    value: String(i + 1),
    label: `${feet}ft${inches ? ` ${inches}in` : ""} (${cm} cm)`,
  };
});

/** The backend stores the key (1 = 40 kg), not the kg value. */
export const WEIGHT_OPTIONS: Option[] = Array.from({ length: 181 }, (_, i) => {
  const kg = i + 40;
  return {
    value: String(i + 1),
    label: `${kg} kg (${Math.round(kg * 2.20462)} lb)`,
  };
});

export const CITIZENSHIP_STATUSES = toOptions([
  "US Citizen",
  "Green Card",
  "H1B Visa",
  "F1 / OPT",
  "Other",
]);

export const RELOCATION_OPTIONS = toOptions([
  "Open to relocate",
  "Prefer to stay",
  "Depends on the match",
]);

export const EDUCATION_OPTIONS = toOptions([
  "Bachelor's Degree",
  "Master's Degree",
  "PhD",
  "Other",
]);

export const FAMILY_TYPES = toOptions(["Nuclear", "Joint"]);

export const PREFERRED_HEIGHT_OPTIONS: Option[] = HEIGHT_OPTIONS.map(
  (option, i) => ({ value: String(HEIGHT_CM[i]), label: option.label }),
);
