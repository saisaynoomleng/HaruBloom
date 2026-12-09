'use client';

import { getTodos } from '@/actions/user/todos.action';
import { queryKeys } from '@/lib/queryKeys';
import { useQuery } from '@tanstack/react-query';

export const useGetAllTodos = ({
  bloomlistId,
  orderBy = 'desc',
  filterByPriority,
}: {
  bloomlistId: string;
  orderBy: 'asc' | 'desc';
  filterByPriority: 'low' | 'medium' | 'high';
}) => {
  return useQuery({
    queryKey: queryKeys.user.todos.list({
      id: bloomlistId,
      orderBy,
      filterBy: filterByPriority,
    }),

    queryFn: async () => {
      const result = await getTodos({ bloomlistId, orderBy, filterByPriority });

      if (!result.success) throw new Error(result.errorMessage);

      return result.data;
    },
  });
};
