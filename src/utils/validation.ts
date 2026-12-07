const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(value: string): string | undefined {
  const email = value.trim();
  if (!email) return "Email is required";
  if (!EMAIL_PATTERN.test(email)) return "Enter a valid email address";
}

export function validateRequired(
  value: string,
  label: string,
): string | undefined {
  if (!value) return `${label} is required`;
}

export function validateErrors(
  submitted: boolean,
  value: string,
  label: string,
): string | undefined {
  return submitted ? validateRequired(value, label) : undefined;
}

export function allowNumbersOnly(value: string): string {
  return value.replace(/[^0-9]/g, "");
}

/** Same rules as the backend's register schema. */
export function validatePassword(value: string): string | undefined {
  if (!value) return "Password is required";
  if (value.length < 8) return "Password must be at least 8 characters";
  if (!/[A-Za-z]/.test(value)) return "Password must contain a letter";
  if (!/[0-9]/.test(value)) return "Password must contain a number";
}
