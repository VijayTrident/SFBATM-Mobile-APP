import type { ReactNode } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { LogoutButton } from "@/components/account/logout-button";
import { useGetMyContactQuery } from "@/services/profile-api";
import { selectCurrentUser } from "@/store/auth-slice";
import { useAppSelector } from "@/store/hooks";

const ROLE_LABELS = { USER: "Member", SUPER_ADMIN: "Super Admin" } as const;

export function AccountScreen({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  const user = useAppSelector(selectCurrentUser);
  const { data: contact } = useGetMyContactQuery(undefined, { skip: !user });
  const insets = useSafeAreaInsets();
  const initials =
    `${user?.firstName?.[0] ?? ""}${user?.lastName?.[0] ?? ""}`.toUpperCase();
  console.log("contact", { contact, user });

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="gap-6 px-4 pb-8"
      contentContainerStyle={{ paddingTop: insets.top + 16 }}
    >
      <Text className="font-poppins-bold text-2xl text-ink">{title}</Text>

      {user ? (
        <View className="flex-row items-center gap-4 rounded-2xl bg-surface p-4">
          <View className="h-14 w-14 items-center justify-center rounded-full bg-primary-tint">
            <Text className="font-poppins-semibold text-lg text-primary">
              {initials}
            </Text>
          </View>
          <View className="flex-1 gap-0.5">
            <Text className="font-poppins-semibold text-base text-ink">
              {user.firstName} {user.lastName}
            </Text>
            {contact?.email ? (
              <Text
                className="font-poppins text-sm text-ink-muted"
                numberOfLines={1}
              >
                {contact.email}
              </Text>
            ) : null}
            <Text className="font-poppins text-xs text-ink-muted">
              {ROLE_LABELS[user.role] ?? user.role}
              {user.memberCode ? ` · ${user.memberCode}` : ""}
            </Text>
          </View>
        </View>
      ) : null}

      {children}

      <LogoutButton />
    </ScrollView>
  );
}
