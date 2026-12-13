'use server';

import {
  getAllVocabularyQuery,
  type GetAllVocabularyQueryProps,
  type GetAllVocabularyResult,
} from '@/db/query/vocabulary.query';
import type { ActionResponse, ActionResponseWithData } from '@/lib/types';
import { getUserAuth } from '../auth.action';
import db from '@/db';
import { VocabularyTable } from '@/db/schema';
import { and, eq } from 'drizzle-orm';

export const getAllVocabulary = async ({
  limit,
  sortAlphabet,
  sortDate,
  isFeatured,
  tag: tagId,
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
      tag: tagId,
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

export const deleteVocabulary = async (id: string): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const [deleteVocab] = await db
      .delete(VocabularyTable)
      .where(
        and(eq(VocabularyTable.userId, user.id), eq(VocabularyTable.id, id)),
      )
      .returning({ id: VocabularyTable.id });

    if (!deleteVocab) {
      return {
        success: false,
        errorMessage: 'Cannot delete vocabulary right now, try again later.',
      };
    }

    return {
      success: true,
      message: 'Vocabulary deleted successfully.',
    };
  } catch (error) {
    console.error('deleteVocabulary error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later',
    };
  }
};
