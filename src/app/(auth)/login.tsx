import { Alert } from 'react-native';

import { AuthLayout } from '@/components/layout/auth-layout';
import { LoginForm } from '@/components/auth/login-form';

// UI only: replace these with the API call and real routes as those land.
const notAvailableYet = (feature: string) => Alert.alert(feature, 'This is not available yet.');

export default function LoginScreen() {
  return (
    <AuthLayout title="Welcome Back!" subtitle="Sign in to continue to your account.">
      <LoginForm
        onSubmit={() => notAvailableYet('Login')}
        onForgotPassword={() => notAvailableYet('Forgot password')}
        onCreateAccount={() => notAvailableYet('Create an account')}
      />
    </AuthLayout>
  );
}
