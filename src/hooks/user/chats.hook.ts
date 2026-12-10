'use client';

import {
  deleteChat,
  getAllChats,
  getAllChatsForPage,
  pinChat,
  unPinChat,
} from '@/actions/user/chat.action';
import { queryKeys } from '@/lib/queryKeys';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export const useGetAllChats = () => {
  return useQuery({
    queryKey: queryKeys.user.chats.all,

    queryFn: async () => {
      const result = await getAllChats();

      if (!result.success) throw new Error(result.errorMessage);

      return result.data;
    },
  });
};

export const useGetAllChatsForPage = ({
  filterBy,
  orderBy,
}: {
  filterBy: 'pinned' | 'all';
  orderBy: 'asc' | 'desc';
}) => {
  return useQuery({
    queryKey: queryKeys.user.chats.list({ filterBy, orderBy }),

    queryFn: async () => {
      const result = await getAllChatsForPage({ filterBy, orderBy });

      if (!result.success) throw new Error(result.errorMessage);

      return result.data;
    },
  });
};

export const useDeleteChat = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteChat,

    onSuccess: async (result) => {
      if (!result.success) return toast.error(result.errorMessage);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.chats.all,
      });

      return toast.success(result.message);
    },

    onError: () => {
      return toast.error('Something went wrong, try again later.');
    },
  });
};

export const usePinChat = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: pinChat,

    onSuccess: async (result) => {
      if (!result.success) return toast.error(result.errorMessage);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.chats.all,
      });

      return toast.success(result.message);
    },

    onError: () => {
      return toast.error('Something went wrong, try again later.');
    },
  });
};

export const useUnPinChat = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: unPinChat,

    onSuccess: async (result) => {
      if (!result.success) return toast.error(result.errorMessage);

      await queryClient.invalidateQueries({
        queryKey: queryKeys.user.chats.all,
      });

      return toast.success(result.message);
    },

    onError: () => {
      return toast.error('Something went wrong, try again later.');
    },
  });
};
