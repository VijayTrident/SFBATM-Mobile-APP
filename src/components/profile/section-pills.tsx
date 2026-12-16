import { Pressable, ScrollView, Text } from "react-native";

import type { ProfileSection } from "@/components/profile/sections";
import { colors } from "@/constants/theme";

type SectionPillsProps = {
  sections: ProfileSection[];
  activeKey: string;
  onChange: (key: string) => void;
};

export function SectionPills({
  sections,
  activeKey,
  onChange,
}: Readonly<SectionPillsProps>) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="border-b border-line bg-background"
      contentContainerStyle={{
        gap: 8,
        paddingHorizontal: 16,
        paddingVertical: 12,
      }}
      accessibilityRole="tablist"
    >
      {sections.map(({ key, label, icon: Icon }) => {
        const selected = key === activeKey;
        return (
          <Pressable
            key={key}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onChange(key)}
            className={`h-9 flex-row items-center gap-1.5 rounded-full border px-4 active:opacity-70 ${
              selected
                ? "border-primary bg-primary"
                : "border-line-strong bg-surface"
            }`}
          >
            <Icon size={15} color={selected ? "#FFFFFF" : colors.ink.muted} />
            <Text
              className={
                selected
                  ? "font-poppins-semibold text-[13px] text-white"
                  : "font-poppins-medium text-[13px] text-ink-label"
              }
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
