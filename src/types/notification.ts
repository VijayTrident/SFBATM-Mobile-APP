import type { Pagination } from "@/types/search";

/** Matches the backend's NOTIFICATION_TYPES. */
export type NotificationType =
  | "INTEREST_RECEIVED"
  | "INTEREST_ACCEPTED"
  | "INTEREST_DECLINED"
  | "PROFILE_VIEWED"
  | "SHORTLISTED"
  | "ACCOUNT_STATUS"
  | "ACCOUNT_UPDATED"
  | "WELCOME";

export type AppNotification = {
  id: string;
  userId: string;
  type: NotificationType | (string & {});
  title: string;
  body: string | null;
  meta: Record<string, unknown> | null;
  isRead: boolean;
  createdAt: string;
};

export type NotificationsParams = {
  page?: number;
  pageSize?: number;
  unreadOnly?: boolean;
};

export type NotificationsResponse = {
  notifications: AppNotification[];
  unread: number;
  pagination: Pagination;
};
