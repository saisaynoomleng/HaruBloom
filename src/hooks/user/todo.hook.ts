'use client';

import { getAllTodo } from '@/actions/user/todo.action';
import { queryKeys } from '@/lib/queryKeys';
import { useQuery } from '@tanstack/react-query';

export const useGetAllTodo = (listId: string) => {
  return useQuery({
    queryKey: queryKeys.user.todos.all(listId),
    queryFn: () => getAllTodo(listId),
    enabled: Boolean(listId),
  });
};
