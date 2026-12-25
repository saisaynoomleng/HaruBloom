'use server';

import { getUserAuth } from '@/actions/auth.action';
import {
  GenerateVocabularyOutput,
  type GenerateVocabularyResult,
} from '@/ai/schemas/vocabulary.schema';
import db from '@/db';
import { VocabularyTable } from '@/db/schema';
import type { ActionResponse } from '@/lib/types';

import * as z from 'zod';

export const SaveVocabulary = async (
  data: GenerateVocabularyResult,
): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const result = GenerateVocabularyOutput.safeParse(data);

    if (!result.success) {
      console.error('Validation error:', z.flattenError(result.error));

      return {
        success: false,
        errorMessage: 'Invalid generate data',
      };
    }

    const [saveVocab] = await db
      .insert(VocabularyTable)
      .values({
        userId: authData.user.id,
        ...result.data,
        addedBy: 'haru',
      })
      .onConflictDoNothing()
      .returning({ id: VocabularyTable.id });

    if (!saveVocab) {
      return {
        success: true,
        message: 'You already saved this word.',
      };
    }

    return {
      success: true,
      message: 'Vocabulary saved!',
    };
  } catch (error) {
    console.error('saveVocabulary error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
