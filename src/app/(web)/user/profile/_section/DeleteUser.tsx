'use client';

import { DeleteUserForm } from '@/components/forms/user/profile/DeleteUserForm';
import { authClient } from '@/lib/auth-client';
import { env } from '@/lib/env/client';
import { useRouter } from 'next/navigation';
import type React from 'react';

export const UserProfileDeleteUser = (): React.JSX.Element => {
  const router = useRouter();

  const handleDeleteAction = async () => {
    await authClient.deleteUser(
      {
        callbackURL: `${env.NEXT_PUBLIC_APP_URL}/goodbye`,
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
