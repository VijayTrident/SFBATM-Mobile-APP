import { useRouter } from "expo-router";
import CircleCheckBig from "lucide-react-native/icons/circle-check-big";
import Eye from "lucide-react-native/icons/eye";
import Heart from "lucide-react-native/icons/heart";
import Users from "lucide-react-native/icons/users";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors } from "@/constants/theme";
import { useGetDashboardStatsQuery } from "@/services/dashboard-api";
import { selectCurrentUser } from "@/store/auth-slice";
import { useAppSelector } from "@/store/hooks";
import type { InterestStatus } from "@/types/dashboard";

interface StatCardProps {
  key: string;
  label: string;
  value: string | number;
  progress?: number;
  hint?: string;
  icon: any;
  tone: "primary" | "info" | "warning" | "success";
  onPress?: () => void;
}

/**
 * Badge style per interest status. Class names are written out in full because
 * Tailwind only generates classes it finds in the source (no `bg-${color}`).
 */
const STATUS_BADGE: Record<
  InterestStatus,
  { label: string; container: string; text: string }
> = {
  PENDING: {
    label: "Pending",
    container: "bg-warning-bg",
    text: "text-warning",
  },
  ACCEPTED: {
    label: "Accepted",
    container: "bg-success-bg",
    text: "text-success-text",
  },
  DECLINED: { label: "Declined", container: "bg-line", text: "text-ink-muted" },
};

export function MyProfile() {
  const user = useAppSelector(selectCurrentUser);
  const initials =
    `${user?.firstName?.[0] ?? ""}${user?.lastName?.[0] ?? ""}`.toUpperCase();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const {
    data: stats,
    error,
    isLoading,
    isFetching,
    refetch,
  } = useGetDashboardStatsQuery();

  // Straight from GET /dashboard/stats.
  const recentInterests = stats?.recentInterests ?? [];
  const profileTips = stats?.tips ?? [];

  const cards: StatCardProps[] = [
    {
      key: "completeness",
      label: "Profile Completeness",
      value: `${stats?.completeness ?? 0}%`,
      icon: CircleCheckBig,
      progress: stats?.completeness ?? 0,
      tone: "primary",
    },
    {
      key: "views",
      label: "Profile Views",
      value: stats?.profileViews ?? 0,
      hint: "This week",
      icon: Eye,
      tone: "info",
    },
    {
      key: "interests",
      label: "Interests Received",
      value: stats?.interestsReceived ?? 0,
      hint: "New",
      icon: Heart,
      tone: "warning",
      onPress: () => router.push("/interests"),
    },
    {
      key: "matches",
      label: "Matches",
      value: stats?.matches ?? 0,
      hint: "Interests accepted",
      icon: Users,
      tone: "success",
      onPress: () => router.push("/interests"),
    },
  ] as const;

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="gap-4 px-4 pb-8"
      contentContainerStyle={{ paddingTop: insets.top + 16 }}
      refreshControl={
        <RefreshControl
          refreshing={isFetching && !!stats}
          onRefresh={() => void refetch()}
          tintColor={colors.primary.DEFAULT}
          colors={[colors.primary.DEFAULT]}
        />
      }
    >
      <View>
        <Text style={{ fontSize: 24 }}>My Profile</Text>
        <Text style={{ marginTop: 0.5, fontSize: 13, color: "text.secondary" }}>
          {stats?.completeness ?? 0}% complete
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 130,
    borderRadius: 16,
    borderWidth: 0.8,
    borderColor: colors.line.strong,
    overflow: "hidden",
    boxShadow: "0 8px 24px rgba(17, 24, 39, 0.08)",
  },
  recentActivity: {
    width: "100%",
    height: 300,
    borderRadius: 16,
    borderWidth: 0.8,
    borderColor: colors.line.strong,
    overflow: "hidden",
    boxShadow: "0 8px 24px rgba(17, 24, 39, 0.08)",
  },
});
