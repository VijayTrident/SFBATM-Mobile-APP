import CircleCheck from "lucide-react-native/icons/circle-check";
import { useState } from "react";
import { Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";
import { SelectField } from "@/components/ui/select-field";
import { TextField } from "@/components/ui/text-field";
import { FAMILY_TYPES } from "@/constants/profile-options";
import { colors } from "@/constants/theme";
import { useUpdateFamilyMutation } from "@/services/profile-api";
import type { MyContact } from "@/types/auth";
import type { OwnProfile, UpdateFamilyRequest } from "@/types/profile";
import { getApiErrorBody, getApiErrorMessage } from "@/utils/api-error";
import {
  allowNumbersOnly,
  validateEmail,
  validateErrors,
} from "@/utils/validation";

type FamilyFormProps = {
  profile: OwnProfile;
  /** The parents' real phone numbers and emails; the profile only has masked ones. */
  contact: MyContact["family"] | undefined;
};

type FieldName = keyof UpdateFamilyRequest;

/** Same rule as the backend's phoneSchema: parents' numbers have no country code, so exactly 10 digits. */
const validateParentPhone = (
  submitted: boolean,
  value: string,
  label: string,
) => {
  if (!submitted) return undefined;
  if (!value) return `${label} is required`;
  if (value.length !== 10)
    return `Enter a valid 10-digit ${label.toLowerCase()}`;
};

/** Optional, but must be a real address when given. */
const validateOptionalEmail = (submitted: boolean, value: string) =>
  submitted && value.trim() ? validateEmail(value) : undefined;

/** Family Information on My Profile. Mirrors the web app's FamilyForm. */
export function FamilyForm({ profile, contact }: FamilyFormProps) {
  const family = profile.family;

  const [fatherName, setFatherName] = useState(family?.fatherName ?? "");
  const [fatherOccupation, setFatherOccupation] = useState(
    family?.fatherOccupation ?? "",
  );
  const [fatherPhone, setFatherPhone] = useState(contact?.fatherPhone ?? "");
  const [fatherEmail, setFatherEmail] = useState(contact?.fatherEmail ?? "");
  const [motherName, setMotherName] = useState(family?.motherName ?? "");
  const [motherOccupation, setMotherOccupation] = useState(
    family?.motherOccupation ?? "",
  );
  const [motherPhone, setMotherPhone] = useState(contact?.motherPhone ?? "");
  const [motherEmail, setMotherEmail] = useState(contact?.motherEmail ?? "");
  const [siblings, setSiblings] = useState(
    family?.siblings == null ? "" : String(family.siblings),
  );
  const [familyType, setFamilyType] = useState(family?.familyType ?? "");

  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState(false);

  const [updateFamily, { isLoading, error }] = useUpdateFamilyMutation();

  const serverFieldErrors = Object.fromEntries(
    (getApiErrorBody(error)?.details ?? []).map((d) => [d.field, d.message]),
  ) as Partial<Record<FieldName, string>>;
  const hasFieldErrors = Object.keys(serverFieldErrors).length > 0;
  const serverError =
    error && !hasFieldErrors ? getApiErrorMessage(error) : undefined;

  // Errors appear after the first attempt, then update as the user types.
  const errors: Partial<Record<FieldName, string>> = {
    fatherName: validateErrors(submitted, fatherName.trim(), "Father's Name"),
    fatherOccupation: validateErrors(
      submitted,
      fatherOccupation.trim(),
      "Father's Occupation",
    ),
    fatherPhone: validateParentPhone(
      submitted,
      fatherPhone,
      "Father's Phone Number",
    ),
    fatherEmail: validateOptionalEmail(submitted, fatherEmail),
    motherName: validateErrors(submitted, motherName.trim(), "Mother's Name"),
    motherOccupation: validateErrors(
      submitted,
      motherOccupation.trim(),
      "Mother's Occupation",
    ),
    motherPhone: validateParentPhone(
      submitted,
      motherPhone,
      "Mother's Phone Number",
    ),
    motherEmail: validateOptionalEmail(submitted, motherEmail),
  };
  const errorFor = (field: FieldName) =>
    errors[field] ?? serverFieldErrors[field];

  const handleSubmit = async () => {
    setSubmitted(true);
    setSaved(false);
    if (isLoading) return;

    // The error values above lag one render behind `submitted`, so check the inputs directly.
    const invalid =
      !fatherName.trim() ||
      !fatherOccupation.trim() ||
      fatherPhone.length !== 10 ||
      validateOptionalEmail(true, fatherEmail) ||
      !motherName.trim() ||
      !motherOccupation.trim() ||
      motherPhone.length !== 10 ||
      validateOptionalEmail(true, motherEmail);
    if (invalid) return;

    const payload: UpdateFamilyRequest = {
      fatherName: fatherName.trim(),
      fatherOccupation: fatherOccupation.trim(),
      fatherPhone,
      fatherEmail: fatherEmail.trim(),
      motherName: motherName.trim(),
      motherOccupation: motherOccupation.trim(),
      motherPhone,
      motherEmail: motherEmail.trim(),
      siblings: siblings ? Number(siblings) : null,
      familyType: familyType || null,
    };

    try {
      await updateFamily(payload).unwrap();
      setSaved(true);
    } catch {
      // Shown through `serverError` / the field errors.
    }
  };

  return (
    <View className="gap-4">
      {/* Father's details, then mother's, so each parent reads as one block (as on the web). */}
      <TextField
        label="Father's Name"
        isRequired
        placeholder="Father's Name"
        value={fatherName}
        onChangeText={setFatherName}
        error={errorFor("fatherName")}
        autoCapitalize="words"
        autoCorrect={false}
      />
      <TextField
        label="Father's Occupation"
        isRequired
        placeholder="Father's Occupation"
        value={fatherOccupation}
        onChangeText={setFatherOccupation}
        error={errorFor("fatherOccupation")}
        autoCapitalize="words"
      />
      <TextField
        label="Father's Phone Number"
        isRequired
        placeholder="10-digit number"
        value={fatherPhone}
        onChangeText={(value) => setFatherPhone(allowNumbersOnly(value))}
        error={errorFor("fatherPhone")}
        keyboardType="phone-pad"
        maxLength={10}
      />
      <TextField
        label="Father's Email"
        placeholder="Example@email.com"
        value={fatherEmail}
        onChangeText={setFatherEmail}
        error={errorFor("fatherEmail")}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />

      <View className="my-1 h-px bg-line" />

      <TextField
        label="Mother's Name"
        isRequired
        placeholder="Mother's Name"
        value={motherName}
        onChangeText={setMotherName}
        error={errorFor("motherName")}
        autoCapitalize="words"
        autoCorrect={false}
      />
      <TextField
        label="Mother's Occupation"
        isRequired
        placeholder="Mother's Occupation"
        value={motherOccupation}
        onChangeText={setMotherOccupation}
        error={errorFor("motherOccupation")}
        autoCapitalize="words"
      />
      <TextField
        label="Mother's Phone Number"
        isRequired
        placeholder="10-digit number"
        value={motherPhone}
        onChangeText={(value) => setMotherPhone(allowNumbersOnly(value))}
        error={errorFor("motherPhone")}
        keyboardType="phone-pad"
        maxLength={10}
      />
      <TextField
        label="Mother's Email"
        placeholder="Example@email.com"
        value={motherEmail}
        onChangeText={setMotherEmail}
        error={errorFor("motherEmail")}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />

      <View className="my-1 h-px bg-line" />

      <TextField
        label="Number of Siblings"
        placeholder="Number of Siblings"
        value={siblings}
        onChangeText={(value) => setSiblings(allowNumbersOnly(value))}
        error={errorFor("siblings")}
        keyboardType="number-pad"
        maxLength={2}
      />
      <SelectField
        label="Family Type"
        placeholder="Select family type"
        options={FAMILY_TYPES}
        value={familyType}
        onChange={setFamilyType}
        error={errorFor("familyType")}
      />

      <FormError message={serverError} />

      {saved ? (
        <View
          accessibilityLiveRegion="polite"
          className="flex-row items-center gap-2 rounded-xl bg-success-bg px-4 py-3"
        >
          <CircleCheck size={18} color={colors.success.icon} />
          <Text className="font-poppins text-sm text-success-text">
            Family details updated.
          </Text>
        </View>
      ) : null}

      <Button label="Save Changes" onPress={handleSubmit} loading={isLoading} />
    </View>
  );
}
