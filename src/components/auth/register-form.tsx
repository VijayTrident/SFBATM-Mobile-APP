import { useRouter } from "expo-router";
import { useRef, useState, type ComponentRef } from "react";
import { Alert, Platform, Text, View, type TextInput } from "react-native";

import { TermsCheckbox } from "@/components/auth/terms-checkbox";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";
import { PasswordField } from "@/components/ui/password-field";
import { SelectField } from "@/components/ui/select-field";
import { TextField } from "@/components/ui/text-field";
import { TextLink } from "@/components/ui/text-link";
import {
  COUNTRY_CODE_OPTIONS,
  DEFAULT_COUNTRY,
  dialCodeFor,
} from "@/constants/country-codes";
import { GENDERS, PROFILE_FOR } from "@/constants/profile-options";
import { useRegisterMutation } from "@/services/auth-api";
import type { Gender, ProfileCreatedFor, RegisterRequest } from "@/types/auth";
import { getApiErrorMessage } from "@/utils/api-error";
import {
  validateEmail,
  validateErrors,
  validatePassword,
} from "@/utils/validation";

export function RegisterForm() {
  const router = useRouter();

  const [profileFor, setProfileFor] = useState("MYSELF");
  const [gender, setGender] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  // Stores the country, not just the code: several countries share "+1".
  // Send dialCodeFor(countryIso) as countryCode when registering.
  const [countryIso, setCountryIso] = useState(DEFAULT_COUNTRY);
  // The country list opens as wide as the Code + Phone row, like the other fields.
  const [phoneRowWidth, setPhoneRowWidth] = useState<number>();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const [submitted, setSubmitted] = useState(false);
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);

  const [register, { isLoading, error: registerError }] =
    useRegisterMutation();
  const serverError = registerError
    ? getApiErrorMessage(registerError)
    : undefined;

  const onSignIn = () => {
    router.push("/login");
  };

  // Errors appear after the first attempt, then update as the user types.
  const profileForError = validateErrors(
    submitted,
    profileFor,
    "Profile Created For",
  );
  // Gender is only asked for Myself and Relative, as on the web.
  const needsGender = PROFILE_FOR.find(
    (p) => p.value === profileFor,
  )?.asksGender;

  const genderError = needsGender
    ? validateErrors(submitted, gender, "Gender")
    : undefined;
  const firstNameError = validateErrors(submitted, firstName, "First Name");
  const lastNameError = validateErrors(submitted, lastName, "Last Name");
  const phoneError = validateErrors(submitted, phone, "Phone Number");
  const emailError = submitted ? validateEmail(email) : undefined;
  const passwordError = submitted ? validatePassword(password) : undefined;
  const confirmPasswordError = validateErrors(
    submitted,
    confirmPassword,
    "Confirm Password",
  );
  const passwordsMatchError =
    submitted && password !== confirmPassword
      ? "Passwords do not match"
      : undefined;
  const confirmError = confirmPasswordError || passwordsMatchError;

  const termsError =
    submitted && !agreeToTerms
      ? "Please accept the Terms and Privacy Policy to continue"
      : undefined;

  const handleSubmit = async () => {
    setSubmitted(true);
    if (isLoading) return;

    // The error values above lag one render behind `submitted`, so check the inputs directly.
    const invalid =
      !profileFor ||
      (needsGender && !gender) ||
      !firstName.trim() ||
      !lastName.trim() ||
      validateEmail(email) ||
      !phone ||
      validatePassword(password) ||
      password !== confirmPassword ||
      !agreeToTerms;
    if (invalid) return;

    const payload: RegisterRequest = {
      profileCreatedFor: profileFor as ProfileCreatedFor,
      // The backend accepts a valid enum or no field at all, never an empty string.
      ...(needsGender ? { gender: gender as Gender } : {}),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      countryCode: dialCodeFor(countryIso),
      phone,
      password,
      confirmPassword,
      acceptedTerms: true,
    };

    try {
      const result = await register(payload).unwrap();
      // TODO: route to an OTP screen (POST /auth/verify-otp) once it exists; until then
      // the user is sent to login, which re-sends the code and asks them to verify.
      const goToLogin = () => router.replace("/login");
      // react-native-web ignores Alert buttons, so the callback would never run there.
      if (Platform.OS === "web") {
        window.alert(result.message);
        goToLogin();
      } else {
        Alert.alert("Account created", result.message, [
          { text: "OK", onPress: goToLogin },
        ]);
      }
    } catch {
      // Shown through `serverError`.
    }
  };

  const handleProfileForChange = (value: string) => {
    setProfileFor(value);
    if (!PROFILE_FOR.find((p) => p.value === value)?.asksGender) {
      setGender("");
    }
  };

  return (
    <View className="gap-4">
      {/* Profile Created For */}
      <SelectField
        label="Profile Created For"
        options={PROFILE_FOR}
        value={profileFor}
        onChange={handleProfileForChange}
        error={profileForError}
      />

      {/* Gender */}
      {needsGender ? (
        <SelectField
          label="Gender"
          placeholder="Select gender"
          options={GENDERS}
          value={gender}
          onChange={setGender}
          error={genderError}
        />
      ) : null}

      {/* First Name */}
      <TextField
        label="First Name"
        placeholder="First Name"
        value={firstName}
        onChangeText={setFirstName}
        error={firstNameError}
        keyboardType="default"
        autoCapitalize="words"
        autoCorrect={false}
        autoComplete="name"
        textContentType="givenName"
        returnKeyType="next"
      />
      {/* Last Name */}

      <TextField
        label="Last Name"
        placeholder="Last Name"
        value={lastName}
        onChangeText={setLastName}
        error={lastNameError}
        keyboardType="default"
        autoCapitalize="words"
        autoCorrect={false}
        autoComplete="name"
        textContentType="familyName"
        returnKeyType="next"
      />

      {/* Email ID */}
      <TextField
        label="Email ID"
        placeholder="Example@email.com"
        value={email}
        onChangeText={setEmail}
        error={emailError}
        keyboardType="default"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="name"
        textContentType="username"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
      />

      {/* Country Code + Phone Number */}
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
          placeholder="Phone Number"
          value={phone}
          onChangeText={(value) => {
            const digitsOnly = value.replace(/\D/g, "");
            setPhone(digitsOnly);
          }}
          error={phoneError}
          keyboardType="phone-pad"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="tel"
          textContentType="telephoneNumber"
          returnKeyType="next"
          containerClassName="flex-1"
        />
      </View>

      {/* Password */}
      <PasswordField
        ref={passwordRef}
        label="Password"
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        error={passwordError}
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={handleSubmit}
      />

      {/* Confirm Password */}
      <PasswordField
        label="Confirm Password"
        placeholder="Re-enter your password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        error={confirmError}
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={handleSubmit}
      />

      {/* Terms and Conditions */}
      <TermsCheckbox
        checked={agreeToTerms}
        onChange={setAgreeToTerms}
        onOpenTerms={() => {}}
        onOpenPrivacy={() => {}}
        error={termsError}
      />

      <FormError message={serverError} />

      <Button label="Register" onPress={handleSubmit} loading={isLoading} />

      <View className="flex-row flex-wrap items-center justify-center gap-1">
        <Text className="font-poppins text-sm text-ink-muted">
          Already registered?
        </Text>
        <TextLink label="Sign in" onPress={onSignIn} />
      </View>
    </View>
  );
}
