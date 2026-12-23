'use client';

import { useQuery } from '@tanstack/react-query';
import { getVocabularyDetail } from '@/actions/user/vocabulary.action';
import { queryKeys } from '@/lib/queryKeys';

export const useGetVocabDetail = (id: string) => {
  return useQuery({
    queryKey: queryKeys.user.vocabulary.byId(id),

    queryFn: async () => {
      const result = await getVocabularyDetail(id);

      if (!result.success) throw new Error(result.errorMessage);

      return result.data;
    },
  });
};
