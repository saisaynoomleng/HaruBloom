'use server';

import {
  getAllFlashcardsQuery,
  type GetAllFlashcardQueryProps,
} from '@/db/query/flashcards.query';
import { getUserAuth } from '../auth.action';
import type { ActionResponseWithData } from '@/lib/types';
import {
  FlashcardSchema,
  type FlashcardResult,
} from '@/lib/data-access-schema';

export type GetAllFlashCardProps = Omit<GetAllFlashcardQueryProps, 'userId'>;

export const getAllFlashcard = async ({
  orderBy = 'desc',
  tag,
  limit = 12,
  difficulty,
}: GetAllFlashCardProps): Promise<ActionResponseWithData<FlashcardResult>> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
        data: { hasMore: false, rows: [] },
      };
    }

    const { user } = authData;

    const result = await getAllFlashcardsQuery({
      orderBy,
      userId: user.id,
      limit,
      tag,
      difficulty,
    });

    const validated = FlashcardSchema.safeParse(result);

    if (!validated.success) {
      console.error(validated.error.issues[0]);

      return {
        success: false,
        errorMessage: 'Invalid Response body',
        data: { hasMore: false, rows: [] },
      };
    }

    const validatedData = validated.data;

    return {
      success: true,
      message: 'flashcards',
      data: validatedData,
    };
  } catch (error) {
    console.error('getAllFlashcard error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
      data: { hasMore: false, rows: [] },
    };
  }
};
