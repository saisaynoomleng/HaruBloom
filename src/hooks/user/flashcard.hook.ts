'use client';

import { createFlashcard } from '@/actions/sub-agents/flashcard.action';
import { queryKeys } from '@/lib/queryKeys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export const useCreateFlashcard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createFlashcard,

    onSuccess: async (result) => {
      if (!result.success) return toast.error(result.errorMessage);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.flashcards.all,
      });

      return toast.success(result.message);
    },

    onError: () => {
      return toast.error('Something went wrong, try again later');
    },
  });
};
