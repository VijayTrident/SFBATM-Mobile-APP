import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { INTERESTS_SECTIONS } from "@/components/profile/sections";
import CustomTabView from "@/components/ui/CustomTabView";
import PageTitle from "@/components/ui/page-title";
import { colors } from "@/constants/theme";
import { useGetReceivedInterestsQuery } from "@/services/interests-api";

export function Interests() {
  const insets = useSafeAreaInsets();

  const { data: received } = useGetReceivedInterestsQuery();
  const pendingCount =
    received?.interests.filter((i) => i.status === "PENDING").length ?? 0;

  // Shows the pending count on the Received tab, e.g. "Received (3)".
  const tabs = INTERESTS_SECTIONS.map((section) =>
    section.key === "received" && pendingCount
      ? { ...section, title: `${section.title} (${pendingCount})` }
      : section,
  );

  return (
    <View
      className="flex-1 bg-background px-3"
      style={{ paddingTop: insets.top + 16 }}
    >
      <View className="px-2">
        <PageTitle title="Interests" />
      </View>

      <CustomTabView tabs={tabs} activeColor={colors.primary.DEFAULT} />
    </View>
  );
}
