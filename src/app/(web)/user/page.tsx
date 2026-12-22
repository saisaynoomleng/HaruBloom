'use client';

import type React from 'react';
import { Bounded } from '@/components/shared/Bounded';
import { useUserSessionContext } from '@/components/UserSessionContextProvider';
import { DashboardWelcome } from './_component/Welcome';
import ChatCTA from './_component/ChatCTA';
import CEFRLevel from './_component/CEFRLevel';
import Blooms from './_component/Blooms';
import Challenges from './_component/Challenges';

const UserDashboard = (): React.JSX.Element => {
  const { session } = useUserSessionContext();

  const { user } = session;

  return (
    <Bounded as={'main'} spacing="sm">
      <DashboardWelcome username={user.username ?? user.name} />
      <CEFRLevel />
      <ChatCTA />
      <Blooms />
      <Challenges />
    </Bounded>
  );
};

export default UserDashboard;
