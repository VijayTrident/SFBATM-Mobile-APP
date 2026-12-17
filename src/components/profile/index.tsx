import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { LogoutButton } from "@/components/account/logout-button";
import { SectionPills } from "@/components/profile/section-pills";
import { PROFILE_SECTIONS } from "@/components/profile/sections";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";
import PageTitle from "@/components/ui/page-title";
import { colors } from "@/constants/theme";
import {
  useGetMyContactQuery,
  useGetMyProfileQuery,
} from "@/services/profile-api";
import { getApiErrorMessage } from "@/utils/api-error";

export function MyProfile() {
  const insets = useSafeAreaInsets();
  const profileQuery = useGetMyProfileQuery();
  const contactQuery = useGetMyContactQuery();
  const profile = profileQuery.data;

  const [activeKey, setActiveKey] = useState(PROFILE_SECTIONS[0].key);
  const [opened, setOpened] = useState([PROFILE_SECTIONS[0].key]);

  const selectSection = (key: string) => {
    setActiveKey(key);
    setOpened((keys) => (keys.includes(key) ? keys : [...keys, key]));
  };

  if (profileQuery.isLoading || contactQuery.isLoading) {
    return (
      <View className="flex-1 items-center justify-center gap-3 bg-background">
        <ActivityIndicator color={colors.primary.DEFAULT} />
        <Text className="font-poppins text-sm text-ink-muted">
          Loading your profile…
        </Text>
      </View>
    );
  }

  if (!profile) {
    return (
      <View
        className="flex-1 justify-center gap-4 bg-background px-4"
        style={{ paddingTop: insets.top }}
      >
        <FormError message={getApiErrorMessage(profileQuery.error)} />
        <Button label="Try again" onPress={() => void profileQuery.refetch()} />
      </View>
    );
  }

  const completeness = Math.min(Math.max(profile.completeness ?? 0, 0), 100);

  const refresh = () => {
    void profileQuery.refetch();
    void contactQuery.refetch();
  };

  return (
    <KeyboardAvoidingView
      behavior="padding"
      style={{ flex: 1, paddingTop: insets.top }}
      className="bg-background"
    >
      <ScrollView
        className="flex-1"
        contentContainerClassName="pb-8"
        keyboardShouldPersistTaps="handled"
        stickyHeaderIndices={[1]}
        refreshControl={
          <RefreshControl
            refreshing={profileQuery.isFetching}
            onRefresh={refresh}
            tintColor={colors.primary.DEFAULT}
            colors={[colors.primary.DEFAULT]}
          />
        }
      >
        {/* 0: header */}
        <View className="gap-3 px-5 pb-5 pt-4">
          <View>
            <PageTitle title="My Profile" />
            <Text className="mt-5 font-poppins text-[13px] text-ink-muted">
              {profile.memberCode ? (
                <Text className="font-poppins-bold text-primary">
                  {profile.memberCode}
                  {" · "}
                </Text>
              ) : null}
              {completeness}% complete
            </Text>
          </View>

          <View
            accessibilityRole="progressbar"
            accessibilityValue={{ min: 0, max: 100, now: completeness }}
            className="h-2 overflow-hidden rounded-full"
            style={{ backgroundColor: "rgba(133, 0, 31, 0.1)" }}
          >
            <View
              className="h-full rounded-full bg-primary"
              style={{ width: `${completeness}%` }}
            />
          </View>
        </View>

        {/* 1: pills */}
        <SectionPills
          sections={PROFILE_SECTIONS}
          activeKey={activeKey}
          onChange={selectSection}
        />

        {/* 2: the selected section's form */}
        <View className="p-4">
          <View
            className="rounded-2xl border border-line bg-surface p-4"
            style={{ boxShadow: "0 8px 24px rgba(17, 24, 39, 0.08)" }}
          >
            {PROFILE_SECTIONS.filter((s) => opened.includes(s.key)).map(
              (section) => (
                <View
                  key={`${profile.id}-${section.key}`}
                  style={{
                    display: section.key === activeKey ? "flex" : "none",
                  }}
                >
                  {section.render({ profile, contact: contactQuery.data })}
                </View>
              ),
            )}
          </View>
        </View>

        {/* 3: account actions */}
        <View className="px-10 pt-2">
          <LogoutButton />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
