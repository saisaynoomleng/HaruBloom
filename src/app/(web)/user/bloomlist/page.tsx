'use client';

import { Bounded } from '@/components/shared/Bounded';
import React from 'react';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { CreateTodoListForm } from '@/components/forms/user/CreateTodoListForm';
import { useCreateTodoList } from '@/hooks/user/todo.hook';
import { UserTodoList } from './_sections/List';

const UserMyTasksPage = (): React.JSX.Element | null => {
  const { mutateAsync: createAction } = useCreateTodoList();

  return (
    <Bounded
      as={'main'}
      className="grid gap-6 md:grid-cols-[1fr_2fr]"
      padding="sm"
    >
      <div className="flex flex-col gap-y-4 rounded-lg border p-4 md:gap-y-6 md:p-6">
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
