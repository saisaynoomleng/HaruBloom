'use client';

import { Bounded } from '@/components/shared/Bounded';
import { useUserSessionContext } from '@/components/UserSessionContextProvider';
import React from 'react';
import { UserTodoList } from './_sections/List';

const UserMyTasksPage = (): React.JSX.Element | null => {
  const { session } = useUserSessionContext();

  if (!session) return null;

  return (
    <Bounded
      as={'main'}
      className="grid gap-6 md:grid-cols-[1fr_2fr]"
      padding="sm"
    >
      <UserTodoList user={session.user} />
    </Bounded>
  );
};

export default UserMyTasksPage;
