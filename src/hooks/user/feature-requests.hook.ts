'use client';

import { createFeatureRequest } from '@/actions/user/feature-request.action';
import { queryKeys } from '@/lib/queryKeys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export const useCreateFeatureRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createFeatureRequest,

    onSuccess: async (result) => {
      if (!result.success) {
        return toast.error(result.errorMessage);
      }

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.featureRequests.all,
      });

      return toast.success(result.message);
    },

    onError: () => {
      toast.error('Something went wrong, try again later.');
    },
  });
};
