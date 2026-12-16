import Heart from "lucide-react-native/icons/heart";
import Star from "lucide-react-native/icons/star";
import { Alert, Pressable } from "react-native";

import { colors } from "@/constants/theme";
import {
  useGetShortlistQuery,
  useRemoveFromShortlistMutation,
} from "@/services/interests-api";
import { getApiErrorMessage } from "@/utils/api-error";

import { InterestCard } from "./interest-card";
import { InterestList } from "./interest-list";

export function Shortlist() {
  const { data, isLoading, error, refetch } = useGetShortlistQuery();
  const [removeFromShortlist] = useRemoveFromShortlistMutation();

  const handleRemove = async (userId: string) => {
    try {
      await removeFromShortlist(userId).unwrap();
    } catch (err) {
      Alert.alert(
        "Couldn't remove from shortlist",
        getApiErrorMessage(err as never),
      );
    }
  };

  return (
    <InterestList
      data={data ?? []}
      isLoading={isLoading}
      error={error}
      onRefresh={refetch}
      emptyIcon={Star}
      emptyTitle="Your shortlist is empty"
      emptyDescription="Tap the heart on a profile to save it here."
      showBrowseButton
      renderItem={(profile) => (
        <InterestCard
          profile={profile}
          aside={
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Remove ${profile.firstName} from shortlist`}
              hitSlop={8}
              onPress={() => handleRemove(profile.id)}
              className="h-8 w-8 items-center justify-center rounded-full bg-primary-tint active:opacity-70"
            >
              <Heart
                size={16}
                color={colors.primary.DEFAULT}
                fill={colors.primary.DEFAULT}
              />
            </Pressable>
          }
        />
      )}
    />
  );
}
