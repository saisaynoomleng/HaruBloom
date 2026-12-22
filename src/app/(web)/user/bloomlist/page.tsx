'use client';

import type React from 'react';
import { Bounded } from '@/components/shared/Bounded';
import { UserDashboardHero } from '@/components/user/UserDashboardHero';
import { Bloomlist } from './_artifacts/Bloomlist';

const BloomlistPage = (): React.JSX.Element => {
  return <div>Bloomlist</div>;

  return (
    <Bounded as={'main'} spacing="md">
      <UserDashboardHero
        title="Bloomlist"
        eyebrow="A little progress, every day."
        body1="Bloomlist is a simple, personal todo list that helps you organize your tasks, keep track of what matters, and make steady progress throughout your day."
        body2="Keep your days organized and your goals within reach. Create lists, manage your tasks, set due dates, and celebrate the little things you accomplish along the way."
      />

      <Bloomlist />
    </Bounded>
  );
};

export default BloomlistPage;
