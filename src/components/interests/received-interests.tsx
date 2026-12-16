import Heart from "lucide-react-native/icons/heart";
import { useState } from "react";
import { ActivityIndicator, Alert, Pressable, Text, View } from "react-native";

import { timeAgo } from "@/components/notifications/notifications-list";
import ConfirmationModal from "@/components/ui/ConfirmationModal";
import { colors } from "@/constants/theme";
import {
  useGetReceivedInterestsQuery,
  useRespondToInterestMutation,
} from "@/services/interests-api";
import type { InterestItem } from "@/types/interest";
import { getApiErrorMessage } from "@/utils/api-error";

import { InterestCard } from "./interest-card";
import { InterestList } from "./interest-list";
import { StatusBadge } from "./status-badge";

type Response = "ACCEPTED" | "DECLINED";

export function ReceivedInterests() {
  const { data, isLoading, error, refetch } = useGetReceivedInterestsQuery();
  const [respond, { isLoading: responding, originalArgs }] =
    useRespondToInterestMutation();
  const [interestToDecline, setInterestToDecline] =
    useState<InterestItem | null>(null);

  const isResponding = (id: string, status: Response) =>
    responding && originalArgs?.id === id && originalArgs.status === status;

  const handleRespond = async (id: string, status: Response) => {
    try {
      await respond({ id, status }).unwrap();
    } catch (err) {
      Alert.alert(
        status === "ACCEPTED"
          ? "Couldn't accept interest"
          : "Couldn't decline interest",
        getApiErrorMessage(err as never),
      );
    } finally {
      setInterestToDecline(null);
    }
  };

  const renderActions = (item: InterestItem) => {
    if (item.status !== "PENDING") return null;

    const accepting = isResponding(item.id, "ACCEPTED");

    return (
      <View className="flex-row gap-3">
        <Pressable
          accessibilityRole="button"
          disabled={responding}
          onPress={() => setInterestToDecline(item)}
          className="h-11 flex-1 items-center justify-center rounded-full border-2 border-primary/50 active:bg-primary-tint"
        >
          <Text className="font-poppins-semibold text-sm text-primary">
            Decline
          </Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityState={{ busy: accepting }}
          disabled={responding}
          onPress={() => handleRespond(item.id, "ACCEPTED")}
          className="h-11 flex-1 items-center justify-center rounded-full bg-primary active:opacity-80"
          style={{ boxShadow: "0 4px 14px rgba(133, 0, 31, 0.3)" }}
        >
          {accepting ? (
            <ActivityIndicator color={colors.surface} />
          ) : (
            <Text className="font-poppins-semibold text-sm text-white">
              Accept
            </Text>
          )}
        </Pressable>
      </View>
    );
  };

  return (
    <>
      <InterestList
        data={data?.interests ?? []}
        isLoading={isLoading}
        error={error}
        onRefresh={refetch}
        emptyIcon={Heart}
        emptyTitle="No interests yet"
        emptyDescription="When someone is interested in your profile, you'll see it here."
        renderItem={(item) => (
          <InterestCard
            profile={item.profile}
            aside={<StatusBadge status={item.status} />}
            meta={`Received ${timeAgo(item.createdAt)}`}
            message={item.message}
            footer={renderActions(item)}
          />
        )}
      />

      <ConfirmationModal
        visible={Boolean(interestToDecline)}
        title="Decline interest?"
        message={`${interestToDecline?.profile.firstName ?? "This member"} will be told you declined. This can't be undone.`}
        confirmText="Decline"
        cancelText="Cancel"
        variant="danger"
        loading={
          interestToDecline
            ? isResponding(interestToDecline.id, "DECLINED")
            : false
        }
        onCancel={() => setInterestToDecline(null)}
        onConfirm={() =>
          interestToDecline && handleRespond(interestToDecline.id, "DECLINED")
        }
      />
    </>
  );
}
