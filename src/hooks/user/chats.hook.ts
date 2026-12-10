'use client';

import { getAllChats } from '@/actions/user/chat.action';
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
