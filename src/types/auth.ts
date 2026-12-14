// Shapes of the SFBATM backend's /api/auth endpoints (SFBATM-Backend/src/controllers/auth.controller.js).

export type ProfileCreatedFor =
  "MYSELF" | "DAUGHTER" | "SON" | "SISTER" | "BROTHER" | "RELATIVE";

export type Gender = "MALE" | "FEMALE" | "OTHER";

/** Members browse and match; super admins only manage the community (users, sponsors). */
export type Role = "USER" | "SUPER_ADMIN";

export type User = {
  id: string;
  memberCode: string;
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  phone: string;
  role: Role;
  status: string;
  gender: Gender | null;
  profileCreatedFor: ProfileCreatedFor;
  isEmailVerified: boolean;
  onboardingComplete: boolean;
  createdAt: string;
};

export type Session = {
  accessToken: string;
  user: User;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = Session;

export type RegisterRequest = {
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  phone: string;
  password: string;
  confirmPassword: string;
  profileCreatedFor: ProfileCreatedFor;
  gender?: Gender;
  acceptedTerms: true;
};

export type RegisterResponse = {
  message: string;
  email: string;
  devCode?: string;
};

/** Error body from the backend's error middleware. */
export type ApiErrorBody = {
  message?: string;
  details?: { field: string; message: string }[];
  requiresVerification?: boolean;
  email?: string;
};

export type ForgotPasswordRequest = { email: string };

export type VerifyResetCodeRequest = { email: string; code: string };

export type ResetPasswordRequest = {
  email: string;
  code: string;
  password: string;
};

export type MessageResponse = {
  message: string;
  devCode?: string | null;
};

export type MyContact = {
  email: string;
  phone: string;
  /** Parents' real contact details; masked everywhere else. Null until Family is saved. */
  family: {
    fatherPhone: string | null;
    fatherEmail: string | null;
    motherPhone: string | null;
    motherEmail: string | null;
  } | null;
};
