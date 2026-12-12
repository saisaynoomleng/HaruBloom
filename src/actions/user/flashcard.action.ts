'use server';

import {
  getAllFlashcardsQuery,
  getFlashcardDetailQuery,
  type FlashcardDetailResult,
  type GetAllFlashcardQueryProps,
} from '@/db/query/flashcards.query';
import { getUserAuth } from '../auth.action';
import type { ActionResponse, ActionResponseWithData } from '@/lib/types';
import {
  FlashcardSchema,
  type FlashcardResult,
} from '@/lib/data-access-schema';
import db from '@/db';
import { FlashcardTable } from '@/db/schema';
import { and, eq } from 'drizzle-orm';

export type GetAllFlashCardProps = Omit<GetAllFlashcardQueryProps, 'userId'>;

export const getAllFlashcard = async ({
  orderBy = 'desc',
  tag,
  limit = 12,
  difficulty,
  isFeatured,
}: GetAllFlashCardProps): Promise<ActionResponseWithData<FlashcardResult>> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const result = await getAllFlashcardsQuery({
      orderBy,
      userId: user.id,
      limit,
      tag,
      difficulty,
      isFeatured,
    });

    const validated = FlashcardSchema.safeParse(result);

    if (!validated.success) {
      console.error(validated.error.issues[0]);

      return {
        success: false,
        errorMessage: 'Invalid Response body',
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
    };
  }
};

export const deleteFlashcard = async (id: string): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const [deleteFlashcard] = await db
      .delete(FlashcardTable)
      .where(
        and(
          eq(FlashcardTable.userId, authData.user.id),
          eq(FlashcardTable.id, id),
        ),
      )
      .returning({ id: FlashcardTable.id });

    if (!deleteFlashcard) {
      return {
        success: false,
        errorMessage: 'Cannot delete a flashcard right now, try again later.',
      };
    }

    return {
      success: true,
      message: 'Flashcard deleted successfully',
    };
  } catch (error) {
    console.error('deleteFlashcard error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const setFeaturedFlashcard = async (
  id: string,
): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const [setFeature] = await db
      .update(FlashcardTable)
      .set({ isFeatured: true, updatedAt: new Date() })
      .where(
        and(
          eq(FlashcardTable.userId, authData.user.id),
          eq(FlashcardTable.id, id),
        ),
      )
      .returning({ id: FlashcardTable.id });

    if (!setFeature) {
      return {
        success: false,
        errorMessage: 'Cannot add to featured list right now, try again later.',
      };
    }

    return {
      success: true,
      message: 'Added to Featured list successfully',
    };
  } catch (error) {
    console.error('setFeatureFlashcard error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const removeFeaturedFlashcard = async (
  id: string,
): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const [setFeature] = await db
      .update(FlashcardTable)
      .set({ isFeatured: false, updatedAt: new Date() })
      .where(
        and(
          eq(FlashcardTable.userId, authData.user.id),
          eq(FlashcardTable.id, id),
        ),
      )
      .returning({ id: FlashcardTable.id });

    if (!setFeature) {
      return {
        success: false,
        errorMessage:
          'Cannot remove from featured list right now, try again later.',
      };
    }

    return {
      success: true,
      message: 'Removed from featured list successfully.',
    };
  } catch (error) {
    console.error('removeFeatureFlashcard error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const getFlashcardDetail = async ({
  flashcardId,
}: {
  flashcardId: string;
}): Promise<ActionResponseWithData<FlashcardDetailResult>> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const result = await getFlashcardDetailQuery({
      flashcardId,
      userId: user.id,
    });

    if (!result) {
      return {
        success: false,
        errorMessage: 'Error getting flashcard detail',
      };
    }

    return {
      success: true,
      message: 'flashcard details',
      data: result,
    };
  } catch (error) {
    console.error('getFlashcardDetail error', error);

    return {
      success: false,
      errorMessage: 'Invalid response body',
    };
  }
};

export const addTagToFlashcard = async ({
  tagId,
  flashcardId,
}: {
  tagId: string;
  flashcardId: string;
}): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const [addTag] = await db
      .update(FlashcardTable)
      .set({
        tagId,
      })
      .where(
        and(
          eq(FlashcardTable.id, flashcardId),
          eq(FlashcardTable.userId, user.id),
        ),
      )
      .returning({ id: FlashcardTable.id });

    if (!addTag) {
      return {
        success: false,
        errorMessage:
          'Cannot add a tag to a flashcard right now, try again later.',
      };
    }

    return {
      success: true,
      message: 'Tag added to a flashcard',
    };
  } catch (error) {
    console.error('addTagToFlashcard error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const removeTagFromFlashcard = async ({
  flashcardId,
}: {
  flashcardId: string;
}): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const [addTag] = await db
      .update(FlashcardTable)
      .set({
        tagId: null,
      })
      .where(
        and(
          eq(FlashcardTable.id, flashcardId),
          eq(FlashcardTable.userId, user.id),
        ),
      )
      .returning({ id: FlashcardTable.id });

    if (!addTag) {
      return {
        success: false,
        errorMessage:
          'Cannot remove a tag from a flashcard right now, try again later.',
      };
    }

    return {
      success: true,
      message: 'Tag removed from a flashcard',
    };
  } catch (error) {
    console.error('removeTagFromFlashcard error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
