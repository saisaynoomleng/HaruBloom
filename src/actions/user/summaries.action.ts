'use server';

import { SummarySchema, type SummaryResult } from '@/lib/data-access-schema';
import type { ActionResponseWithData } from '@/lib/types';
import { getUserAuth } from '../auth.action';
import {
  getAllSummariesQuery,
  type GetAllSummariesQueryProps,
} from '@/db/query/summaries.query';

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
