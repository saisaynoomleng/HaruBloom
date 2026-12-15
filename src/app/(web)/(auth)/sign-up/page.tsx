'use client';

import { useRouter } from 'next/navigation';
import type React from 'react';
import { toast } from 'sonner';
import { SignUpForm } from '@/components/forms/SignUpForm';
import { Bounded } from '@/components/shared/Bounded';
import { authClient } from '@/lib/auth-client';
import { env } from '@/lib/env/client';
import type { SocialProviders } from '@/lib/types';
import type { SignUpFormInput } from '@/lib/zod-schema';

const SignUpPage = (): React.JSX.Element => {
  const router = useRouter();

  const handleSignUp = async (data: SignUpFormInput) => {
    await authClient.signUp.email(
      {
        name: data.name,
        email: data.email,
        password: data.password,
        username: data.username,
        displayUsername: data.username,
        callbackURL: env.NEXT_PUBLIC_APP_URL,
      },
      {
        onSuccess: () => {
          router.push('/user');
        },
        onError: (ctx) => {
          toast.error(ctx.error.message);
        },
      },
    );
  };

  const handleSocialSignIn = async (strategy: SocialProviders) => {
    await authClient.signIn.social(
      {
        provider: strategy,
      },
      {
        onSuccess: () => {
          router.push('/user');
        },
        onError: (ctx) => {
          toast.error(ctx.error.message);
        },
      },
    );
  };

  return (
    <Bounded as={'main'} spacing="md" size="md" isCentered>
      <SignUpForm
        action={handleSignUp}
        socialSignInAction={handleSocialSignIn}
      />
    </Bounded>
  );
};

export default SignUpPage;
