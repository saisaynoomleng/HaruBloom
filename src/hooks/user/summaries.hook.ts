'use client';

import { createSummary } from '@/actions/sub-agents/summarize.action';
import {
  addTagToSummary,
  deleteSummary,
  getAllSummaries,
  getSummaryDetail,
  removeFeaturedSummary,
  removeTagFromSummary,
  setFeaturedSummary,
} from '@/actions/user/summaries.action';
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

export const useSetFeaturedSummary = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: setFeaturedSummary,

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

export const useRemoveFeaturedSummary = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeFeaturedSummary,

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

export const useDeleteSummary = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSummary,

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

export const useAddTagToSummary = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addTagToSummary,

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

export const useRemoveTagFromSummary = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeTagFromSummary,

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

export const useGetSummaryDetail = (id: string) => {
  return useQuery({
    queryKey: queryKeys.user.summaries.byId(id),

    queryFn: async () => {
      const result = await getSummaryDetail({ summaryId: id });

      if (!result.success) throw new Error(result.errorMessage);

      return result.data;
    },
  });
};
