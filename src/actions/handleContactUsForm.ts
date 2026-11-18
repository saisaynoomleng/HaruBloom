'use server';

import type { ActionResponse } from '@/lib/types';
import type { ContactUsFormInput, ContactUsFormOutput } from '@/lib/zod-schema';

export const handleContactUsForm = async (
  data: ContactUsFormInput,
): Promise<ActionResponse<ContactUsFormOutput>> => {
  try {
    return {
      success: true,
      message: 'Thank you for your contact, our team will be with you shortly!',
    };
  } catch (error) {
    console.error('handleContactUsForm error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
