'use client';

import { CreateTodoForm } from '@/components/forms/user/todo/CreateTodoForm';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { UserTodoCard } from '@/components/user/UserTodoCard';
import { useGetAllTodo } from '@/hooks/user/todo.hook';
import { clsx, twMerge } from 'cn';
import type React from 'react';

export type TodoProps = {
  className?: string;
  currentList: string;
};

export const UserTodo = ({
  className,
  currentList,
}: TodoProps): React.JSX.Element => {
  const { data, isPending, isError } = useGetAllTodo(currentList);

  if (!data) {
    return <div className="dashboard-section"></div>;
  }

  if (isPending) {
    return <Skeleton className="h-10 w-full" />;
  }

  if (isError) {
    return <div>Error getting to-do lists, try again later.</div>;
  }

  return (
    <div
      className={twMerge(
        clsx('dashboard-section space-y-4 md:space-y-6', className),
      )}
    ></div>
  );
};
