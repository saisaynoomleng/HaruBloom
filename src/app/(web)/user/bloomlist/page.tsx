'use client';

import { Bounded } from '@/components/shared/Bounded';
import React, { useState } from 'react';
import { UserTodoList } from './_sections/TodoLists';
import { UserDashboardHero } from '@/components/user/UserDashboardHero';
import { UserTodo } from './_sections/Todo';
import { useRouter, useSearchParams } from 'next/navigation';

const UserMyTasksPage = (): React.JSX.Element | null => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const currentList = searchParams.get('listId') ?? '';

  const handleSelectList = (listId: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set('listId', listId);

    router.replace(`?${params.toString()}`, {
      scroll: false,
    });
  };

  return (
    <Bounded as={'main'} spacing="lg">
      <UserDashboardHero
        className="col-span-full"
        title="Bloomlist"
        eyebrow="A little progress, every day."
        body1="Bloomlist is a simple, personal todo list that helps you organize your tasks, keep track of what matters, and make steady progress throughout your day."
        body2="Keep your days organized and your goals within reach. Create lists, manage your tasks, set due dates, and celebrate the little things you accomplish along the way."
      />

      <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
        <UserTodoList
          currentList={currentList}
          selectCurrentList={handleSelectList}
        />
        <UserTodo currentList={currentList} />
      </div>
    </Bounded>
  );
};

export default UserMyTasksPage;
