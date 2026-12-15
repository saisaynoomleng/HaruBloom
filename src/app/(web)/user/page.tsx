'use client';

import type React from 'react';
import { Bounded } from '@/components/shared/Bounded';
import { useUserSessionContext } from '@/components/UserSessionContextProvider';
import { DashboardWelcome } from './_component/Welcome';

const UserDashboard = (): React.JSX.Element => {
  const { session } = useUserSessionContext();

  const { user } = session;

  return (
    <Bounded as={'main'}>
      <DashboardWelcome username={user.username ?? user.name} />
    </Bounded>
  );
};

export default UserDashboard;
