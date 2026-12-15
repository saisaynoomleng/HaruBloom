'use server';

import { and, eq } from 'drizzle-orm';
import db from '@/db';
import {
  type GetAllSummariesQueryProps,
  getAllSummariesQuery,
  getSummaryDetailQuery,
  type getSummaryDetailQueryResult,
} from '@/db/query/summaries.query';
import { SummaryTable } from '@/db/schema';
import { type SummaryResult, SummarySchema } from '@/lib/data-access-schema';
import type { ActionResponse, ActionResponseWithData } from '@/lib/types';
import { getUserAuth } from '../auth.action';

export const getAllSummaries = async ({
  isFeatured,
  sortByDate,
  limit,
}: Omit<GetAllSummariesQueryProps, 'userId'>): Promise<
  ActionResponseWithData<SummaryResult>
> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const result = await getAllSummariesQuery({
      userId: authData.user.id,
      isFeatured,
      sortByDate,
      limit,
    });

    const validatedResult = SummarySchema.safeParse(result);

    if (!validatedResult.success) {
      console.error(validatedResult.error.issues[0].message);

      return {
        success: false,
        errorMessage: 'Invalid response body.',
      };
    }

    return {
      success: true,
      data: validatedResult.data,
    };
  } catch (error) {
    console.error('getAllSummaries error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const setFeaturedSummary = async (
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

    const { user } = authData;

    const [setFeatured] = await db
      .update(SummaryTable)
      .set({
        isFeatured: true,
        updatedAt: new Date(),
      })
      .where(and(eq(SummaryTable.userId, user.id), eq(SummaryTable.id, id)))
      .returning({ id: SummaryTable.id });

    if (!setFeatured) {
      return {
        success: false,
        errorMessage:
          'Cannot set this summary as fatured right now, try again later.',
      };
    }

    return {
      success: true,
      message: 'Summary set as featured successfully.',
    };
  } catch (error) {
    console.error('setFeaturedSummary error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const removeFeaturedSummary = async (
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

    const { user } = authData;

    const [setFeatured] = await db
      .update(SummaryTable)
      .set({
        isFeatured: false,
        updatedAt: new Date(),
      })
      .where(and(eq(SummaryTable.userId, user.id), eq(SummaryTable.id, id)))
      .returning({ id: SummaryTable.id });

    if (!setFeatured) {
      return {
        success: false,
        errorMessage:
          'Cannot remove this summary from fatured list right now, try again later.',
      };
    }

    return {
      success: true,
      message: 'Summary remove from featured list successfully.',
    };
  } catch (error) {
    console.error('removeFeaturedSummary error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const deleteSummary = async (id: string): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const [deleteSummary] = await db
      .delete(SummaryTable)
      .where(and(eq(SummaryTable.userId, user.id), eq(SummaryTable.id, id)))
      .returning({ id: SummaryTable.id });

    if (!deleteSummary) {
      return {
        success: false,
        errorMessage: 'Cannot delete a summary right now, try agian later.',
      };
    }

    return {
      success: true,
      message: 'Summary deleted successfully.',
    };
  } catch (error) {
    console.error('deleteSummary error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const addTagToSummary = async ({
  summaryId,
  tagId,
}: {
  summaryId: string;
  tagId: string;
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
      .update(SummaryTable)
      .set({
        tagId,
      })
      .where(
        and(eq(SummaryTable.userId, user.id), eq(SummaryTable.id, summaryId)),
      )
      .returning({ id: SummaryTable.id });

    if (!addTag) {
      return {
        success: false,
        errorMessage:
          'Cannot add Bloomtag to the summary right now, try again later.',
      };
    }

    return {
      success: true,
      message: 'Bloomtag added to the summary.',
    };
  } catch (error) {
    console.error('addTagToSummary error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const removeTagFromSummary = async ({
  summaryId,
}: {
  summaryId: string;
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

    const [removeTag] = await db
      .update(SummaryTable)
      .set({
        tagId: null,
      })
      .where(
        and(eq(SummaryTable.userId, user.id), eq(SummaryTable.id, summaryId)),
      )
      .returning({ id: SummaryTable.id });

    if (!removeTag) {
      return {
        success: false,
        errorMessage:
          'Cannot remove Bloomtag from the summary right now, try again later.',
      };
    }

    return {
      success: true,
      message: 'Bloomtag added to the summary.',
    };
  } catch (error) {
    console.error('removeTagFromSummary error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const getSummaryDetail = async ({
  summaryId,
}: {
  summaryId: string;
}): Promise<ActionResponseWithData<getSummaryDetailQueryResult>> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const result = await getSummaryDetailQuery({ summaryId, userId: user.id });

    if (!result) {
      return {
        success: false,
        errorMessage: 'Summary not found, try again later.',
      };
    }

    return {
      success: true,
      data: result,
    };
  } catch (error) {
    console.error('getSummaryDetail error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
