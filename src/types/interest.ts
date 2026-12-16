import type { InterestStatus, ProfileCard } from "@/types/dashboard";

export type InterestDirection = "SENT" | "RECEIVED";

export type InterestItem = {
  id: string;
  status: InterestStatus;
  message: string | null;
  createdAt: string;
  direction: InterestDirection;
  profile: ProfileCard;
};

export type InterestsParams = {
  status?: InterestStatus;
} | void;

export type InterestsResponse = { interests: InterestItem[] };

export type MatchItem = {
  id: string;
  matchedAt: string;
  profile: ProfileCard;
};

export type MatchesResponse = { matches: MatchItem[] };

export type InterestRecord = {
  id: string;
  senderId: string;
  receiverId: string;
  status: InterestStatus;
  message: string | null;
  createdAt: string;
  updatedAt: string;
};

export type SendInterestRequest = {
  userId: string;
  message?: string;
};

export type InterestMutationResponse = {
  message: string;
  interest: InterestRecord;
};

export type RespondInterestRequest = {
  id: string;
  status: Exclude<InterestStatus, "PENDING">;
};

export type ShortlistResponse = { shortlist: ProfileCard[] };
