'use client';

import {
  removeFeaturedVocabulary,
  setFeaturedVocabulary,
} from '@/actions/user/vocabulary.action';
import { queryKeys } from '@/lib/queryKeys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export const useSetFeaturedVocabulary = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: setFeaturedVocabulary,

    onSuccess: async (result) => {
      if (!result.success) throw new Error(result.errorMessage);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.vocabulary.all,
      });

      return toast.success(result.message);
    },

    onError: () => {
      throw new Error('Something went wrong, try again later.');
    },
  });
};

export const useRemoveFeaturedVocabulary = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeFeaturedVocabulary,

    onSuccess: async (result) => {
      if (!result.success) throw new Error(result.errorMessage);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.vocabulary.all,
      });

      return toast.success(result.message);
    },

    onError: () => {
      throw new Error('Something went wrong, try again later.');
    },
  });
};
