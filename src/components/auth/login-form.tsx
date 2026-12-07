import ShieldCheck from "lucide-react-native/icons/shield-check";
import { useRef, useState, type ComponentRef } from "react";
import { Text, View, type TextInput } from "react-native";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { PasswordField } from "@/components/ui/password-field";
import { TextField } from "@/components/ui/text-field";
import { TextLink } from "@/components/ui/text-link";
import { colors } from "@/constants/theme";
import { validateEmail, validateRequired } from "@/utils/validation";

/** Matches the body the web app posts to /auth/login. */
export type LoginValues = {
  email: string;
  password: string;
  rememberMe: boolean;
};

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

  // Errors appear after the first attempt, then update as the user types.
  const emailError = submitted ? validateEmail(email) : undefined;
  const passwordError = submitted
    ? validateRequired(password, "Password")
    : undefined;

  const handleSubmit = () => {
    setSubmitted(true);
    if (validateEmail(email) || validateRequired(password, "Password")) return;
    const payload: LoginValues = { email: email.trim(), password, rememberMe };
    console.log("payload", payload);
  };

  return (
    <View className="gap-4">
      <TextField
        label="Email ID"
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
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
        onChangeText={setPassword}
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

      <Button label="Login" onPress={handleSubmit} />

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
