'use client';

import {
  createBloomlist,
  deleteBloomlist,
  editBloomlist,
  getBloomlists,
  getBloomlistTitle,
} from '@/actions/user/bloomlist.action';
import { queryKeys } from '@/lib/queryKeys';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export const useCreateBloomlist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBloomlist,

    onSuccess: async (result) => {
      if (!result.success) {
        return toast.error(result.errorMessage);
      }

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.bloomlists.all,
      });

      toast.success(result.message);
    },

    onError: () => {
      return toast.error('Something went wrong, try again later!');
    },
  });
};

export const useGetBloomlists = (orderBy: 'asc' | 'desc' = 'desc') => {
  return useQuery({
    queryKey: queryKeys.user.bloomlists.list(orderBy),

    queryFn: async () => {
      const result = await getBloomlists(orderBy);

      if (!result.success) throw new Error(result.errorMessage);

      return result.data;
    },
  });
};

export const useDeleteBloomlist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteBloomlist,

    onSuccess: async (result) => {
      if (!result.success) return toast.error(result.errorMessage);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.bloomlists.all,
      });

      return toast.success(result.message);
    },

    onError: () => {
      return toast.error('Something went wrong, try again later.');
    },
  });
};

export const useEditBloomlist = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: editBloomlist,

    onSuccess: async (result) => {
      if (!result.success) return toast.error(result.errorMessage);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.bloomlists.all,
      });

      return toast.success(result.message);
    },

    onError: () => {
      return toast.error('Something went wrong, try again later');
    },
  });
};

export const useGetBloomlistTitle = (id: string) => {
  return useQuery({
    queryKey: queryKeys.user.bloomlists.byId(id),

    queryFn: async () => {
      const result = await getBloomlistTitle(id);

      if (!result) throw new Error('Something went wrong, try again later');

      return result;
    },
  });
};
