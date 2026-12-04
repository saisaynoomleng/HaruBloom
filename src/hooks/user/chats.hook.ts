'use client';

import { getAllChats } from '@/actions/user/chat.action';
import { queryKeys } from '@/lib/queryKeys';
import { useQuery } from '@tanstack/react-query';

export const useGetAllChats = () => {
  return useQuery({
    queryFn: getAllChats,
    queryKey: queryKeys.user.chats.all,
  });
};
