'use client';

import { getAllVocabulary } from '@/actions/user/vocabulary.action';
import type { GetAllVocabularyQueryProps } from '@/db/query/vocabulary.query';
import { queryKeys } from '@/lib/queryKeys';
import { useQuery } from '@tanstack/react-query';

export const useGetAllVocabulary = ({
  limit,
  sortAlphabet,
  sortDate,
  isFeatured,
  tag: tagId,
}: Omit<GetAllVocabularyQueryProps, 'userId'>) => {
  return useQuery({
    queryKey: queryKeys.user.vocabulary.list({
      limit,
      sortAlphabet,
      sortDate,
      isFeatured,
      tag: tagId,
    }),

    queryFn: async () => {
      const result = await getAllVocabulary({
        limit,
        sortAlphabet,
        sortDate,
        isFeatured,
        tag: tagId,
      });

      if (!result.success) throw new Error(result.errorMessage);

      return result.data;
    },
  });
};
