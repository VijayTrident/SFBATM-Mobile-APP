import CircleCheck from "lucide-react-native/icons/circle-check";
import { useState } from "react";
import { Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";
import { TextField } from "@/components/ui/text-field";
import { colors } from "@/constants/theme";
import { useUpdateLookingForMutation } from "@/services/profile-api";
import type { OwnProfile } from "@/types/profile";
import { getApiErrorMessage } from "@/utils/api-error";

type LookingForFormProps = {
  profile: OwnProfile;
};

export function LookingForForm({ profile }: LookingForFormProps) {
  const [lookingFor, setLookingFor] = useState(profile.lookingFor ?? "");
  const [saved, setSaved] = useState(false);

  const [updateLookingFor, { isLoading, error }] =
    useUpdateLookingForMutation();
  const serverError = error ? getApiErrorMessage(error) : undefined;

  const handleSubmit = async () => {
    setSaved(false);
    if (isLoading) return;

    try {
      await updateLookingFor({ lookingFor: lookingFor.trim() }).unwrap();
      setSaved(true);
    } catch {
      // Shown through `serverError`.
    }
  };

  return (
    <View className="gap-4">
      <TextField
        label="What are you looking for in a partner?"
        placeholder="Describe the qualities and preferences you're looking for…"
        value={lookingFor}
        onChangeText={setLookingFor}
        multiline
        maxLength={1000}
        style={{ height: 160, paddingTop: 12, textAlignVertical: "top" }}
      />

      <FormError message={serverError} />

      {saved ? (
        <View
          accessibilityLiveRegion="polite"
          className="flex-row items-center gap-2 rounded-xl bg-success-bg px-4 py-3"
        >
          <CircleCheck size={18} color={colors.success.icon} />
          <Text className="font-poppins text-sm text-success-text">
            Updated.
          </Text>
        </View>
      ) : null}

      <Button label="Save Changes" onPress={handleSubmit} loading={isLoading} />
    </View>
  );
}
