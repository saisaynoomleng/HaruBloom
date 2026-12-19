'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { SaveVocabulary } from '../actions/saveVocabulary.action';
import { queryKeys } from '@/lib/queryKeys';
import { toast } from 'sonner';

export const useSaveVocabulary = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: SaveVocabulary,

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
