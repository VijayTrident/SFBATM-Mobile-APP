import Send from "lucide-react-native/icons/send";

import { timeAgo } from "@/components/notifications/notifications-list";
import { useGetSentInterestsQuery } from "@/services/interests-api";

import { InterestCard } from "./interest-card";
import { InterestList } from "./interest-list";
import { StatusBadge } from "./status-badge";

export function SentInterests() {
  const { data, isLoading, error, refetch } = useGetSentInterestsQuery();

  return (
    <InterestList
      data={data?.interests ?? []}
      isLoading={isLoading}
      error={error}
      onRefresh={refetch}
      emptyIcon={Send}
      emptyTitle="No interests sent"
      emptyDescription="Find someone you like and tap Send Interest."
      showBrowseButton
      renderItem={(item) => (
        <InterestCard
          profile={item.profile}
          aside={<StatusBadge status={item.status} />}
          meta={`Sent ${timeAgo(item.createdAt)}`}
          message={item.message}
        />
      )}
    />
  );
}
