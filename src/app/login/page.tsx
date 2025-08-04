import { RedirectIfAuthenticated } from '@/components/auth/RedirectIfAuthenticated';
import { LoginForm } from '@/components/auth/LoginForm';
import { EnvTest } from '@/components/debug/EnvTest';

export default function LoginPage() {
  return (
    <RedirectIfAuthenticated>
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <div className="w-full max-w-md space-y-6">
          <LoginForm />
          <EnvTest />
        </div>
      </div>
    </RedirectIfAuthenticated>
  );
} 