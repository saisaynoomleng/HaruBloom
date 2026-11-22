'use client';

import { userGetAllTodo } from '@/lib/dal';
import { queryKeys } from '@/lib/queryKeys';
import { useQuery } from '@tanstack/react-query';

export const useGetTodoLists = (userId: string) => {
  return useQuery({
    queryKey: queryKeys.user.todos.all,
    queryFn: () => userGetAllTodo(userId),
  });
};
