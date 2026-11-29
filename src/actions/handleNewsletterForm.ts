'use server';

import { renderNewsletterEmail } from '@/components/emails/templates/NewsletterEmail';
import db from '@/db';
import { NewsletterTable } from '@/db/schema';
import { emailClient } from '@/lib/email-client';
import { env } from '@/lib/env/server';
import type { ActionResponseWithData } from '@/lib/types';
import {
  NewsletterFormSchema,
  type NewsletterFormInput,
} from '@/lib/zod-schema';
import { SendEmailCommand } from '@aws-sdk/client-ses';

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

    try {
      const html = await renderNewsletterEmail({ email: subscribe.email });

      await emailClient.send(
        new SendEmailCommand({
          Source: env.NOREPLY_EMAIL,

          Destination: {
            ToAddresses: [subscribe.email],
          },

          Message: {
            Subject: {
              Data: `You're in! Welcome to the HaruBloom newsletter`,
              Charset: 'utf-8',
            },

            Body: {
              Html: {
                Data: html,
                Charset: 'utf-8',
              },
            },
          },
        }),
      );
    } catch (error) {
      console.error('Newsletter email error', error);

      return {
        success: false,
        errorMessage: 'Failed to sent an email.',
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
