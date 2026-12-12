'use client';

import { createFlashcard } from '@/actions/sub-agents/flashcard.action';
import {
  addTagToFlashcard,
  deleteFlashcard,
  getAllFlashcard,
  getFlashcardDetail,
  removeFeaturedFlashcard,
  removeTagFromFlashcard,
  setFeaturedFlashcard,
  type GetAllFlashCardProps,
} from '@/actions/user/flashcard.action';
import { queryKeys } from '@/lib/queryKeys';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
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

export const useGetAllFlashcards = ({
  difficulty,
  limit = 12,
  orderBy,
  tag,
  isFeatured,
}: GetAllFlashCardProps) => {
  return useQuery({
    queryKey: queryKeys.user.flashcards.list({
      limit,
      orderBy,
      tag,
      difficulty,
      isFeatured,
    }),

    queryFn: async () => {
      const result = await getAllFlashcard({
        orderBy,
        limit,
        tag,
        difficulty,
        isFeatured,
      });

      if (!result.success) throw new Error(result.errorMessage);

      return result.data;
    },
  });
};

export const useDeleteFlashcard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteFlashcard,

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

export const useSetFeaturedFlashcard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: setFeaturedFlashcard,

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

export const useRemoveFeaturedFlashcard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeFeaturedFlashcard,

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

export const useGetFlashcardDetail = (id: string) => {
  return useQuery({
    queryKey: queryKeys.user.flashcards.byId(id),

    queryFn: async () => {
      const result = await getFlashcardDetail({ flashcardId: id });

      if (!result.success) throw new Error(result.errorMessage);

      return result.data;
    },
  });
};

export const useAddTagToFlashcard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addTagToFlashcard,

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

export const useRemoveTagFromFlashcard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeTagFromFlashcard,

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
