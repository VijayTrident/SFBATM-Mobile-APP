import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import {
  BadgeCheck,
  BriefcaseBusiness,
  Heart,
  MapPin,
} from "lucide-react-native";
import { memo } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";

import { colors, primaryGradient } from "@/constants/theme";
import { fileUrl } from "@/services/api";
import type { ProfileCard as ProfileCardData } from "@/types/dashboard";

type ProfileCardProps = {
  profile: ProfileCardData;
  onViewProfile?: (profile: ProfileCardData) => void;
  onSendInterest?: (profile: ProfileCardData) => void;
  onToggleShortlist?: (profile: ProfileCardData) => void;
  /**
   * Disables "Send Interest" and shows "Interest Sent".
   * Defaults to whether `profile.interest` exists.
   */
  interestSent?: boolean;
  /** Shows a spinner in "Send Interest". */
  sendingInterest?: boolean;
  /** Height of the photo area. Defaults to 240, or 150 when compact. */
  mediaHeight?: number;
  /** Narrow layout for grids (two cards per row): smaller text, stacked buttons. */
  compact?: boolean;
};

/** heightKey 1 = 4ft, one inch per step → e.g. 19 → 5'6". */
export function formatHeight(heightKey: string | null) {
  const key = Number(heightKey);
  if (!heightKey || !Number.isFinite(key) || key < 1) return null;
  const totalInches = key - 1 + 48;
  return `${Math.floor(totalInches / 12)}'${totalInches % 12}"`;
}

export function getInitials(profile: ProfileCardData) {
  const first = profile.firstName.trim()[0] ?? "";
  const last = profile.lastNameInitial.trim()[0] ?? "";
  return `${first}${last}`.toUpperCase();
}

function ProfileCardComponent({
  profile,
  onViewProfile,
  onSendInterest,
  onToggleShortlist,
  interestSent: interestSentProp,
  sendingInterest = false,
  mediaHeight,
  compact = false,
}: ProfileCardProps) {
  const name = `${profile.firstName} ${profile.lastNameInitial}`.trim();
  const ageHeight = [
    profile.age ? `${profile.age} yrs` : null,
    formatHeight(profile.heightKey),
  ]
    .filter(Boolean)
    .join(" · ");
  const work = [profile.occupation, profile.company]
    .filter(Boolean)
    .join(" at ");
  const location = [profile.city, profile.state].filter(Boolean).join(", ");
  const interestSent = interestSentProp ?? Boolean(profile.interest);
  const interestLabel =
    profile.interest?.direction === "RECEIVED"
      ? "Interest Received"
      : "Interest Sent";
  const interestDisabled = interestSent || sendingInterest;
  const photoUri = profile.photo ? fileUrl(profile.photo) : null;
  const buttonHeight = compact ? 38 : 46;
  const buttonText = compact ? "text-xs" : "text-sm";

  return (
    <View
      className={`overflow-hidden bg-surface ${
        compact ? "rounded-2xl" : "rounded-3xl"
      }`}
      style={{ boxShadow: "0 8px 24px rgba(17, 24, 39, 0.08)" }}
    >
      {/* Photo / initials */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`View ${name}'s profile`}
        onPress={() => onViewProfile?.(profile)}
        style={{ height: mediaHeight ?? (compact ? 150 : 240) }}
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
            <Text
              className="font-poppins-bold text-white"
              style={
                compact
                  ? { fontSize: 44, lineHeight: 52 }
                  : { fontSize: 72, lineHeight: 84 }
              }
            >
              {getInitials(profile)}
            </Text>
          </LinearGradient>
        )}

        {profile.isVerified ? (
          <View
            className={`absolute flex-row items-center gap-1 rounded-full bg-surface ${
              compact ? "left-2 top-2 px-2 py-0.5" : "left-3 top-3 px-2.5 py-1"
            }`}
          >
            <BadgeCheck
              size={14}
              color={colors.surface}
              fill={colors.success.icon}
            />
            <Text
              className={`font-poppins-semibold text-success-text ${
                compact ? "text-[10px]" : "text-xs"
              }`}
            >
              Verified
            </Text>
          </View>
        ) : null}

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            profile.shortlisted ? "Remove from shortlist" : "Add to shortlist"
          }
          accessibilityState={{ selected: profile.shortlisted }}
          hitSlop={8}
          onPress={() => onToggleShortlist?.(profile)}
          className={`absolute items-center justify-center rounded-full bg-surface/90 active:opacity-70 ${
            compact ? "right-2 top-2 h-8 w-8" : "right-3 top-3 h-9 w-9"
          }`}
        >
          <Heart
            size={compact ? 16 : 18}
            color={profile.shortlisted ? colors.primary.DEFAULT : colors.ink.label}
            fill={profile.shortlisted ? colors.primary.DEFAULT : "transparent"}
          />
        </Pressable>
      </Pressable>

      {/* Details */}
      <View className={compact ? "gap-1 p-3" : "gap-1.5 p-4"}>
        <Text
          className={`font-poppins-bold text-ink ${
            compact ? "text-base" : "text-lg"
          }`}
          numberOfLines={1}
        >
          {name}
        </Text>
        <Text className="font-poppins-semibold text-xs uppercase text-primary">
          {profile.memberCode}
        </Text>

        {ageHeight ? (
          <Text className={`font-poppins text-ink-muted ${
              compact ? "text-xs" : "text-sm"
            }`}
          >
            {ageHeight}
          </Text>
        ) : null}

        {work ? (
          <View className="flex-row items-center gap-2">
            <BriefcaseBusiness size={compact ? 14 : 16} color={colors.ink.muted} />
            <Text
              className={`flex-1 font-poppins text-ink-muted ${
                compact ? "text-xs" : "text-sm"
              }`}
              numberOfLines={1}
            >
              {work}
            </Text>
          </View>
        ) : null}

        {location ? (
          <View className="flex-row items-center gap-2">
            <MapPin size={compact ? 14 : 16} color={colors.ink.muted} />
            <Text
              className={`flex-1 font-poppins text-ink-muted ${
                compact ? "text-xs" : "text-sm"
              }`}
              numberOfLines={1}
            >
              {location}
            </Text>
          </View>
        ) : null}

        {/* Actions */}
        <View className={compact ? "mt-2 gap-2" : "mt-3 flex-row gap-3"}>
          <Pressable
            accessibilityRole="button"
            onPress={() => onViewProfile?.(profile)}
            className={`items-center justify-center rounded-full border-2 border-primary/50 active:bg-primary-tint ${
              compact ? "" : "flex-1"
            }`}
            style={{ minHeight: buttonHeight }}
          >
            <Text className={`font-poppins-semibold text-primary ${buttonText}`}>
              View Profile
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityState={{
              disabled: interestDisabled,
              busy: sendingInterest,
            }}
            disabled={interestDisabled}
            onPress={() => onSendInterest?.(profile)}
            className={`overflow-hidden rounded-full active:opacity-80 ${
              compact ? "" : "flex-1"
            }`}
            style={
              interestSent
                ? undefined
                : { boxShadow: "0 4px 14px rgba(133, 0, 31, 0.3)" }
            }
          >
            <LinearGradient
              colors={
                interestSent
                  ? [colors.line.strong, colors.line.strong]
                  : primaryGradient
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                minHeight: buttonHeight,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {sendingInterest ? (
                <ActivityIndicator color={colors.surface} />
              ) : (
                <Text
                  className={`font-poppins-semibold ${buttonText} ${
                    interestSent ? "text-ink-label" : "text-white"
                  }`}
                >
                  {interestSent ? interestLabel : "Send Interest"}
                </Text>
              )}
            </LinearGradient>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export const ProfileCard = memo(ProfileCardComponent);
