'use client';

import { createTodo } from '@/actions/user/todo.action';
import { userGetAllTodo } from '@/lib/dal';
import { queryKeys } from '@/lib/queryKeys';
import type { TodoListFormInput } from '@/lib/zod-schema';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export const useGetTodoLists = (userId: string) => {
  return useQuery({
    queryKey: queryKeys.user.todos.all,
    queryFn: () => userGetAllTodo(userId),
  });
};

export const useCreateTodoList = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (data: TodoListFormInput) => createTodo(data),

    onSuccess: async (result) => {
      if (!result.success) {
        toast.error(result.errorMessage);
        return;
      }

      toast.success(result.message);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.todos.all,
      });

      router.refresh();
    },

    onError: async () => {
      toast.error('Something went wrong, try again later.');
    },
  });
};
