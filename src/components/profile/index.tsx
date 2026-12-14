import MapPin from "lucide-react-native/icons/map-pin";
import Search from "lucide-react-native/icons/search";
import Settings from "lucide-react-native/icons/settings";
import User from "lucide-react-native/icons/user";
import Users from "lucide-react-native/icons/users";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BasicDetailsForm } from "@/components/profile/basic-details-form";
import { FamilyForm } from "@/components/profile/family-form";
import { LookingForForm } from "@/components/profile/looking-for-form";
import { PreferencesForm } from "@/components/profile/preferences-form";
import { LocationForm } from "@/components/profile/location-form";
import { ProfileSection } from "@/components/profile/profile-section";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";
import { colors } from "@/constants/theme";
import {
  useGetMyContactQuery,
  useGetMyProfileQuery,
} from "@/services/profile-api";
import { getApiErrorMessage } from "@/utils/api-error";
import { BriefcasePlus } from "lucide-react-native";
import PageTitle from "../ui/page-title";
import { Professional } from "./professional";

export function MyProfile() {
  const insets = useSafeAreaInsets();
  const {
    data: profile,
    error,
    isLoading,
    isFetching,
    refetch,
  } = useGetMyProfileQuery();

  const { data: contact, isLoading: contactLoading } = useGetMyContactQuery();
  console.log("====================================");
  console.log("contact", contact);
  console.log("====================================");
  if (isLoading || contactLoading) {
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
        <FormError message={getApiErrorMessage(error)} />
        <Button label="Try again" onPress={() => void refetch()} />
      </View>
    );
  }

  const completeness = Math.min(Math.max(profile.completeness ?? 0, 0), 100);

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
      <ScrollView
        className="flex-1 bg-background"
        contentContainerClassName="gap-5 px-4 pb-8"
        contentContainerStyle={{ paddingTop: insets.top + 16 }}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={isFetching}
            onRefresh={() => void refetch()}
            tintColor={colors.primary.DEFAULT}
            colors={[colors.primary.DEFAULT]}
          />
        }
      >
        <View className="gap-3 px-1">
          <View>
            <PageTitle title="My Profile" />

            <Text className="mt-4 font-poppins text-[13px] text-ink-muted">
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

        <ProfileSection title="Basic Details" icon={User}>
          <BasicDetailsForm
            key={profile.id}
            profile={profile}
            phone={contact?.phone ?? ""}
          />
        </ProfileSection>

        <ProfileSection title="Location" icon={MapPin}>
          <LocationForm key={profile.id} profile={profile} />
        </ProfileSection>

        <ProfileSection title="Family Information" icon={Users}>
          <FamilyForm
            key={profile.id}
            profile={profile}
            contact={contact?.family}
          />
        </ProfileSection>

        <ProfileSection title="Professional" icon={BriefcasePlus}>
          <Professional key={profile.id} profile={profile} />
        </ProfileSection>

        <ProfileSection title="Preferences" icon={Settings}>
          <PreferencesForm key={profile.id} profile={profile} />
        </ProfileSection>

        <ProfileSection title="What We Are Looking For?" icon={Search}>
          <LookingForForm key={profile.id} profile={profile} />
        </ProfileSection>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
