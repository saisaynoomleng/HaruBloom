'use client';

import { getAllChats, getAllChatsForPage } from '@/actions/user/chat.action';
import { queryKeys } from '@/lib/queryKeys';
import { useQuery } from '@tanstack/react-query';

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
