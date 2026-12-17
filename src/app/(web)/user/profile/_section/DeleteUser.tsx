'use client';

import type React from 'react';
import { DeleteUserForm } from '@/components/forms/user/profile/DeleteUserForm';
import { authClient } from '@/lib/auth-client';

export const UserProfileDeleteUser = (): React.JSX.Element => {
  const handleDeleteAction = async () => {
    await authClient.deleteUser(
      {
        callbackURL: `/goodbye`,
      },
      {
        onSuccess: () => {
          console.log('success');
        },
        onError: (ctx) => {
          console.log(ctx.error.message);
        },
      },
    );
  };

  return <DeleteUserForm action={handleDeleteAction} />;
};
