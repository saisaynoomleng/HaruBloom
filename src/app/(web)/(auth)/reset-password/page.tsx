'use client';

import { ForgetPasswordForm } from '@/components/forms/ForgetPasswordForm';
import { Bounded } from '@/components/shared/Bounded';
import { authClient } from '@/lib/auth-client';
import type {
  CheckVerificationFormInput,
  RequestPasswordResetFormInput,
  ResetPasswordFormInput,
} from '@/lib/zod-schema';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';

const ResetPasswordPage = (): React.JSX.Element => {
  const router = useRouter();

  const handleRequestPassword = async (data: RequestPasswordResetFormInput) => {
    await authClient.emailOtp.requestPasswordReset(
      {
        email: data.email,
      },
      {
        onError: (ctx) => {
          toast.error(ctx.error.message);
        },
      },
    );
  };

  const handleCheckVerification = async (data: CheckVerificationFormInput) => {
    await authClient.emailOtp.checkVerificationOtp(
      {
        email: data.email,
        otp: data.otp,
        type: data.type,
      },
      {
        onError: (ctx) => {
          toast.error(ctx.error.message);
        },
      },
    );
  };

  const handleResetPassword = async (data: ResetPasswordFormInput) => {
    await authClient.emailOtp.resetPassword(
      {
        email: data.email,
        otp: data.otp,
        password: data.password,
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
    <Bounded
      as={'main'}
      size="md"
      isCentered
      className="flex min-h-dvh flex-col items-center justify-center"
    >
      <ForgetPasswordForm
        requestPasswordResetAction={handleRequestPassword}
        checkVerificationAction={handleCheckVerification}
        resetPasswordAction={handleResetPassword}
      />
    </Bounded>
  );
};

export default ResetPasswordPage;
