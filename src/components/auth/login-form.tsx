import { useRouter } from "expo-router";
import ShieldCheck from "lucide-react-native/icons/shield-check";
import { useRef, useState, type ComponentRef } from "react";
import { Text, View, type TextInput } from "react-native";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FormError } from "@/components/ui/form-error";
import { PasswordField } from "@/components/ui/password-field";
import { TextField } from "@/components/ui/text-field";
import { TextLink } from "@/components/ui/text-link";
import { colors } from "@/constants/theme";
import { useLoginMutation } from "@/services/auth-api";
import { setSession } from "@/store/auth-slice";
import { useAppDispatch } from "@/store/hooks";
import { getApiErrorMessage } from "@/utils/api-error";
import { saveSession } from "@/utils/session-storage";
import { validateEmail, validateRequired } from "@/utils/validation";

type LoginFormProps = {
  onForgotPassword: () => void;
  onCreateAccount: () => void;
};

export function LoginForm({
  onForgotPassword,
  onCreateAccount,
}: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);

  const router = useRouter();
  const dispatch = useAppDispatch();
  const [login, { isLoading, error, reset }] = useLoginMutation();
  // A 403 with `requiresVerification` lands here too: its message asks the user to verify their email.
  const serverError = error ? getApiErrorMessage(error) : undefined;
  // Errors appear after the first attempt, then update as the user types.
  const emailError = submitted ? validateEmail(email) : undefined;
  const passwordError = submitted
    ? validateRequired(password, "Password")
    : undefined;

  const handleSubmit = async () => {
    setSubmitted(true);
    if (isLoading) return;
    if (validateEmail(email) || validateRequired(password, "Password")) return;

    try {
      const session = await login({ email: email.trim(), password }).unwrap();
      dispatch(setSession(session));
      if (rememberMe) await saveSession(session);
      router.replace("/home");
    } catch {
      // Shown through `serverError`.
    }
  };

  // Editing a field clears the previous server error.
  const handleChange = (setter: (value: string) => void) => (value: string) => {
    if (error) reset();
    setter(value);
  };

  console.log("serverError", error, serverError);

  return (
    <View className="gap-4">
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
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
      />

      <PasswordField
        ref={passwordRef}
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChangeText={handleChange(setPassword)}
        error={passwordError}
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={handleSubmit}
        labelAction={
          <TextLink label="Forgot Password?" onPress={onForgotPassword} />
        }
      />

      <Checkbox
        label="Remember me"
        checked={rememberMe}
        onChange={setRememberMe}
      />

      <FormError message={serverError} />

      <Button label="Login" onPress={handleSubmit} loading={isLoading} />

      <View className="flex-row items-center gap-2 rounded-xl bg-success-bg px-4 py-3">
        <ShieldCheck size={18} color={colors.success.icon} />
        <Text className="flex-1 font-poppins text-xs text-success-text">
          Your information is safe with us. We never share your data.
        </Text>
      </View>

      <View className="flex-row flex-wrap items-center justify-center gap-1">
        <Text className="font-poppins text-sm text-ink-muted">
          New to SFBATM?
        </Text>
        <TextLink label="Create an account" onPress={onCreateAccount} />
      </View>
    </View>
  );
}
