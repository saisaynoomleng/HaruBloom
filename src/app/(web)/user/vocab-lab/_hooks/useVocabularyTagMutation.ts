'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  addTagToVocabulary,
  removeTagFromVocabulary,
} from '@/actions/user/vocabulary.action';
import { queryKeys } from '@/lib/queryKeys';

export const useAddTagToVocabulary = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addTagToVocabulary,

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

export const useRemoveTagFromVocabulary = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeTagFromVocabulary,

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
