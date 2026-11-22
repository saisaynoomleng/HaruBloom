'use client';

import { Button } from '@/components/ui/button';
import { DialogTrigger, Dialog } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { UserTodoListCard } from '@/components/user/UserTodoListCard';
import { useGetTodoLists } from '@/hooks/user/todo.hook';
import type { User } from 'better-auth';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { FaPlus } from 'react-icons/fa';

type UserTodoListProps = {
  className?: string;
};

export const UserTodoList = ({
  className,
}: UserTodoListProps): React.JSX.Element => {
  const {
    data: lists,
    isPending,
    isError,
  } = useGetTodoLists('8d8fca40-90de-419a-8744-f02c4b0dffc9');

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
        {lists?.map((list) => (
          <UserTodoListCard key={list.id} {...list} total={list.todos.length} />
        ))}
      </div>
    </div>
  );
};
