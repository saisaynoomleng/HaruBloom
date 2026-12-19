'use server';

import { getUserAuth } from '@/actions/auth.action';
import type { ActionResponse } from '@/lib/types';
import {
  GenerateVocabularyOutput,
  type GenerateVocabularyResult,
} from '../schemas/vocabulary.schema';
import db from '@/db';
import { VocabularyTable } from '@/db/schema';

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
      console.error(
        'Save Vocabualry data error',
        result.error.issues[0].message,
      );

      return {
        success: false,
        errorMessage: 'Invalid generate data',
      };
    }

    const {
      name,
      contexts,
      partOfSpeech,
      phoneticInBurmese,
      phoneticInEnglish,
      level,
      difficulty,
      definitions,
      usages,
      examples,
      wordFamilies,
      collocations,
      synonyms,
      antonyms,
      frequency,
    } = result.data;

    const [saveVocab] = await db
      .insert(VocabularyTable)
      .values({
        userId: authData.user.id,
        name,
        contexts: [...contexts],
        partOfSpeech,
        phoneticInBurmese,
        phoneticInEnglish,
        level,
        difficulty,
        definitions: [...definitions],
        usages: [...usages],
        examples: [...examples],
        wordFamilies: [...wordFamilies],
        collocations: [...collocations],
        synonyms: [...synonyms],
        antonyms: [...antonyms],
        frequency,
        addedBy: 'haru',
      })
      .returning({ id: VocabularyTable.id });

    if (!saveVocab) {
      return {
        success: false,
        errorMessage: 'Cannot save vocabulary right now, try again later.',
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
