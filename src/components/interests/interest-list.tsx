import { useNavigation } from "@react-navigation/native";
import type { LucideIcon } from "lucide-react-native";
import { type ReactElement, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
} from "react-native";

import { NoRecords } from "@/components/ui/no-records";
import { colors } from "@/constants/theme";
import { getApiErrorMessage } from "@/utils/api-error";
import type { MemberNavigation } from "@/navigation/types";

type InterestListProps<T> = {
  data: T[];
  renderItem: (item: T) => ReactElement;
  isLoading: boolean;
  error?: unknown;
  onRefresh: () => unknown;
  emptyIcon: LucideIcon;
  emptyTitle: string;
  emptyDescription: string;
  showBrowseButton?: boolean;
};

export function InterestList<T extends { id: string }>({
  data,
  renderItem,
  isLoading,
  error,
  onRefresh,
  emptyIcon,
  emptyTitle,
  emptyDescription,
  showBrowseButton = false,
}: InterestListProps<T>) {
  const navigation = useNavigation<MemberNavigation>();
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setRefreshing(false);
    }
  };

  if (isLoading) {
    return (
      <View className="items-center py-16">
        <ActivityIndicator size="large" color={colors.primary.DEFAULT} />
      </View>
    );
  }

  const emptyState = error ? (
    <NoRecords
      variant="card"
      title="Couldn't load this list"
      description={getApiErrorMessage(error as never)}
      actionLabel="Try again"
      onAction={onRefresh}
    />
  ) : (
    <NoRecords
      variant="card"
      icon={emptyIcon}
      title={emptyTitle}
      description={emptyDescription}
      actionLabel={showBrowseButton ? "Browse profiles" : undefined}
      onAction={
        showBrowseButton
          ? () => navigation.navigate("SearchProfiles")
          : undefined
      }
    />
  );

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => renderItem(item)}
      contentContainerClassName="gap-3 px-4 pb-8 pt-4"
      ListEmptyComponent={emptyState}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          tintColor={colors.primary.DEFAULT}
          colors={[colors.primary.DEFAULT]}
        />
      }
    />
  );
}
