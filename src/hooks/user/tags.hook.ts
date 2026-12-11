'use client';

import { getUserTags } from '@/actions/user/tags.action';
import { queryKeys } from '@/lib/queryKeys';
import { useQuery } from '@tanstack/react-query';

export const useGetUserTags = () => {
  return useQuery({
    queryKey: queryKeys.user.tags.all,

    queryFn: async () => {
      const result = await getUserTags();

      return result;
    },
  });
};
