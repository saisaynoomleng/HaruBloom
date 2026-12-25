'use client';

import { generatePlacementQuestion } from '@/actions/ai/placement/generatePlacementQuestion.action';
import { queryKeys } from '@/lib/queryKeys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export const useGeneratePlacementQuestion = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: generatePlacementQuestion,

    onSuccess: async (result) => {
      if (!result.success) {
        return toast.error(result.errorMessage);
      }

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.cefrLevel.all,
      });

      router.push(`/placement-test/${result.attemptId}`);

      return;
    },

    onError: () => {
      throw new Error('Something went wrong, try again later');
    },
  });
};
