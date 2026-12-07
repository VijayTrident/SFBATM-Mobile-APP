import { ForgotPasswordForm } from "@/components/auth/forgot-password";
import { AuthLayout } from "@/components/layout/auth-layout";

export default function ForgotPassword() {
  return (
    <AuthLayout
      title="Forgot Password"
      subtitle="Enter your email to reset your password."
    >
      <ForgotPasswordForm />
    </AuthLayout>
  );
}
