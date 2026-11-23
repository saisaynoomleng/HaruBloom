'use client';

import { CreateTodoListForm } from '@/components/forms/user/todo/CreateTodoListForm';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { UserTodoListCard } from '@/components/user/UserTodoListCard';
import {
  useCreateTodoList,
  useDeleteTodolist,
  useEditTodoList,
  useGetTodoList,
} from '@/hooks/user/todo-list.hook';
import { clsx, twMerge } from 'cn';
import type React from 'react';

type UserTodoListProps = {
  className?: string;
  currentList: string;
  selectCurrentList: (id: string) => void;
};

export const UserTodoList = ({
  className,
  currentList,
  selectCurrentList,
}: UserTodoListProps): React.JSX.Element => {
  const { data: lists, isPending, isError } = useGetTodoList();
  const createAction = useCreateTodoList();
  const updateAction = useEditTodoList();
  const deleteAction = useDeleteTodolist();

  if (isError) {
    return <div>Erorr getting todo lists, try again later.</div>;
  }

  if (isPending) {
    return (
      <div>
        <Skeleton className="h-10 w-full" />
      </div>
    );
  }

  return (
    <div
      className={twMerge(
        clsx(
          'dashboard-section flex flex-col gap-y-4 p-4 md:gap-y-6 md:p-6',
          className,
        ),
      )}
    >
      <div className="flex items-center justify-between gap-x-4 md:gap-x-6">
        <SectionTitle as="h2">Lists</SectionTitle>
        <CreateTodoListForm
          action={async (data) => {
            await createAction.mutateAsync(data);
          }}
        />
      </div>

      <ScrollArea className="h-86 rounded-lg p-4">
        {lists.data?.length ? (
          lists.data?.map((list) => (
            <UserTodoListCard
              key={list.id}
              list={list}
              editAction={async (data) => await updateAction.mutateAsync(data)}
              deleteAction={async () => await deleteAction.mutateAsync(list.id)}
              className="mx-2 mb-4"
              isActive={currentList === list.id}
              selectCurrentList={selectCurrentList}
            />
          ))
        ) : (
          <p className="self-center">
            You have got no list yet,{' '}
            <span className="decoration-accent underline">create one!</span>
          </p>
        )}

        <ScrollBar className="bg-accent/20" />
      </ScrollArea>
    </div>
  );
};
