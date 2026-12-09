'use client';

import { CreateTodoForm } from '@/components/forms/user/todos/CreateTodoForm';
import { Bounded } from '@/components/shared/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { BloomlistTitleSkeleton } from '@/components/shared/Skeletons';
import { Button } from '@/components/ui/button';
import type { InferSelectTodoTable } from '@/db/schema';
import { useGetBloomlistTitle } from '@/hooks/user/bloomlists.hook';
import { useCreateTodo, useGetAllTodos } from '@/hooks/user/todos.hook';
import { useParams, useSearchParams } from 'next/navigation';
import React from 'react';

const TodoListsPage = (): React.JSX.Element => {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();

  const { id: bloomlistId } = params;
  const orderBy = (searchParams.get('orderBy') ?? 'desc') as 'desc' | 'asc';
  const filterBy =
    (searchParams.get('filterBy') as 'low' | 'high' | 'medium') ?? undefined;

  const {
    data: title,
    isPending: titlePending,
    isError: titleError,
  } = useGetBloomlistTitle(bloomlistId);

  const {
    data: todos,
    isPending,
    isError,
  } = useGetAllTodos({ bloomlistId, orderBy, filterByPriority: filterBy });

  const createAction = useCreateTodo();

  return (
    <Bounded as={'main'} spacing="lg">
      <div className="flex items-center justify-between">
        {titlePending ? (
          <BloomlistTitleSkeleton />
        ) : titleError ? (
          <p>error title</p>
        ) : typeof title === 'string' ? (
          <SectionTitle as="h2">{title}</SectionTitle>
        ) : null}

        <CreateTodoForm
          action={async (data) => await createAction.mutateAsync(data)}
          listId={bloomlistId}
        />
      </div>
    </Bounded>
  );
};

export default TodoListsPage;
