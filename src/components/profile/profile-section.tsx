import { LinearGradient } from "expo-linear-gradient";
import type { LucideIcon } from "lucide-react-native";
import type { ReactNode } from "react";
import { Text, View } from "react-native";

import { primaryGradient } from "@/constants/theme";

type ProfileSectionProps = {
  title: string;
  icon: LucideIcon;
  children: ReactNode;
};

export function ProfileSection({
  title,
  icon: Icon,
  children,
}: ProfileSectionProps) {
  return (
    <View
      className="overflow-hidden rounded-2xl border border-line bg-surface"
      style={{ boxShadow: "0 8px 24px rgba(17, 24, 39, 0.08)" }}
    >
      <LinearGradient
        colors={primaryGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
          paddingHorizontal: 16,
          paddingVertical: 12,
        }}
      >
        <View
          className="h-8 w-8 items-center justify-center rounded-full"
          style={{ backgroundColor: "rgba(255, 255, 255, 0.15)" }}
        >
          <Icon size={16} color="#FFFFFF" />
        </View>
        <Text
          accessibilityRole="header"
          className="font-poppins-semibold text-[15px] text-white"
        >
          {title}
        </Text>
      </LinearGradient>
      <View className="p-4">{children}</View>
    </View>
  );
}
