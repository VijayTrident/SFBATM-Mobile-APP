import HeartHandshake from "lucide-react-native/icons/heart-handshake";
import { View } from "react-native";

import { timeAgo } from "@/components/notifications/notifications-list";
import { colors } from "@/constants/theme";
import { useGetMatchesQuery } from "@/services/interests-api";

import { InterestCard } from "./interest-card";
import { InterestList } from "./interest-list";

export function Matches() {
  const { data, isLoading, error, refetch } = useGetMatchesQuery();

  return (
    <InterestList
      data={data?.matches ?? []}
      isLoading={isLoading}
      error={error}
      onRefresh={refetch}
      emptyIcon={HeartHandshake}
      emptyTitle="No matches yet"
      emptyDescription="When you and another member both accept an interest, you'll match."
      showBrowseButton
      renderItem={(item) => (
        <InterestCard
          profile={item.profile}
          aside={
            <View className="h-8 w-8 items-center justify-center rounded-full bg-success-bg">
              <HeartHandshake size={16} color={colors.success.icon} />
            </View>
          }
          meta={`Matched ${timeAgo(item.matchedAt)}`}
        />
      )}
    />
  );
}
