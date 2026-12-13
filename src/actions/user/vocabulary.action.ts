'use server';

import {
  getAllVocabularyQuery,
  type GetAllVocabularyQueryProps,
  type GetAllVocabularyResult,
} from '@/db/query/vocabulary.query';
import type { ActionResponseWithData } from '@/lib/types';
import { getUserAuth } from '../auth.action';

export const getAllVocabulary = async ({
  limit,
  sortAlphabet,
  sortDate,
  isFeatured,
  tagId,
}: Omit<GetAllVocabularyQueryProps, 'userId'>): Promise<
  ActionResponseWithData<GetAllVocabularyResult>
> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const result = await getAllVocabularyQuery({
      limit,
      sortAlphabet,
      sortDate,
      isFeatured,
      tagId,
      userId: user.id,
    });

    if (!result) {
      return {
        success: false,
        errorMessage: 'Cannot get vocabulary, try again later.',
      };
    }

    return {
      success: true,
      data: result,
    };
  } catch (error) {
    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
