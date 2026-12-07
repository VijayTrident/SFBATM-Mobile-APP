import { LoginForm } from "@/components/auth/login-form";
import { AuthLayout } from "@/components/layout/auth-layout";
import { useRouter } from "expo-router";

export default function LoginScreen() {
  const router = useRouter();
  return (
    <AuthLayout
      title="Welcome Back!"
      subtitle="Sign in to continue to your account."
    >
      <LoginForm
        onForgotPassword={() => router.push("/forgot-password")}
        onCreateAccount={() => router.push("/register")}
      />
    </AuthLayout>
  );
}
