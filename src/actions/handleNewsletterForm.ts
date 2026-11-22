'use server';

import db from '@/db';
import { NewsletterTable } from '@/db/schema';
import type { ActionResponseWithData } from '@/lib/types';
import {
  NewsletterFormSchema,
  type NewsletterFormInput,
} from '@/lib/zod-schema';

export const handleNewsletterForm = async (
  data: NewsletterFormInput,
): Promise<ActionResponseWithData<NewsletterFormInput>> => {
  try {
    const result = NewsletterFormSchema.safeParse(data);

    if (!result.success) {
      return {
        success: false,
        errorMessage: 'Something went wrong, try again later.',
        field: result.error.issues[0].path.join(
          '.',
        ) as keyof NewsletterFormInput,
      };
    }

    const { email } = result.data;

    const [subscribe] = await db
      .insert(NewsletterTable)
      .values({
        email,
      })
      .onConflictDoNothing({ target: NewsletterTable.email })
      .returning({ email: NewsletterTable.email, id: NewsletterTable.id });

    if (!subscribe) {
      return {
        success: true,
        message: 'You are already in our list!',
      };
    }

    return {
      success: true,
      message: 'Thank you for your subscription!',
    };
  } catch (error) {
    console.error('handleNewsletterForm error', error);
    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
