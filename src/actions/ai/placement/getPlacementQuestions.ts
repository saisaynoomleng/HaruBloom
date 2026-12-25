'use server';

import type { ActionResponseWithData } from '@/lib/types';
import { getUserAuth } from '../../auth.action';
import {
  getPlacementQuestionQuery,
  type GetPlacementQuestionResult,
} from '@/db/query/placement-questions.query';
import { getPlacementAttemptQuery } from '@/db/query/placement-attempts.query';

export const getPlacementQuestions = async ({
  attemptId,
}: {
  attemptId: string;
}): Promise<ActionResponseWithData<GetPlacementQuestionResult>> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized!',
      };
    }

    const { user } = authData;

    const attempt = await getPlacementAttemptQuery({
      userId: user.id,
      attemptId,
    });

    if (!attempt) {
      return {
        success: false,
        errorMessage: 'Cannot take a test right now, try again later',
      };
    }

    if (attempt.status !== 'in_progress') {
      return {
        success: false,
        errorMessage: "You've already taken this test",
      };
    }

    const result = await getPlacementQuestionQuery({
      attemptId: attempt.id,
      position: attempt.currentPosition,
    });

    if (!result) {
      return {
        success: false,
        errorMessage: 'Questions not found',
      };
    }

    return {
      success: true,
      data: result,
    };
  } catch (error) {
    console.error('getPlacementQuestions error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later',
    };
  }
};
