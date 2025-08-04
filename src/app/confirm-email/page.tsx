'use client';
import { useSearchParams } from 'next/navigation';
import { EmailConfirmation } from '@/components/auth/EmailConfirmation';

export default function ConfirmEmailPage() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email');

  return <EmailConfirmation email={email || undefined} />;
} 