import { StatusBar } from "expo-status-bar";
import type { ReactNode } from "react";
import { KeyboardAvoidingView, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BrandHeader } from "@/components/brand/brand-header";

type AuthLayoutProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

/** Brand header with an overlapping card. Shared by all auth screens. */
export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
      <StatusBar style="light" />
      <ScrollView
        className="flex-1 bg-background"
        bounces={false}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          paddingBottom: insets.bottom + 24,
        }}
      >
        <BrandHeader />
        <View className="-mt-12 w-full max-w-md self-center px-4">
          <View
            className="rounded-2xl border border-line bg-surface p-6"
            style={{ boxShadow: "0 8px 24px rgba(17, 24, 39, 0.08)" }}
          >
            <Text
              accessibilityRole="header"
              className="text-center font-poppins-bold text-2xl text-ink"
            >
              {title}
            </Text>
            <Text className="mb-6 mt-1 text-center font-poppins text-sm text-ink-muted">
              {subtitle}
            </Text>
            {children}
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
