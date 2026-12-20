'use client';

import type React from 'react';
import { toast } from 'sonner';
import { ChangePasswordForm } from '@/components/forms/user/profile/ChangePasswordForm';
import { authClient } from '@/lib/auth-client';
import type { ChangePasswordFormInput } from '@/lib/validations.schema';

export const UserProfileChangePassword = (): React.JSX.Element => {
  const handleChangeAction = async (data: ChangePasswordFormInput) => {
    await authClient.changePassword(
      {
        newPassword: data.newPassword,
        currentPassword: data.currentPassword,
        revokeOtherSessions: true,
      },
      {
        onSuccess: () => {
          toast.success('Password changed successfully!');
        },
        onError: (ctx) => {
          toast.error(ctx.error.message);
        },
      },
    );
  };

  return <ChangePasswordForm action={handleChangeAction} />;
};
