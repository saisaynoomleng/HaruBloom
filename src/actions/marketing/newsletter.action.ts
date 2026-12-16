'use server';

import NewsletterEmail from '@/components/emails/templates/NewsletterEmail';
import db from '@/db';
import { NewsletterTable } from '@/db/schema';
import { env } from '@/lib/env/server';
import type { ActionResponse } from '@/lib/types';
import {
  type NewsletterFormInput,
  NewsletterFormSchema,
} from '@/lib/zod-schema';
import { resend } from '@/lib/resend';

export const createNewsletter = async (
  data: NewsletterFormInput,
): Promise<ActionResponse> => {
  try {
    const result = NewsletterFormSchema.safeParse(data);

    if (!result.success) {
      console.error(
        'createNewsletter form data error',
        result.error.issues[0].message,
      );

      return {
        success: false,
        errorMessage: 'Invalid request body.',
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

    try {
      const html = NewsletterEmail({ email });

      const { data, error } = await resend.emails.send({
        from: `HaruBloom <${env.SUPPORT_EMAIL}>`,
        to: [email],
        replyTo: env.REPLY_TO_EMAIL,
        subject: `You're in! Welcome to HaruBloom Newsletter`,
        react: html,
      });

      if (error) {
        console.error('newsletterEmail error', error);

        return {
          success: false,
          errorMessage: 'Something went wrong, try again later.',
        };
      }
    } catch (error) {
      console.error('Resend error', error);

      return {
        success: false,
        errorMessage: 'Something went wrong, try again later.',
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
