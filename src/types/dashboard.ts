import type { Gender } from "@/types/auth";

export type ProfileCard = {
  id: string;
  memberCode: string;
  firstName: string;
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
  photo: string | null;
  shortlisted: boolean;
  interest?: ProfileInterest | null;
};

export type InterestStatus = "PENDING" | "ACCEPTED" | "DECLINED";

export type ProfileInterest = {
  id: string;
  status: InterestStatus;
  direction: "SENT" | "RECEIVED";
};

export type RecentInterest = {
  id: string;
  status: InterestStatus;
  createdAt: string;
  profile: ProfileCard;
};

export type ProfileTip = {
  key: "photos" | "family" | "preferences" | "phone" | "about";
  label: string;
  detail?: string;
  done: boolean;
};

export type DashboardStats = {
  user: { firstName: string; lastName: string };
  completeness: number;
  profileViews: number;
  matches: number;
  interestsReceived: number;
  unreadNotifications: number;
  tips: ProfileTip[];
  recentInterests: RecentInterest[];
};
