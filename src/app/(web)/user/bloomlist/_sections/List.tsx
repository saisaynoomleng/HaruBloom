'use client';

import { Skeleton } from '@/components/ui/skeleton';
import { UserTodoListCard } from '@/components/user/UserTodoListCard';
import {
  useDeleteTodolist,
  useEditTodoList,
  useGetTodoList,
} from '@/hooks/user/todo-list.hook';
import { clsx, twMerge } from 'cn';
import type React from 'react';

type UserTodoListProps = {
  className?: string;
};

export const UserTodoList = ({
  className,
}: UserTodoListProps): React.JSX.Element => {
  const { data: lists, isPending, isError } = useGetTodoList();
  const updateAction = useEditTodoList();
  const deleteAction = useDeleteTodolist();

  if (isError) {
    return <div>Erorr getting todo lists, try again later.</div>;
  }

  if (isPending) {
    return (
      <div>
        <Skeleton className="h-200 w-full" />
      </div>
    );
  }

  return (
    <div className={twMerge(clsx('', className))}>
      <div className="flex flex-col gap-y-2 md:gap-y-4">
        {lists.data?.map((list) => (
          <UserTodoListCard
            key={list.id}
            name={list.name}
            id={list.id}
            editAction={async (data) => await updateAction.mutateAsync(data)}
            deleteAction={async (data) => await deleteAction.mutateAsync(data)}
          />
        ))}
      </div>
    </div>
  );
};
