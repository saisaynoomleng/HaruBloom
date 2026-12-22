'use client';

import { useParams, useSearchParams } from 'next/navigation';
import type React from 'react';
import { CreateTodoForm } from '@/components/forms/user/todos/CreateTodoForm';
import BackToButton from '@/components/shared/BackToButton';
import { Bounded } from '@/components/shared/Bounded';
import { FilterByFilter } from '@/components/shared/FilterByFilter';
import { OrderByFilter } from '@/components/shared/OrderByFilter';
import { ResetFilterButton } from '@/components/shared/ResetFilterButton';
import { SectionTitle } from '@/components/shared/SectionTitle';
import {
  BloomlistTitleSkeleton,
  TodoListSkeleton,
} from '@/components/shared/Skeletons';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { UserTodoCard } from '@/components/user/UserTodoCard';
import { useGetBloomlistTitle } from '@/hooks/user/bloomlists.hook';
import {
  useCreateTodo,
  useDeleteTodo,
  useEditTodo,
  useGetAllTodos,
  useMarkCompleteTodo,
  useMarkUncompleteTodo,
} from '@/hooks/user/todos.hook';
import type { FilterByFilterList, FilterList } from '@/lib/types';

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
    refetch,
  } = useGetAllTodos({ bloomlistId, orderBy, filterByPriority: filterBy });

  const createAction = useCreateTodo();
  const deleteAction = useDeleteTodo();
  const completeAction = useMarkCompleteTodo();
  const uncompleteAction = useMarkUncompleteTodo();
  const editAction = useEditTodo();

  const orderList: FilterList[] = [
    {
      title: 'Latest',
      searchParams: 'desc',
    },
    { title: 'Oldest', searchParams: 'asc' },
  ];

  const filterList: FilterByFilterList[] = [
    {
      title: 'Low',
      searchParams: 'low',
    },
    {
      title: 'Medium',
      searchParams: 'medium',
    },
    {
      title: 'High',
      searchParams: 'high',
    },
  ];

  const total = todos && todos.length > 0 && todos.length;
  const completed =
    todos && todos.filter((todo) => todo.status === 'complete').length;
  const inProgress =
    todos && todos.filter((todo) => todo.status !== 'complete').length;

  return <div>Todolist</div>;

  // return (
  //   <Bounded as={'main'} spacing="sm">
  //     <BackToButton href="/user/bloomlist" label="Bloomlist" />

  //     <Card className="dashboard-section">
  //       <CardContent className="space-y-4">
  //         {titlePending ? (
  //           <BloomlistTitleSkeleton />
  //         ) : titleError ? (
  //           <p>error title</p>
  //         ) : typeof title === 'string' ? (
  //           <SectionTitle as="h2">{title}</SectionTitle>
  //         ) : null}

  //         <div className="grid gap-y-4 text-center md:grid-cols-3 md:gap-x-4">
  //           <div className="accent-shadow rounded-md border-2 p-4">
  //             Total Todos: {total}
  //           </div>

  //           <div className="accent-shadow rounded-md border-2 p-4">
  //             Completed Todos: {completed}
  //           </div>

  //           <div className="accent-shadow rounded-md border-2 p-4">
  //             In Progress Todos: {inProgress}
  //           </div>
  //         </div>
  //       </CardContent>
  //     </Card>

  //     <div className="flex items-center justify-between">
  //       <div className="flex gap-x-1">
  //         <FilterByFilter filterList={filterList} name="filter by priority" />
  //         <OrderByFilter orderList={orderList} />
  //         <ResetFilterButton />
  //       </div>

  //       <CreateTodoForm
  //         action={async (data) => await createAction.mutateAsync(data)}
  //         listId={bloomlistId}
  //       />
  //     </div>

  //     <div className="dashboard-section h-[calc(100vh-22.5rem)] px-8! py-4 md:px-12">
  //       {isPending ? (
  //         <TodoListSkeleton />
  //       ) : isError ? (
  //         <div className="flex flex-col items-center justify-center text-center">
  //           <p className="text-center">Error getting the Todo lists</p>
  //           <Button type="button" onClick={() => refetch()}>
  //             Reload
  //           </Button>
  //         </div>
  //       ) : todos.length === 0 ? (
  //         <p className="text-center">
  //           There are no Todo lists yet, create one!
  //         </p>
  //       ) : (
  //         <ScrollArea className="h-full gap-y-4">
  //           <ul className="flex flex-col gap-y-4 py-4 pr-8">
  //             {todos.map((list) => (
  //               <li key={list.id}>
  //                 <UserTodoCard
  //                   bloomlistId={bloomlistId}
  //                   status={list.status}
  //                   className="flex-1 self-start"
  //                   name={list.name}
  //                   id={list.id}
  //                   dueDate={list.dueAt ?? ''}
  //                   priority={list.priority ?? undefined}
  //                   note={list.note ?? ''}
  //                   isCompleted={list.status === 'complete'}
  //                   deleteAction={async (data) =>
  //                     await deleteAction.mutateAsync(data)
  //                   }
  //                   completeAction={async (data) =>
  //                     await completeAction.mutateAsync(data)
  //                   }
  //                   uncompleteAction={async (data) =>
  //                     await uncompleteAction.mutateAsync(data)
  //                   }
  //                   editAction={async (data) =>
  //                     await editAction.mutateAsync(data)
  //                   }
  //                 />
  //               </li>
  //             ))}
  //           </ul>
  //         </ScrollArea>
  //       )}
  //     </div>
  //   </Bounded>
  // );
};

export default TodoListsPage;
