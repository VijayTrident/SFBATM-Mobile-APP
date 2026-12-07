import { useRef, useState, type ComponentRef } from "react";
import { Text, View, type TextInput } from "react-native";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import {
  allowNumbersOnly,
  validateEmail,
  validateRequired,
} from "@/utils/validation";
import { useRouter } from "expo-router";
import { TextLink } from "../ui/text-link";

/** Matches the body the web app posts to /auth/login. */
export type LoginValues = {
  email: string;
  password: string;
  rememberMe: boolean;
};

export function ForgotPasswordForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [verifyOTP, setVerifyOTP] = useState(false);
  const [otp, setOtp] = useState("");
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);

  // Errors appear after the first attempt, then update as the user types.
  const emailError = submitted ? validateEmail(email) : undefined;
  const otpError = submitted ? validateRequired(otp, "OTP") : undefined;

  const handleSubmit = () => {
    setSubmitted(true);
    if (validateEmail(email)) return;
    console.log("Reset password for:", email);
    setVerifyOTP(true);
  };

  const onSignIn = () => {
    router.push("/login");
  };

  return (
    <View className="gap-4">
      <TextField
        label="Email ID"
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        aria-disabled={verifyOTP}
        error={emailError}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        textContentType="username"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
        disabled={verifyOTP}
      />

      {verifyOTP && (
        <View className="gap-4">
          <TextField
            label="OTP"
            placeholder="0 0 0 0"
            value={otp}
            onChangeText={(value) => setOtp(allowNumbersOnly(value))}
            keyboardType="number-pad"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="one-time-code"
            textContentType="oneTimeCode"
            returnKeyType="done"
            submitBehavior="submit"
            onSubmitEditing={handleSubmit}
            error={otpError}
            maxLength={4}
          />

          <View className="flex-row flex-wrap items-center justify-center gap-1">
            <Text className="font-poppins text-sm text-ink-muted">
              {"Didn't get it?"}
            </Text>
            <TextLink label="Resend OTP" onPress={onSignIn} />
          </View>
        </View>
      )}

      {verifyOTP ? (
        <Button
          label="Verify OTP"
          onPress={handleSubmit}
          disabled={!!otpError}
        />
      ) : (
        <Button label="Reset Password" onPress={handleSubmit} />
      )}
      <View className="flex-row flex-wrap items-center justify-center gap-1">
        <TextLink label="Back to Sign in" onPress={onSignIn} />
      </View>
    </View>
  );
}
