'use client';

import {
  createTodoList,
  deleteTodoList,
  editTodoList,
  getAllTodoList,
} from '@/actions/user/todo-list.action';
import { queryKeys } from '@/lib/queryKeys';
import type { CreateTodoListFormInput } from '@/lib/zod-schema';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export const useGetTodoList = () => {
  return useQuery({
    queryKey: queryKeys.user.todos_lists.all,
    queryFn: () => getAllTodoList(),
  });
};

export const useCreateTodoList = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTodoListFormInput) => createTodoList(data),

    onSuccess: async (result) => {
      if (!result.success) {
        toast.error(result.errorMessage);
        return;
      }

      toast.success(result.message);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.todos_lists.all,
      });
    },

    onError: async () => {
      toast.error('Something went wrong, try again later.');
    },
  });
};

export const useEditTodoList = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: editTodoList,

    onSuccess: async (result) => {
      if (!result.success) {
        return toast.error(result.errorMessage);
      }

      toast.success(result.message);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.todos_lists.all,
      });
    },

    onError: () => {
      toast.error('Something went wrong, try again later');
    },
  });
};

export const useDeleteTodolist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTodoList,

    onSuccess: async (result) => {
      if (!result.success) {
        return toast.error(result.errorMessage);
      }

      toast.success(result.message);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.todos_lists.all,
      });
    },

    onError: () => {
      toast.error('Something went wrong, try again later');
    },
  });
};
