import { useRouter } from "expo-router";
import { useEffect, useRef, useState, type ComponentRef } from "react";
import { Alert, Platform, Text, View, type TextInput } from "react-native";

import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";
import { PasswordField } from "@/components/ui/password-field";
import { TextField } from "@/components/ui/text-field";
import { TextLink } from "@/components/ui/text-link";
import {
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useVerifyResetCodeMutation,
} from "@/services/auth-api";
import { getApiErrorMessage } from "@/utils/api-error";
import {
  allowNumbersOnly,
  validateEmail,
  validatePassword,
} from "@/utils/validation";

/** email → code sent → code checked → new password saved. */
type Step = "email" | "code" | "password";

const CODE_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 30;

function validateCode(value: string): string | undefined {
  if (!value) return "Code is required";
  if (value.length !== CODE_LENGTH)
    return `Enter the ${CODE_LENGTH}-digit code`;
}

export function ForgotPasswordForm() {
  const router = useRouter();

  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  // Field errors appear once the current step has been submitted.
  const [submitted, setSubmitted] = useState(false);
  const [notice, setNotice] = useState<string>();
  const [resendIn, setResendIn] = useState(0);
  const confirmRef = useRef<ComponentRef<typeof TextInput>>(null);

  const [forgotPassword, forgotState] = useForgotPasswordMutation();
  const [verifyResetCode, verifyState] = useVerifyResetCodeMutation();
  const [resetPassword, resetState] = useResetPasswordMutation();

  const isLoading =
    forgotState.isLoading || verifyState.isLoading || resetState.isLoading;
  const apiError = forgotState.error ?? verifyState.error ?? resetState.error;
  const serverError = apiError ? getApiErrorMessage(apiError) : undefined;

  const clearServerErrors = () => {
    forgotState.reset();
    verifyState.reset();
    resetState.reset();
  };

  // Count down the resend cooldown once a second.
  useEffect(() => {
    if (resendIn <= 0) return;
    const timer = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendIn]);

  const emailError =
    submitted && step === "email" ? validateEmail(email) : undefined;
  const codeError =
    submitted && step === "code" ? validateCode(code) : undefined;
  const passwordError =
    submitted && step === "password" ? validatePassword(password) : undefined;
  const confirmError =
    submitted && step === "password"
      ? !confirmPassword
        ? "Confirm Password is required"
        : password !== confirmPassword
          ? "Passwords do not match"
          : undefined
      : undefined;

  const goToStep = (next: Step) => {
    setStep(next);
    setSubmitted(false);
    clearServerErrors();
  };

  /** Sends (or re-sends) the reset code. */
  const sendCode = async () => {
    const response = await forgotPassword({ email: email.trim() }).unwrap();
    if (__DEV__ && response.devCode) {
      console.log("Password reset dev code:", response.devCode);
    }
    setNotice(response.message);
    setResendIn(RESEND_COOLDOWN_SECONDS);
  };

  const handleSubmit = async () => {
    setSubmitted(true);
    if (isLoading) return;

    try {
      if (step === "email") {
        if (validateEmail(email)) return;
        await sendCode();
        goToStep("code");
      } else if (step === "code") {
        if (validateCode(code)) return;
        await verifyResetCode({ email: email.trim(), code }).unwrap();
        setNotice(undefined);
        goToStep("password");
      } else {
        if (validatePassword(password) || password !== confirmPassword) return;
        const response = await resetPassword({
          email: email.trim(),
          code,
          password,
        }).unwrap();
        showDoneAndGoToLogin(response.message);
      }
    } catch {
      // Shown through `serverError`.
    }
  };

  const handleResend = async () => {
    if (resendIn > 0 || isLoading) return;
    clearServerErrors();
    setCode("");
    try {
      await sendCode();
    } catch {
      // Shown through `serverError`.
    }
  };

  const handleChangeEmail = () => {
    setCode("");
    setNotice(undefined);
    setResendIn(0);
    goToStep("email");
  };

  const showDoneAndGoToLogin = (message: string) => {
    const goToLogin = () => router.replace("/login");
    if (Platform.OS === "web") {
      window.alert(message);
      goToLogin();
    } else {
      Alert.alert("Password updated", message, [
        { text: "OK", onPress: goToLogin },
      ]);
    }
  };

  const handleChange = (setter: (value: string) => void) => (value: string) => {
    if (apiError) clearServerErrors();
    setter(value);
  };

  const buttonLabel =
    step === "email"
      ? "Send Reset Code"
      : step === "code"
        ? "Verify Code"
        : "Reset Password";

  return (
    <View className="gap-4">
      {step === "email" ? (
        <TextField
          label="Email ID"
          placeholder="Enter your email"
          value={email}
          onChangeText={handleChange(setEmail)}
          error={emailError}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="username"
          returnKeyType="send"
          onSubmitEditing={handleSubmit}
        />
      ) : (
        <View className="gap-1">
          <Text className="font-poppins text-sm text-ink-muted">
            {step === "code"
              ? "Enter the 6-digit code sent to"
              : "Choose a new password for"}
          </Text>
          <View className="flex-row flex-wrap items-center gap-2">
            <Text className="font-poppins-semibold text-sm text-ink">
              {email.trim()}
            </Text>
            {step === "code" ? (
              <TextLink label="Change" onPress={handleChangeEmail} />
            ) : null}
          </View>
        </View>
      )}

      {step === "code" ? (
        <>
          {notice ? (
            <Text className="font-poppins text-xs text-ink-muted">
              {notice}
            </Text>
          ) : null}

          <TextField
            label="Reset Code"
            placeholder="6-digit code"
            value={code}
            onChangeText={handleChange((value) =>
              setCode(allowNumbersOnly(value)),
            )}
            error={codeError}
            keyboardType="number-pad"
            autoComplete="one-time-code"
            textContentType="oneTimeCode"
            maxLength={CODE_LENGTH}
            returnKeyType="done"
            onSubmitEditing={handleSubmit}
            autoFocus
          />

          <View className="flex-row flex-wrap items-center justify-center gap-1">
            <Text className="font-poppins text-sm text-ink-muted">
              {"Didn't get it?"}
            </Text>
            {resendIn > 0 ? (
              <Text className="font-poppins text-sm text-ink-muted">
                Resend in {resendIn}s
              </Text>
            ) : (
              <TextLink label="Resend code" onPress={handleResend} />
            )}
          </View>
        </>
      ) : null}

      {step === "password" ? (
        <>
          <PasswordField
            label="New Password"
            placeholder="At least 8 characters, with a letter and a number"
            value={password}
            onChangeText={handleChange(setPassword)}
            error={passwordError}
            autoComplete="new-password"
            textContentType="newPassword"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => confirmRef.current?.focus()}
            autoFocus
          />
          <PasswordField
            ref={confirmRef}
            label="Confirm Password"
            placeholder="Re-enter your new password"
            value={confirmPassword}
            onChangeText={handleChange(setConfirmPassword)}
            error={confirmError}
            autoComplete="new-password"
            textContentType="newPassword"
            returnKeyType="go"
            onSubmitEditing={handleSubmit}
          />
        </>
      ) : null}

      <FormError message={serverError} />

      <Button label={buttonLabel} onPress={handleSubmit} loading={isLoading} />

      <View className="flex-row flex-wrap items-center justify-center gap-1">
        <TextLink
          label="Back to Sign in"
          onPress={() => router.replace("/login")}
        />
      </View>
    </View>
  );
}
