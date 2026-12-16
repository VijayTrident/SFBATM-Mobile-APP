import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import BadgeCheck from "lucide-react-native/icons/badge-check";
import BriefcaseBusiness from "lucide-react-native/icons/briefcase-business";
import { memo, type ReactNode } from "react";
import { Text, View } from "react-native";

import { formatHeight, getInitials } from "@/components/common/profile-card";
import { colors, primaryGradient } from "@/constants/theme";
import { fileUrl } from "@/services/api";
import type { ProfileCard } from "@/types/dashboard";

type InterestCardProps = {
  profile: ProfileCard;
  aside?: ReactNode;
  meta?: string;
  message?: string | null;
  footer?: ReactNode;
};

const AVATAR_SIZE = 64;

function InterestCardComponent({
  profile,
  aside,
  meta,
  message,
  footer,
}: InterestCardProps) {
  const name = `${profile.firstName} ${profile.lastNameInitial}`.trim();
  const details = [
    profile.age ? `${profile.age} yrs` : null,
    formatHeight(profile.heightKey),
    [profile.city, profile.state].filter(Boolean).join(", ") || null,
  ]
    .filter(Boolean)
    .join(" · ");
  const work = [profile.occupation, profile.company]
    .filter(Boolean)
    .join(" at ");
  const photoUri = profile.photo ? fileUrl(profile.photo) : null;

  return (
    <View
      className="gap-3 rounded-2xl border border-line bg-surface p-4"
      style={{ boxShadow: "0 8px 24px rgba(17, 24, 39, 0.06)" }}
    >
      <View className="flex-row gap-3">
        <View
          className="overflow-hidden rounded-full"
          style={{ width: AVATAR_SIZE, height: AVATAR_SIZE }}
        >
          {photoUri ? (
            <Image
              source={{ uri: photoUri }}
              style={{ width: "100%", height: "100%" }}
              contentFit="cover"
              transition={200}
              accessible={false}
            />
          ) : (
            <LinearGradient
              colors={primaryGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text className="font-poppins-bold text-xl text-white">
                {getInitials(profile)}
              </Text>
            </LinearGradient>
          )}
        </View>

        <View className="flex-1 gap-0.5">
          <View className="flex-row items-start gap-2">
            <View className="flex-1 flex-row items-center gap-1">
              <Text
                className="shrink font-poppins-semibold text-base text-ink"
                numberOfLines={1}
              >
                {name}
              </Text>
              {profile.isVerified ? (
                <BadgeCheck
                  size={16}
                  color={colors.surface}
                  fill={colors.success.icon}
                  accessibilityLabel="Verified"
                />
              ) : null}
            </View>
            {aside}
          </View>

          <Text className="font-poppins-semibold text-xs uppercase text-primary">
            {profile.memberCode}
          </Text>

          {details ? (
            <Text
              className="font-poppins text-xs text-ink-muted"
              numberOfLines={1}
            >
              {details}
            </Text>
          ) : null}

          {work ? (
            <View className="flex-row items-center gap-1.5">
              <BriefcaseBusiness size={13} color={colors.ink.muted} />
              <Text
                className="flex-1 font-poppins text-xs text-ink-muted"
                numberOfLines={1}
              >
                {work}
              </Text>
            </View>
          ) : null}

          {meta ? (
            <Text className="mt-0.5 font-poppins text-[11px] text-ink-label">
              {meta}
            </Text>
          ) : null}
        </View>
      </View>

      {message ? (
        <View className="rounded-xl bg-primary-tint px-3 py-2">
          <Text className="font-poppins text-sm italic text-ink">
            “{message}”
          </Text>
        </View>
      ) : null}

      {footer}
    </View>
  );
}

export const InterestCard = memo(InterestCardComponent);
