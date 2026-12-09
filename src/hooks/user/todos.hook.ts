'use client';

import {
  createTodo,
  deleteTodo,
  editTodo,
  getTodos,
  markCompleteTodo,
  markUncompleteTodo,
} from '@/actions/user/todos.action';
import { queryKeys } from '@/lib/queryKeys';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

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

export const useCreateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTodo,

    onSuccess: async (result) => {
      if (!result.success) return toast.error(result.errorMessage);

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.user.todos.all,
        }),

        queryClient.invalidateQueries({
          queryKey: queryKeys.user.bloomlists.all,
        }),
      ]);

      return toast.success(result.message);
    },

    onError: () => {
      toast.error('Something went wrong, try again later.');
    },
  });
};

export const useDeleteTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTodo,

    onSuccess: async (result) => {
      if (!result.success) return toast.error(result.errorMessage);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.todos.all,
      });

      return toast.success(result.message);
    },

    onError: () => {
      toast.error('Something went wrong, try again later.');
    },
  });
};

export const useMarkCompleteTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: markCompleteTodo,

    onSuccess: async (result) => {
      if (!result.success) return toast.error(result.errorMessage);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.todos.all,
      });

      return toast.success(result.message);
    },

    onError: () => {
      toast.error('Something went wrong, try again later.');
    },
  });
};

export const useMarkUncompleteTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: markUncompleteTodo,

    onSuccess: async (result) => {
      if (!result.success) return toast.error(result.errorMessage);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.todos.all,
      });

      return toast.success(result.message);
    },

    onError: () => {
      toast.error('Something went wrong, try again later.');
    },
  });
};

export const useEditTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: editTodo,

    onSuccess: async (result) => {
      if (!result.success) return toast.error(result.errorMessage);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.todos.all,
      });

      return toast.success(result.message);
    },

    onError: () => {
      toast.error('Something went wrong, try again later.');
    },
  });
};
