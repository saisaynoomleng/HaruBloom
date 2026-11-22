'use client';

import { Button } from '@/components/ui/button';
import { DialogTrigger, Dialog } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { UserTodoListCard } from '@/components/user/UserTodoListCard';
import { useGetTodoLists } from '@/hooks/user/todos/useGetTodoLists';
import type { User } from 'better-auth';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { FaPlus } from 'react-icons/fa';

type UserTodoListProps = {
  className?: string;
  user: User;
};

export const UserTodoList = ({
  className,
  user,
}: UserTodoListProps): React.JSX.Element => {
  const { data: lists, isPending, isError } = useGetTodoLists(user.id);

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
    <div
      className={twMerge(
        clsx(
          'flex flex-col gap-y-4 rounded-lg border p-4 md:gap-y-6 md:p-6',
          className,
        ),
      )}
    >
      <div className="flex items-center justify-between gap-x-4 md:gap-x-6">
        <p className="text-fs-500">Lists</p>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <span>
                <FaPlus />
              </span>
              <span>New List</span>
            </Button>
          </DialogTrigger>
        </Dialog>
      </div>

      <div className="flex flex-col gap-y-2 md:gap-y-4">
        {lists?.map((list) => (
          <UserTodoListCard key={list.id} {...list} total={list.todos.length} />
        ))}
      </div>
    </div>
  );
};
