'use client';

import {
  createTodoList,
  deleteTodoList,
  editTodoList,
  getAllTodoList,
} from '@/actions/user/todo.action';
import { queryKeys } from '@/lib/queryKeys';
import type { TodoListFormInput } from '@/lib/zod-schema';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export const useGetTodoList = () => {
  return useQuery({
    queryKey: queryKeys.user.todos.all,
    queryFn: () => getAllTodoList(),
  });
};

export const useCreateTodoList = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (data: TodoListFormInput) => createTodoList(data),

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

export const useEditTodoList = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: editTodoList,

    onSuccess: async (result) => {
      if (!result.success) {
        return toast.error(result.errorMessage);
      }

      toast.success(result.message);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.todos.all,
      });

      router.refresh();
    },

    onError: () => {
      toast.error('Something went wrong, try again later');
    },
  });
};

export const useDeleteTodolist = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: deleteTodoList,

    onSuccess: async (result) => {
      if (!result.success) {
        return toast.error(result.errorMessage);
      }

      toast.success(result.message);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.todos.all,
      });

      router.refresh();
    },

    onError: () => {
      toast.error('Something went wrong, try again later');
    },
  });
};
