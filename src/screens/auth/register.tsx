import { RegisterForm } from "@/components/auth/register-form";
import { AuthLayout } from "@/components/layout/auth-layout";

export default function RegisterScreen() {
  return (
    <AuthLayout title="Register Account" subtitle="Join the SFBATM community.">
      <RegisterForm />
    </AuthLayout>
  );
}
