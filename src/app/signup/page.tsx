import { SignupForm } from '@/components/SignupForm';
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function SignupPage() {
  const session = await auth();

  if (session) {
    redirect('/dashboard');
  }

  return <SignupForm />;
}
