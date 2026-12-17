import { LoginForm } from "@/components/auth/login-form";
import { AuthLayout } from "@/components/layout/auth-layout";
import { useNavigation } from "@react-navigation/native";

import type { AuthNavigation } from "@/navigation/types";

export default function LoginScreen() {
  const navigation = useNavigation<AuthNavigation>();
  return (
    <AuthLayout
      title="Welcome Back!"
      subtitle="Sign in to continue to your account."
    >
      <LoginForm
        onForgotPassword={() => navigation.navigate("ForgotPassword")}
        onCreateAccount={() => navigation.navigate("Register")}
      />
    </AuthLayout>
  );
}
