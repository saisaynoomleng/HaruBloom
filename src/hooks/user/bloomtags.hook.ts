'use client';

import { createBloomtag, getUserTags } from '@/actions/user/bloomtag.action';
import { queryKeys } from '@/lib/queryKeys';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export const useGetUserTags = () => {
  return useQuery({
    queryKey: queryKeys.user.tags.all,

    queryFn: async () => {
      const result = await getUserTags();

      return result;
    },
  });
};

export const useCreateBloomtag = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBloomtag,

    onSuccess: async (result) => {
      if (!result.success) return toast.error(result.errorMessage);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.tags.all,
      });

      return toast.success(result.message);
    },

    onError: () => {
      return toast.error('Something went wrong, try again later.');
    },
  });
};
