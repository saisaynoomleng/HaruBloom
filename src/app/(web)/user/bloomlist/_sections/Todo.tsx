'use client';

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
    >
      <div className="flex items-center justify-between gap-x-4 md:gap-x-6">
        <SectionTitle as="h2">Todos</SectionTitle>
      </div>

      {data.length > 0 ? (
        <ScrollArea className="h-86 rounded-lg p-4">
          {data.map((d) => (
            <UserTodoCard key={d.id} {...d} className="mb-4" />
          ))}

          <ScrollBar className="bg-accent/20" />
        </ScrollArea>
      ) : (
        <div className="flex min-h-full flex-col items-center justify-center">
          <p>
            There&apos;s nothing to-do here yet,{' '}
            <span className="decoration-accent underline">
              create some more!
            </span>
          </p>
        </div>
      )}
    </div>
  );
};
