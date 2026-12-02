// Values must match the backend enums. Copied from the web app's Register page.

export type Option = { label: string; value: string };

export const PROFILE_FOR = [
  { value: 'MYSELF', label: 'Myself', asksGender: true },
  { value: 'DAUGHTER', label: 'Daughter', asksGender: false },
  { value: 'SON', label: 'Son', asksGender: false },
  { value: 'SISTER', label: 'Sister', asksGender: false },
  { value: 'BROTHER', label: 'Brother', asksGender: false },
  { value: 'RELATIVE', label: 'Relative', asksGender: true },
];

export const GENDERS: Option[] = [
  { value: 'MALE', label: 'Male' },
  { value: 'FEMALE', label: 'Female' },
  { value: 'OTHER', label: 'Other' },
];
