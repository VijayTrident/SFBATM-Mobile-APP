import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import CircleCheckBig from "lucide-react-native/icons/circle-check-big";
import Eye from "lucide-react-native/icons/eye";
import Heart from "lucide-react-native/icons/heart";
import Users from "lucide-react-native/icons/users";
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ProfileTips } from "@/components/home/profile-tips";
import { StatCard } from "@/components/home/stat-card";
import { FormError } from "@/components/ui/form-error";
import { colors, recentGradient, tintGradient } from "@/constants/theme";
import { useGetDashboardStatsQuery } from "@/services/dashboard-api";
import { selectCurrentUser } from "@/store/auth-slice";
import { useAppSelector } from "@/store/hooks";
import type { InterestStatus } from "@/types/dashboard";
import { getApiErrorMessage } from "@/utils/api-error";
import { NoRecords } from "../ui/no-records";
import PageTitle from "../ui/page-title";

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

export function Home() {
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
      <PageTitle title="Dashboard" className="pl-1" />

      <LinearGradient
        colors={tintGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.container}
      >
        <View className="h-full w-full flex-row items-center gap-4 px-5">
          <View className="h-20 w-20 items-center justify-center rounded-full bg-primary">
            <Text className="font-poppins-semibold text-2xl text-white">
              {initials}
            </Text>
          </View>
          {/* flex-1 lets the text wrap instead of running off the card. */}
          <View className="flex-1 gap-1">
            <Text className="font-poppins-bold text-lg text-ink">
              Welcome, {user?.firstName ?? "User"}!
            </Text>
            <Text className="font-poppins text-sm text-ink-muted">
              You have
              <Text className="font-poppins-semibold text-primary">
                {` ${stats?.interestsReceived ?? 0} `}
              </Text>
              new interests and
              <Text className="font-poppins-semibold text-primary">
                {` ${stats?.unreadNotifications ?? 0} `}
              </Text>
              unread notifications.
            </Text>
          </View>
        </View>
      </LinearGradient>

      <View className="w-full flex-row flex-wrap gap-4">
        {cards?.map((card: StatCardProps) => (
          <StatCard
            key={card.key}
            label={card.label}
            value={card.value}
            progress={card.progress}
            hint={card.hint}
            icon={card.icon}
            tone={card.tone}
            onPress={card.onPress}
          />
        ))}
      </View>
      {/* Recent Interests */}
      <LinearGradient
        colors={recentGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.recentActivity}
      >
        {/* flex-1: fill the card's fixed height so the list gets exactly what's left. */}
        <View className="w-full flex-1 gap-3 p-5">
          <Text className="font-poppins-bold text-base text-ink border-b border-line pb-2">
            Recent Interests
          </Text>

          {/* First load: spinner, so "No recent interests" doesn't flash before the data arrives. */}
          {isLoading ? (
            <View className="flex-1 items-center justify-center">
              <ActivityIndicator color={colors.primary.DEFAULT} />
            </View>
          ) : recentInterests.length ? (
            <ScrollView
              className="flex-1"
              nestedScrollEnabled // Android: scrolls inside the Home ScrollView
              showsVerticalScrollIndicator
              persistentScrollbar // Android: keeps the scroll bar visible
              contentContainerClassName="gap-3 pb-1"
            >
              {recentInterests.map((item) => (
                <View key={item.id} className="flex-row items-center gap-3">
                  <View className="h-11 w-11 items-center justify-center rounded-full bg-primary">
                    <Text className="font-poppins-semibold text-white">
                      {item.profile.firstName[0]}
                    </Text>
                  </View>
                  <View className="flex-1">
                    <Text className="font-poppins-semibold text-sm text-ink">
                      {item.profile.firstName} {item.profile.lastNameInitial}
                    </Text>
                    <Text
                      className="font-poppins text-xs text-ink-muted"
                      numberOfLines={1}
                    >
                      {[
                        item.profile.age && `${item.profile.age} yrs`,
                        item.profile.city,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </Text>
                  </View>
                  <View
                    className={`mr-4 rounded-full px-2.5 py-1 ${STATUS_BADGE[item.status].container}`}
                  >
                    <Text
                      className={`font-poppins-medium text-xs ${STATUS_BADGE[item.status].text}`}
                    >
                      {STATUS_BADGE[item.status].label}
                    </Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          ) : (
            <View className="mt-8">
              <NoRecords
                title="No recent interests"
                description="You haven't received any interests yet."
                icon={Heart}
                variant="plain"
              />
            </View>
          )}
        </View>
      </LinearGradient>

      <ProfileTips
        tips={profileTips}
        onTipPress={() => router.push("/profile")}
        onContinue={() => router.push("/profile")}
      />

      {error ? <FormError message={getApiErrorMessage(error)} /> : null}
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
