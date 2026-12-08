'use client';

import { createBloomlist } from '@/actions/user/bloomlist.action';
import { queryKeys } from '@/lib/queryKeys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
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
