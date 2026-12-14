import CircleCheck from "lucide-react-native/icons/circle-check";
import { useState } from "react";
import { Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";
import { SelectField } from "@/components/ui/select-field";
import { TextField } from "@/components/ui/text-field";
import {
  COUNTRIES,
  DEFAULT_RESIDENT_COUNTRY,
  statesOf,
  withSaved,
} from "@/constants/countries";
import {
  CITIZENSHIP_STATUSES,
  RELOCATION_OPTIONS,
} from "@/constants/profile-options";
import { colors } from "@/constants/theme";
import { useUpdateLocationMutation } from "@/services/profile-api";
import type { OwnProfile, UpdateLocationRequest } from "@/types/profile";
import { getApiErrorBody, getApiErrorMessage } from "@/utils/api-error";
import { validateErrors } from "@/utils/validation";

type LocationFormProps = {
  profile: OwnProfile;
};

type FieldName = keyof UpdateLocationRequest;

const COUNTRY_NAMES = COUNTRIES.map((c) => c.name);

/** Location on My Profile. Mirrors the web app's LocationForm. */
export function LocationForm({ profile }: LocationFormProps) {
  const savedCountry = profile.country || DEFAULT_RESIDENT_COUNTRY;

  const [country, setCountry] = useState(savedCountry);
  const [state, setState] = useState(profile.state ?? "");
  const [city, setCity] = useState(profile.city ?? "");
  const [citizenshipStatus, setCitizenshipStatus] = useState(
    profile.citizenshipStatus ?? "",
  );
  const [relocation, setRelocation] = useState(profile.relocation ?? "");

  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState(false);

  const [updateLocation, { isLoading, error }] = useUpdateLocationMutation();

  const countryOptions = withSaved(COUNTRY_NAMES, savedCountry);
  // A saved state only stays on offer while its saved country is selected.
  const stateOptions = withSaved(
    statesOf(country),
    country === profile.country ? profile.state : null,
  );
  // Some (mostly small) countries have no states in the dataset: the state is typed, and optional.
  const freeTextState = stateOptions.length === 0;

  const serverFieldErrors = Object.fromEntries(
    (getApiErrorBody(error)?.details ?? []).map((d) => [d.field, d.message]),
  ) as Partial<Record<FieldName, string>>;
  const hasFieldErrors = Object.keys(serverFieldErrors).length > 0;
  const serverError =
    error && !hasFieldErrors ? getApiErrorMessage(error) : undefined;

  // Errors appear after the first attempt, then update as the user types.
  const errors: Partial<Record<FieldName, string>> = {
    country: validateErrors(submitted, country, "Resident Country"),
    state: freeTextState
      ? undefined
      : validateErrors(submitted, state, "Resident State"),
    city: validateErrors(submitted, city.trim(), "City"),
    citizenshipStatus: validateErrors(
      submitted,
      citizenshipStatus,
      "Citizenship",
    ),
  };
  const errorFor = (field: FieldName) =>
    errors[field] ?? serverFieldErrors[field];

  const handleCountryChange = (next: string) => {
    setCountry(next);
    // States differ per country: clear the old one so it can't be saved by mistake.
    setState(next === profile.country ? (profile.state ?? "") : "");
  };

  const handleSubmit = async () => {
    setSubmitted(true);
    setSaved(false);
    if (isLoading) return;

    // The error values above lag one render behind `submitted`, so check the inputs directly.
    const invalid =
      !country ||
      (!freeTextState && !state) ||
      !city.trim() ||
      !citizenshipStatus;
    if (invalid) return;

    const payload: UpdateLocationRequest = {
      country,
      state: state.trim(),
      city: city.trim(),
      citizenshipStatus,
      relocation: relocation || null,
    };

    try {
      await updateLocation(payload).unwrap();
      setSaved(true);
    } catch {
      // Shown through `serverError` / the field errors.
    }
  };

  return (
    <View className="gap-4">
      <SelectField
        label="Your Resident Country"
        isRequired
        placeholder="Select country"
        options={countryOptions}
        value={country}
        onChange={handleCountryChange}
        error={errorFor("country")}
        search
        searchPlaceholder="Search country"
      />

      {freeTextState ? (
        <TextField
          label="State / Province / Region"
          placeholder="State / Province / Region"
          value={state}
          onChangeText={setState}
          error={errorFor("state")}
          autoCapitalize="words"
        />
      ) : (
        <SelectField
          label="Your Resident State"
          isRequired
          placeholder="Select state"
          options={stateOptions}
          value={state}
          onChange={setState}
          error={errorFor("state")}
          search
          searchPlaceholder="Search state"
        />
      )}

      <TextField
        label="Your City"
        isRequired
        placeholder="City"
        value={city}
        onChangeText={setCity}
        error={errorFor("city")}
        autoCapitalize="words"
        autoCorrect={false}
        textContentType="addressCity"
      />

      <SelectField
        label="Your Citizenship"
        isRequired
        placeholder="Select citizenship"
        options={CITIZENSHIP_STATUSES}
        value={citizenshipStatus}
        onChange={setCitizenshipStatus}
        error={errorFor("citizenshipStatus")}
      />

      <SelectField
        label="Relocation"
        placeholder="Select relocation"
        options={RELOCATION_OPTIONS}
        value={relocation}
        onChange={setRelocation}
        error={errorFor("relocation")}
      />

      <FormError message={serverError} />

      {saved ? (
        <View
          accessibilityLiveRegion="polite"
          className="flex-row items-center gap-2 rounded-xl bg-success-bg px-4 py-3"
        >
          <CircleCheck size={18} color={colors.success.icon} />
          <Text className="font-poppins text-sm text-success-text">
            Location updated.
          </Text>
        </View>
      ) : null}

      <Button label="Save Changes" onPress={handleSubmit} loading={isLoading} />
    </View>
  );
}
