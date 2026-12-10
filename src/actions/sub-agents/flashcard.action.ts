'use server';

import type { ActionResponse } from '@/lib/types';
import { getUserAuth } from '../auth.action';

export const createFlashcard = async (): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    return {
      success: true,
      message: 'Flashcard created!',
    };
  } catch (error) {
    console.error('createFlashcard error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
