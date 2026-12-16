import {
  Bell,
  CheckCheck,
  Eye,
  Heart,
  HeartHandshake,
  HeartOff,
  type LucideIcon,
  PartyPopper,
  Star,
  Trash2,
  TriangleAlert,
} from "lucide-react-native";
import { useState } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";

import { NoRecords } from "@/components/ui/no-records";
import { colors } from "@/constants/theme";
import {
  useDeleteNotificationMutation,
  useGetNotificationsQuery,
  useMarkAllNotificationsReadMutation,
  useMarkNotificationReadMutation,
} from "@/services/notifications-api";
import type { AppNotification } from "@/types/notification";
import { getApiErrorMessage } from "@/utils/api-error";

const PAGE_SIZE = 20;

const ICONS: Record<string, LucideIcon> = {
  INTEREST_RECEIVED: Heart,
  INTEREST_ACCEPTED: HeartHandshake,
  INTEREST_DECLINED: HeartOff,
  PROFILE_VIEWED: Eye,
  SHORTLISTED: Star,
  ACCOUNT_STATUS: TriangleAlert,
  ACCOUNT_UPDATED: TriangleAlert,
  WELCOME: PartyPopper,
};

export function timeAgo(iso: string) {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 86400 * 7) return `${Math.floor(diff / 86400)}d ago`;
  return new Date(iso).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

type NotificationItemProps = {
  notification: AppNotification;
  onPress: (notification: AppNotification) => void;
  onDelete: (notification: AppNotification) => void;
};

function NotificationItem({
  notification: n,
  onPress,
  onDelete,
}: NotificationItemProps) {
  const Icon = ICONS[n.type] ?? Bell;
  const unread = !n.isRead;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${unread ? "Unread. " : ""}${n.title}. ${n.body ?? ""}`}
      accessibilityHint={unread ? "Marks as read" : undefined}
      onPress={() => onPress(n)}
      className={`flex-row items-start gap-3 rounded-2xl border p-3.5 active:opacity-80 ${
        unread ? "border-primary/25 bg-primary-tint" : "border-line bg-surface"
      }`}
    >
      <View
        className={`h-10 w-10 items-center justify-center rounded-full ${
          unread ? "bg-primary" : "bg-background"
        }`}
      >
        <Icon
          size={18}
          color={unread ? colors.surface : colors.ink.placeholder}
        />
      </View>

      <View className="flex-1">
        <Text
          className={`text-sm ${
            unread
              ? "font-poppins-semibold text-ink"
              : "font-poppins text-ink-label"
          }`}
        >
          {n.title}
        </Text>
        {n.body ? (
          <Text className="mt-0.5 font-poppins text-[13px] text-ink-muted">
            {n.body}
          </Text>
        ) : null}
        <Text className="mt-1 font-poppins text-xs text-ink-placeholder">
          {timeAgo(n.createdAt)}
        </Text>
      </View>

      <View className="items-center gap-3">
        {unread ? (
          <View className="mt-1.5 h-2 w-2 rounded-full bg-primary" />
        ) : null}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Delete notification"
          hitSlop={10}
          onPress={() => onDelete(n)}
          className="rounded-full p-1 active:bg-line"
        >
          <Trash2 size={16} color={colors.ink.placeholder} />
        </Pressable>
      </View>
    </Pressable>
  );
}

export function NotificationsList() {
  const [page, setPage] = useState(1);
  const { data, error, isLoading, isFetching, refetch } =
    useGetNotificationsQuery(
      { page, pageSize: PAGE_SIZE },
      { refetchOnMountOrArgChange: true },
    );

  const [markRead] = useMarkNotificationReadMutation();
  const [markAllRead, { isLoading: markingAll }] =
    useMarkAllNotificationsReadMutation();
  const [deleteNotification] = useDeleteNotificationMutation();

  const notifications = data?.notifications ?? [];
  const unread = data?.unread ?? 0;
  const pagination = data?.pagination;
  const hasMore = pagination ? pagination.page < pagination.totalPages : false;

  const handlePress = (n: AppNotification) => {
    if (!n.isRead) markRead(n.id);
  };

  if (isLoading) {
    return (
      <View className="items-center py-16">
        <ActivityIndicator size="large" color={colors.primary.DEFAULT} />
      </View>
    );
  }

  if (error && !notifications.length) {
    return (
      <NoRecords
        variant="card"
        title="Couldn't load notifications"
        description={getApiErrorMessage(error)}
        actionLabel="Try again"
        onAction={() => (page === 1 ? refetch() : setPage(1))}
      />
    );
  }

  if (!notifications.length) {
    return (
      <NoRecords
        icon={Bell}
        title="You're all caught up"
        description="New activity on your profile will show up here."
      />
    );
  }

  return (
    <View className="gap-3">
      <View className="flex-row items-center justify-between">
        <Text className="font-poppins-medium text-sm text-ink-muted">
          {unread ? `${unread} unread` : "All read"}
        </Text>
        {unread ? (
          <Pressable
            accessibilityRole="button"
            disabled={markingAll}
            hitSlop={8}
            onPress={() => markAllRead()}
            className="flex-row items-center gap-1.5 rounded-full bg-primary-tint px-3 py-1.5 active:opacity-60"
          >
            <CheckCheck size={14} color={colors.primary.DEFAULT} />
            <Text className="font-poppins-semibold text-xs text-primary">
              Mark all as read
            </Text>
          </Pressable>
        ) : null}
      </View>

      {notifications.map((n) => (
        <NotificationItem
          key={n.id}
          notification={n}
          onPress={handlePress}
          onDelete={(item) => deleteNotification(item.id)}
        />
      ))}

      {hasMore ? (
        <Pressable
          accessibilityRole="button"
          disabled={isFetching}
          onPress={() => pagination && setPage(pagination.page + 1)}
          className="mt-1 items-center rounded-full border border-line-strong py-3 active:bg-primary-tint"
        >
          {isFetching ? (
            <ActivityIndicator color={colors.primary.DEFAULT} />
          ) : (
            <Text className="font-poppins-semibold text-sm text-primary">
              Load more
            </Text>
          )}
        </Pressable>
      ) : null}
    </View>
  );
}
