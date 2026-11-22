'use client';

import { Bounded } from '@/components/shared/Bounded';
import React from 'react';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { CreateTodoListForm } from '@/components/forms/user/todo/CreateTodoListForm';
import { useCreateTodoList } from '@/hooks/user/todo-list.hook';
import { UserTodoList } from './_sections/List';
import { UserDashboardHero } from '@/components/user/UserDashboardHero';

const UserMyTasksPage = (): React.JSX.Element | null => {
  const { mutateAsync: createAction } = useCreateTodoList();

  return (
    <Bounded
      as={'main'}
      className="grid gap-6 md:grid-cols-[1fr_2fr]"
      padding="sm"
    >
      <UserDashboardHero
        className="col-span-full"
        title="Bloomlist"
        eyebrow="A little progress, every day."
        body1="Bloomlist is a simple, personal todo list that helps you organize your tasks, keep track of what matters, and make steady progress throughout your day."
        body2="Keep your days organized and your goals within reach. Create lists, manage your tasks, set due dates, and celebrate the little things you accomplish along the way."
      />

      <div className="accent-shadow flex flex-col gap-y-4 rounded-lg border p-4 md:gap-y-6 md:p-6">
        <div className="flex items-center justify-between gap-x-4 md:gap-x-6">
          <SectionTitle as="h2">Lists</SectionTitle>
          <CreateTodoListForm
            action={async (data) => {
              await createAction(data);
            }}
          />
        </div>

        <UserTodoList />
      </div>
    </Bounded>
  );
};

export default UserMyTasksPage;
