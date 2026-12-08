import type { Gender } from "@/types/auth";

/** The backend's `toProfileCard`: the public summary of another member. */
export type ProfileCard = {
  id: string;
  memberCode: string;
  firstName: string;
  /** e.g. "R." */
  lastNameInitial: string;
  gender: Gender | null;
  age: number | null;
  heightKey: string | null;
  weightKey: string | null;
  city: string | null;
  state: string | null;
  occupation: string | null;
  company: string | null;
  salaryUsd: number | null;
  citizenshipStatus: string | null;
  maritalStatus: string | null;
  isVerified: boolean;
  /** URL of the first visible photo. */
  photo: string | null;
  shortlisted: boolean;
};

export type InterestStatus = "PENDING" | "ACCEPTED" | "DECLINED";

/** An interest someone sent to the signed-in member. */
export type RecentInterest = {
  id: string;
  status: InterestStatus;
  /** ISO date */
  createdAt: string;
  /** The member who sent it. */
  profile: ProfileCard;
};

export type ProfileTip = {
  key: "photos" | "family" | "preferences" | "phone" | "about";
  label: string;
  detail?: string;
  done: boolean;
};

/** GET /dashboard/stats (members only). */
export type DashboardStats = {
  user: { firstName: string; lastName: string };
  /** 0–100 */
  completeness: number;
  /** Views in the last 7 days. */
  profileViews: number;
  /** Accepted interests, sent or received. */
  matches: number;
  /** Pending interests received. */
  interestsReceived: number;
  unreadNotifications: number;
  tips: ProfileTip[];
  /** Newest first, at most 5. */
  recentInterests: RecentInterest[];
};
