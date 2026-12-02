import { Alert } from "react-native";

import { LoginForm } from "@/components/auth/login-form";
import { AuthLayout } from "@/components/layout/auth-layout";
import { useRouter } from "expo-router";

// UI only: replace these with the API call and real routes as those land.
const notAvailableYet = (feature: string) =>
  Alert.alert(feature, "This is not available yet.");

export default function LoginScreen() {
  const router = useRouter();
  return (
    <AuthLayout
      title="Welcome Back!"
      subtitle="Sign in to continue to your account."
    >
      <LoginForm
        onSubmit={() => notAvailableYet("Login")}
        onForgotPassword={() => router.push("/forgot-password")}
        onCreateAccount={() => router.push("/register")}
      />
    </AuthLayout>
  );
}
