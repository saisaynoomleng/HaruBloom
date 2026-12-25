'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { queryKeys } from '@/lib/queryKeys';
import { SaveVocabulary } from '../../actions/ai/saveVocabulary.action';

export const useSaveVocabulary = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: SaveVocabulary,

    onSuccess: async (result) => {
      if (!result.success) {
        throw new Error(result.errorMessage);
      }

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.vocabulary.all,
      });

      return toast.success(result.message);
    },

    onError: () => {
      toast.error('Something went wrong, try again later.');
    },
  });
};
