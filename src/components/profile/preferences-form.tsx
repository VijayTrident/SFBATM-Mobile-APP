import CircleCheck from "lucide-react-native/icons/circle-check";
import { useState } from "react";
import { Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FormError } from "@/components/ui/form-error";
import { SelectField } from "@/components/ui/select-field";
import { TextField } from "@/components/ui/text-field";
import { PREFERRED_HEIGHT_OPTIONS } from "@/constants/profile-options";
import { colors } from "@/constants/theme";
import { useUpdatePreferencesMutation } from "@/services/profile-api";
import type { OwnProfile, UpdatePreferencesRequest } from "@/types/profile";
import { getApiErrorMessage } from "@/utils/api-error";
import { allowNumbersOnly } from "@/utils/validation";

type PreferencesFormProps = {
  profile: OwnProfile;
};

const AGE_WINDOW_YEARS = 10;

const ageFromDob = (dob: string | null) => {
  if (!dob) return null;
  const born = new Date(dob);
  if (Number.isNaN(born.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - born.getFullYear();
  const monthDiff = today.getMonth() - born.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < born.getDate())) {
    age -= 1;
  }
  return age >= 0 ? age : null;
};

const toText = (value: number | null | undefined) =>
  value ? String(value) : "";
const toNumber = (value: string) => (value ? Number(value) : null);

export function PreferencesForm({ profile }: PreferencesFormProps) {
  const preference = profile.preference;
  const ownAge = profile.age ?? ageFromDob(profile.dob);

  const [ageMin, setAgeMin] = useState(toText(preference?.ageMin ?? ownAge));
  const [ageMax, setAgeMax] = useState(
    toText(preference?.ageMax ?? (ownAge ? ownAge + AGE_WINDOW_YEARS : null)),
  );
  const [heightMinCm, setHeightMinCm] = useState(
    toText(preference?.heightMinCm),
  );
  const [heightMaxCm, setHeightMaxCm] = useState(
    toText(preference?.heightMaxCm),
  );
  const [salaryMin, setSalaryMin] = useState(toText(preference?.salaryMin));
  const [locations, setLocations] = useState(
    preference?.locations?.join(", ") ?? "",
  );
  const [relocationOk, setRelocationOk] = useState(
    preference?.relocationOk ?? true,
  );

  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState(false);

  const [updatePreferences, { isLoading, error }] =
    useUpdatePreferencesMutation();
  const serverError = error ? getApiErrorMessage(error) : undefined;

  const ageError =
    submitted && ageMin && ageMax && Number(ageMin) > Number(ageMax)
      ? "Max age must be at least the min age"
      : undefined;
  const heightError =
    submitted &&
    heightMinCm &&
    heightMaxCm &&
    Number(heightMinCm) > Number(heightMaxCm)
      ? "Max height must be at least the min height"
      : undefined;

  const handleSubmit = async () => {
    setSubmitted(true);
    setSaved(false);
    if (isLoading) return;

    const invalid =
      (ageMin && ageMax && Number(ageMin) > Number(ageMax)) ||
      (heightMinCm && heightMaxCm && Number(heightMinCm) > Number(heightMaxCm));
    if (invalid) return;

    const payload: UpdatePreferencesRequest = {
      ageMin: toNumber(ageMin),
      ageMax: toNumber(ageMax),
      heightMinCm: toNumber(heightMinCm),
      heightMaxCm: toNumber(heightMaxCm),
      salaryMin: toNumber(salaryMin),
      locations: locations
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      relocationOk,
    };

    try {
      await updatePreferences(payload).unwrap();
      setSaved(true);
    } catch {
      // Shown through `serverError`.
    }
  };

  return (
    <View className="gap-4">
      <View className="flex-row items-start gap-3">
        <TextField
          label="Preferred Age Min"
          placeholder="Min"
          value={ageMin}
          onChangeText={(value) => setAgeMin(allowNumbersOnly(value))}
          error={ageError}
          keyboardType="number-pad"
          maxLength={3}
          containerClassName="flex-1"
        />
        <TextField
          label="Preferred Age Max"
          placeholder="Max"
          value={ageMax}
          onChangeText={(value) => setAgeMax(allowNumbersOnly(value))}
          keyboardType="number-pad"
          maxLength={3}
          containerClassName="flex-1"
        />
      </View>

      <SelectField
        label="Preferred Height Min"
        placeholder="No minimum"
        options={PREFERRED_HEIGHT_OPTIONS}
        value={heightMinCm}
        onChange={setHeightMinCm}
        error={heightError}
        search
        searchPlaceholder="Search, e.g. 5ft 4in"
      />

      <SelectField
        label="Preferred Height Max"
        placeholder="No maximum"
        options={PREFERRED_HEIGHT_OPTIONS}
        value={heightMaxCm}
        onChange={setHeightMaxCm}
        search
        searchPlaceholder="Search, e.g. 6ft"
      />

      <TextField
        label="Minimum Salary (USD)"
        placeholder="Minimum Salary"
        value={salaryMin}
        onChangeText={(value) => setSalaryMin(allowNumbersOnly(value))}
        keyboardType="number-pad"
      />

      <TextField
        label="Preferred Locations (comma-separated)"
        placeholder="CA, NY"
        value={locations}
        onChangeText={setLocations}
        autoCorrect={false}
      />

      <Checkbox
        label="Open to a partner who may need to relocate"
        checked={relocationOk}
        onChange={setRelocationOk}
      />

      <FormError message={serverError} />

      {saved ? (
        <View
          accessibilityLiveRegion="polite"
          className="flex-row items-center gap-2 rounded-xl bg-success-bg px-4 py-3"
        >
          <CircleCheck size={18} color={colors.success.icon} />
          <Text className="font-poppins text-sm text-success-text">
            Preferences updated.
          </Text>
        </View>
      ) : null}

      <Button label="Save Changes" onPress={handleSubmit} loading={isLoading} />
    </View>
  );
}
