import CircleCheck from "lucide-react-native/icons/circle-check";
import { useState } from "react";
import { Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";
import { TextField } from "@/components/ui/text-field";
import { EDUCATION_OPTIONS } from "@/constants/profile-options";
import { colors } from "@/constants/theme";
import { useUpdateProfessionalMutation } from "@/services/profile-api";
import type { OwnProfile, UpdateProfessionalRequest } from "@/types/profile";
import { getApiErrorBody, getApiErrorMessage } from "@/utils/api-error";
import { allowNumbersOnly, validateErrors } from "@/utils/validation";
import { SelectField } from "../ui/select-field";

type ProfessionalProps = {
  profile: OwnProfile;
};

type FieldName = keyof UpdateProfessionalRequest;

const isPreset = (value: string | null | undefined) =>
  !!value &&
  value !== "Other" &&
  EDUCATION_OPTIONS.some((o) => o.value === value);

export function Professional({ profile }: ProfessionalProps) {
  const savedEducation = profile?.education ?? "";

  const [education, setEducation] = useState(
    savedEducation && !isPreset(savedEducation) ? "Other" : savedEducation,
  );
  const [educationOther, setEducationOther] = useState(
    savedEducation && !isPreset(savedEducation) ? savedEducation : "",
  );

  const [occupation, setOccupation] = useState(profile?.occupation ?? "");
  const [salaryUsd, setSalaryUsd] = useState(
    profile?.salaryUsd == null ? "" : String(profile.salaryUsd),
  );
  const [companyName, setCompanyName] = useState(profile?.company ?? "");

  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState(false);

  const [updateProfessional, { isLoading, error }] =
    useUpdateProfessionalMutation();

  const serverFieldErrors = Object.fromEntries(
    (getApiErrorBody(error)?.details ?? []).map((d) => [d.field, d.message]),
  ) as Partial<Record<FieldName, string>>;

  const hasFieldErrors = Object.keys(serverFieldErrors).length > 0;

  const serverError =
    error && !hasFieldErrors ? getApiErrorMessage(error) : undefined;

  const errors: Partial<Record<FieldName, string>> = {
    education: validateErrors(submitted, education.trim(), "Education"),
    company: validateErrors(submitted, companyName.trim(), "Company Name"),
    occupation: validateErrors(submitted, occupation.trim(), "Occupation"),
  };

  const errorFor = (field: FieldName) =>
    errors[field] ?? serverFieldErrors[field];

  const handleSubmit = async () => {
    setSubmitted(true);
    setSaved(false);
    if (isLoading) return;

    // The error values above lag one render behind `submitted`, so check the inputs directly.
    const invalid =
      !education.trim() ||
      (education === "Other" && !educationOther.trim()) ||
      !occupation.trim() ||
      companyName.length === 0;
    if (invalid) return;

    const payload: UpdateProfessionalRequest = {
      occupation: occupation.trim(),
      salaryUsd: salaryUsd ? Number(salaryUsd) : null,
      company: companyName.trim(),
      // Send what was picked now, not the value loaded with the screen. The backend has
      education: education === "Other" ? educationOther.trim() : education,
    };

    try {
      await updateProfessional(payload).unwrap();
      setSaved(true);
    } catch {
      // Shown through `serverError` / the field errors.
    }
  };

  return (
    <View className="gap-4">
      {/* Professional Details */}
      <SelectField
        label="Education"
        isRequired
        placeholder="Select education"
        options={EDUCATION_OPTIONS}
        value={education}
        onChange={setEducation}
        error={errorFor("education")}
        search
        searchPlaceholder="Search education"
      />

      {education === "Other" ? (
        <TextField
          label="Other Education"
          isRequired
          placeholder="Please specify your education"
          value={educationOther ?? ""}
          onChangeText={setEducationOther}
        />
      ) : null}

      <TextField
        label="Occupation"
        isRequired
        placeholder="Occupation"
        value={occupation}
        onChangeText={setOccupation}
        error={errorFor("occupation")}
        autoCapitalize="words"
      />

      <TextField
        label="Company Name"
        placeholder="Company Name"
        value={companyName}
        onChangeText={setCompanyName}
        error={errorFor("company")}
        autoCapitalize="words"
      />

      <TextField
        label="Annual Income (USD)"
        placeholder="Annual Income"
        value={salaryUsd ? String(salaryUsd) : ""}
        onChangeText={(value) => setSalaryUsd(allowNumbersOnly(value))}
        error={errorFor("salaryUsd")}
        autoCapitalize="words"
        autoCorrect={false}
      />

      <FormError message={serverError} />

      {saved ? (
        <View
          accessibilityLiveRegion="polite"
          className="flex-row items-center gap-2 rounded-xl bg-success-bg px-4 py-3"
        >
          <CircleCheck size={18} color={colors.success.icon} />
          <Text className="font-poppins text-sm text-success-text">
            Professional details updated.
          </Text>
        </View>
      ) : null}

      <Button label="Save Changes" onPress={handleSubmit} loading={isLoading} />
    </View>
  );
}
