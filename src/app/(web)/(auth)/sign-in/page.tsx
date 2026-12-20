'use client';

import { useRouter } from 'next/navigation';
import type React from 'react';
import { toast } from 'sonner';
import { SignInForm } from '@/components/forms/SignInForm';
import { Bounded } from '@/components/shared/Bounded';
import { authClient } from '@/lib/auth-client';
import type { SocialProviders } from '@/lib/types';
import type { SignInFormInput } from '@/lib/validations.schema';

const SignInPage = (): React.JSX.Element => {
  const router = useRouter();

  const handleSignInAction = async (data: SignInFormInput) => {
    await authClient.signIn.username(
      {
        username: data.username,
        password: data.password,
        rememberMe: data.remember,
        callbackURL: '/user',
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

  const handleOAuthAction = async (strategy: SocialProviders) => {
    await authClient.signIn.social(
      {
        provider: strategy,
        callbackURL: '/user',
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
    <Bounded as={'main'} size="md" isCentered spacing="lg">
      <SignInForm
        action={handleSignInAction}
        socialSignInAction={handleOAuthAction}
        className="md:mx-auto md:max-w-150"
      />
    </Bounded>
  );
};

export default SignInPage;
