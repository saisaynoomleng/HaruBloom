'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { createReportIssue } from '@/actions/user/report-issue.action';
import { queryKeys } from '@/lib/queryKeys';

export const useCreateReportIssue = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createReportIssue,

    onSuccess: async (result) => {
      if (!result.success) {
        return toast.error(result.errorMessage);
      }

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.reportIssues.all,
      });

      toast.success(result.message);
    },

    onError: () => {
      toast.error('Something went wrong, try again later.');
    },
  });
};
