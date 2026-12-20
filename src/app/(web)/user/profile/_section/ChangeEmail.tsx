'use client';

import { useRouter } from 'next/navigation';
import type React from 'react';
import { toast } from 'sonner';
import { ChangeEmailForm } from '@/components/forms/user/profile/ChangeEmailForm';
import { authClient } from '@/lib/auth-client';
import type {
  ChangeEmailFormInput,
  RequestChangeEmailFormInput,
} from '@/lib/validations.schema';

export const UserProfileChangeEmail = ({
  oldEmail,
}: {
  oldEmail: string;
}): React.JSX.Element => {
  const router = useRouter();

  const handleRequestEmailChange = async (
    data: RequestChangeEmailFormInput,
  ) => {
    await authClient.emailOtp.requestEmailChange(
      {
        newEmail: data.newEmail,
      },
      {
        onSuccess: () => {
          toast.success(`Validation code sent to your email`);
        },

        onError: (ctx) => {
          toast.error(ctx.error.message);
        },
      },
    );
  };

  const handleChangeEmail = async (data: ChangeEmailFormInput) => {
    await authClient.emailOtp.changeEmail(
      {
        newEmail: data.newEmail,
        otp: data.otp,
      },
      {
        onSuccess: () => {
          toast.success('Email changed succesfully!');
          router.refresh();
        },

        onError: (ctx) => {
          toast.error(ctx.error.message);
        },
      },
    );
  };

  return (
    <ChangeEmailForm
      oldEmail={oldEmail}
      requestEmailChangeAction={handleRequestEmailChange}
      changeEmailAction={handleChangeEmail}
    />
  );
};
