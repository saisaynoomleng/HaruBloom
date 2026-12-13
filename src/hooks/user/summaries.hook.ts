'use client';

import { createSummary } from '@/actions/sub-agents/summarize.action';
import { getAllSummaries } from '@/actions/user/summaries.action';
import type { GetAllSummariesQueryProps } from '@/db/query/summaries.query';
import { queryKeys } from '@/lib/queryKeys';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export const useCreateSummary = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSummary,

    onSuccess: async (result) => {
      if (!result.success) throw new Error(result.errorMessage);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.summaries.all,
      });

      return toast.success(result.message);
    },

    onError: () => {
      throw new Error('Something went wrong, try again later.');
    },
  });
};

export const useGetAllSummaries = ({
  isFeatured,
  sortByDate,
  limit,
}: Omit<GetAllSummariesQueryProps, 'userId'>) => {
  return useQuery({
    queryKey: queryKeys.user.summaries.list({ sortByDate, limit, isFeatured }),

    queryFn: async () => {
      const result = await getAllSummaries({ isFeatured, sortByDate, limit });

      if (!result.success) throw new Error(result.errorMessage);

      return result.data;
    },
  });
};
