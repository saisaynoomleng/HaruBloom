'use server';

import type { ActionResponse } from '@/lib/types';
import type { NewsletterFormInput } from '@/lib/zod-schema';

export const handleNewsletterForm = async (
  data: NewsletterFormInput,
): Promise<ActionResponse<NewsletterFormInput>> => {
  try {
    return {
      success: true,
      message: 'Thank you for your subscription!',
    };
  } catch (error) {
    console.error('handleNewsletterForm error', error);
    return {
      success: false,
      errorMessage: 'Something went wrong, try again later',
    };
  }
};
