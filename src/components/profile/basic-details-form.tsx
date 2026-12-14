import CircleCheck from "lucide-react-native/icons/circle-check";
import { useState } from "react";
import { Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { DateField } from "@/components/ui/date-field";
import { FormError } from "@/components/ui/form-error";
import { SelectField } from "@/components/ui/select-field";
import { TextField } from "@/components/ui/text-field";
import {
  COUNTRY_CODE_OPTIONS,
  dialCodeFor,
  isoForDialCode,
} from "@/constants/country-codes";
import {
  COMPLEXIONS,
  HEIGHT_OPTIONS,
  MARITAL_STATUSES,
  NUMBER_OF_CHILDREN,
  WEIGHT_OPTIONS,
  YES_NO,
} from "@/constants/profile-options";
import { colors } from "@/constants/theme";
import { useUpdateBasicDetailsMutation } from "@/services/profile-api";
import type { OwnProfile, UpdateBasicDetailsRequest } from "@/types/profile";
import { getApiErrorBody, getApiErrorMessage } from "@/utils/api-error";
import { allowNumbersOnly, validateErrors } from "@/utils/validation";

// Same limits as the backend's dobSchema.
const MIN_AGE = 18;
const MAX_AGE = 100;

const yearsAgo = (years: number) => {
  const date = new Date();
  date.setFullYear(date.getFullYear() - years);
  return date;
};

type BasicDetailsFormProps = {
  profile: OwnProfile;
  phone: string;
};

type FieldName = keyof UpdateBasicDetailsRequest;

export function BasicDetailsForm({
  profile,
  phone: savedPhone,
}: BasicDetailsFormProps) {
  const [firstName, setFirstName] = useState(profile.firstName ?? "");
  const [lastName, setLastName] = useState(profile.lastName ?? "");
  const [countryIso, setCountryIso] = useState(() =>
    isoForDialCode(profile.countryCode || "+1"),
  );
  const [phone, setPhone] = useState(savedPhone);
  const [dob, setDob] = useState(profile.dob?.slice(0, 10) ?? "");
  const [heightKey, setHeightKey] = useState(
    profile.heightKey ? String(profile.heightKey) : "",
  );
  const [weightKey, setWeightKey] = useState(
    profile.weightKey ? String(profile.weightKey) : "",
  );
  const [complexion, setComplexion] = useState(profile.complexion ?? "");
  const [maritalStatus, setMaritalStatus] = useState(
    profile.maritalStatus || "Single",
  );
  const [numberOfChildren, setNumberOfChildren] = useState(
    profile.numberOfChildren || "None",
  );
  const [childrenLivingTogether, setChildrenLivingTogether] = useState(
    profile.childrenLivingTogether == null
      ? ""
      : String(profile.childrenLivingTogether),
  );
  const [aboutMe, setAboutMe] = useState(profile.aboutMe ?? "");

  const [phoneRowWidth, setPhoneRowWidth] = useState<number>();
  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState(false);

  const [updateBasicDetails, { isLoading, error }] =
    useUpdateBasicDetailsMutation();

  const serverFieldErrors = Object.fromEntries(
    (getApiErrorBody(error)?.details ?? []).map((d) => [d.field, d.message]),
  ) as Partial<Record<FieldName, string>>;

  const hasFieldErrors = Object.keys(serverFieldErrors).length > 0;
  const serverError =
    error && !hasFieldErrors ? getApiErrorMessage(error) : undefined;

  const showChildrenFields = maritalStatus !== "Single";

  // Errors appear after the first attempt, then update as the user types.
  const errors: Partial<Record<FieldName, string>> = {
    firstName: validateErrors(submitted, firstName.trim(), "First Name"),
    lastName: validateErrors(submitted, lastName.trim(), "Last Name"),
    phone: validateErrors(submitted, phone, "Phone Number"),
    dob: validateErrors(submitted, dob, "Date of Birth"),
    heightKey: validateErrors(submitted, heightKey, "Height"),
    weightKey: validateErrors(submitted, weightKey, "Weight"),
    maritalStatus: validateErrors(submitted, maritalStatus, "Marital Status"),
  };

  const errorFor = (field: FieldName) =>
    errors[field] ?? serverFieldErrors[field];

  const handleSubmit = async () => {
    setSubmitted(true);
    setSaved(false);
    if (isLoading) return;

    const invalid =
      !firstName.trim() ||
      !lastName.trim() ||
      !phone ||
      !dob ||
      !heightKey ||
      !weightKey ||
      !maritalStatus;
    if (invalid) return;

    const payload: UpdateBasicDetailsRequest = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      countryCode: dialCodeFor(countryIso),
      phone,
      dob,
      heightKey: Number(heightKey),
      weightKey: Number(weightKey),
      complexion: complexion || null,
      maritalStatus,
      numberOfChildren: showChildrenFields ? numberOfChildren : null,
      childrenLivingTogether:
        showChildrenFields && childrenLivingTogether
          ? childrenLivingTogether === "true"
          : null,
      aboutMe: aboutMe.trim(),
    };

    try {
      await updateBasicDetails(payload).unwrap();
      setSaved(true);
    } catch {
      // Shown through `serverError` / the field errors.
    }
  };

  return (
    <View className="gap-4">
      <TextField
        label="First Name"
        isRequired
        placeholder="First Name"
        value={firstName}
        onChangeText={setFirstName}
        error={errorFor("firstName")}
        autoCapitalize="words"
        autoCorrect={false}
        textContentType="givenName"
      />

      <TextField
        label="Last Name"
        isRequired
        placeholder="Last Name"
        value={lastName}
        onChangeText={setLastName}
        error={errorFor("lastName")}
        autoCapitalize="words"
        autoCorrect={false}
        textContentType="familyName"
      />

      <View
        className="flex-row items-start gap-2"
        onLayout={(event) => setPhoneRowWidth(event.nativeEvent.layout.width)}
      >
        <SelectField
          label="Code"
          options={COUNTRY_CODE_OPTIONS}
          value={countryIso}
          onChange={setCountryIso}
          optionLabel={(option) => option.name}
          search
          searchField="keywords"
          searchPlaceholder="Search country or code"
          listWidth={phoneRowWidth}
          containerClassName="w-32"
        />
        <TextField
          label="Phone Number"
          isRequired
          placeholder="Phone Number"
          value={phone}
          onChangeText={(value) => setPhone(allowNumbersOnly(value))}
          error={errorFor("phone")}
          keyboardType="phone-pad"
          autoComplete="tel"
          textContentType="telephoneNumber"
          containerClassName="flex-1"
        />
      </View>

      <DateField
        label="Date of Birth"
        isRequired
        value={dob}
        onChange={setDob}
        error={errorFor("dob")}
        minimumDate={yearsAgo(MAX_AGE)}
        maximumDate={yearsAgo(MIN_AGE)}
      />

      <SelectField
        label="Height"
        isRequired
        placeholder="Select height"
        options={HEIGHT_OPTIONS}
        value={heightKey}
        onChange={setHeightKey}
        error={errorFor("heightKey")}
        search
        searchPlaceholder="Search, e.g. 5ft 7in"
      />

      <SelectField
        label="Weight"
        isRequired
        placeholder="Select weight"
        options={WEIGHT_OPTIONS}
        value={weightKey}
        onChange={setWeightKey}
        error={errorFor("weightKey")}
        search
        searchPlaceholder="Search, e.g. 75 kg"
      />

      <SelectField
        label="Complexion"
        placeholder="Select complexion"
        options={COMPLEXIONS}
        value={complexion}
        onChange={setComplexion}
        error={errorFor("complexion")}
      />

      <SelectField
        label="Marital Status"
        isRequired
        options={MARITAL_STATUSES}
        value={maritalStatus}
        onChange={setMaritalStatus}
        error={errorFor("maritalStatus")}
      />

      {showChildrenFields ? (
        <>
          <SelectField
            label="Number of Children"
            options={NUMBER_OF_CHILDREN}
            value={numberOfChildren}
            onChange={setNumberOfChildren}
          />
          <SelectField
            label="Children Living Together?"
            options={YES_NO}
            value={childrenLivingTogether}
            onChange={setChildrenLivingTogether}
          />
        </>
      ) : null}

      <TextField
        label="About Me"
        placeholder="Tell others about yourself…"
        value={aboutMe}
        onChangeText={setAboutMe}
        error={errorFor("aboutMe")}
        multiline
        maxLength={2000}
        style={{ height: 120, paddingTop: 12, textAlignVertical: "top" }}
      />

      <FormError message={serverError} />

      {saved ? (
        <View
          accessibilityLiveRegion="polite"
          className="flex-row items-center gap-2 rounded-xl bg-success-bg px-4 py-3"
        >
          <CircleCheck size={18} color={colors.success.icon} />
          <Text className="font-poppins text-sm text-success-text">
            Profile updated.
          </Text>
        </View>
      ) : null}

      <Button label="Save Changes" onPress={handleSubmit} loading={isLoading} />
    </View>
  );
}
