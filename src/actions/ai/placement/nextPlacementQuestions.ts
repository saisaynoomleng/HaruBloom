'use server';

import { requireUserAuth } from '@/actions/auth.action';
import db from '@/db';
import { getPlacementAttemptQuery } from '@/db/query/placement-attempts.query';
import {
  getPlacementQuestionQuery,
  type GetPlacementQuestionResult,
} from '@/db/query/placement-questions.query';
import { PlacementAttemptTable } from '@/db/schema';
import type { ActionResponseWithData } from '@/lib/types';
import { and, eq } from 'drizzle-orm';

export const nextPlacementQuestion = async ({
  attemptId,
}: {
  attemptId: string;
}): Promise<ActionResponseWithData<GetPlacementQuestionResult>> => {
  try {
    const { user } = await requireUserAuth();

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

    if (
      attempt.status !== 'in_progress' &&
      attempt.deadlineAt > new Date().getTime()
    ) {
      return {
        success: false,
        errorMessage: `You've already taken the test.`,
      };
    }

    const [updateAttempt] = await db
      .update(PlacementAttemptTable)
      .set({
        currentPosition:
          attempt.currentPosition > 20
            ? attempt.currentPosition + 1
            : attempt.currentPosition,
      })
      .where(
        and(
          eq(PlacementAttemptTable.id, attempt.id),
          eq(PlacementAttemptTable.userId, user.id),
        ),
      )
      .returning({
        id: PlacementAttemptTable.id,
        currentPosition: PlacementAttemptTable.currentPosition,
      });

    if (!updateAttempt) {
      return {
        success: false,
        errorMessage: 'Cannot take the test right now, try again later.',
      };
    }

    const result = await getPlacementQuestionQuery({
      attemptId: updateAttempt.id,
      position: updateAttempt.currentPosition,
    });

    if (!result) {
      return {
        success: false,
        errorMessage: 'Question not found, try again later.',
      };
    }

    return {
      success: true,
      data: result,
    };
  } catch (error) {
    console.error('nextPlacementQuestion error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later',
    };
  }
};
