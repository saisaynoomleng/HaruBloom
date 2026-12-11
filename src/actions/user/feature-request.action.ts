'use server';

import type { ActionResponseWithData } from '@/lib/types';
import {
  FeatureRequestFormSchema,
  type FeatureRequestFormInput,
} from '@/lib/zod-schema';
import { getUserAuthQuery } from '../auth.action';
import db from '@/db';
import { FeatureRequestTable } from '@/db/schema';
import { renderFeatureRequestEmail } from '@/components/emails/templates/FeatureRequestEmail';
import { emailClient } from '@/lib/email-client';
import { SendEmailCommand } from '@aws-sdk/client-ses';
import { env } from '@/lib/env/server';

export const createFeatureRequest = async (
  data: FeatureRequestFormInput,
): Promise<ActionResponseWithData<FeatureRequestFormInput>> => {
  try {
    const authData = await getUserAuthQuery();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const result = FeatureRequestFormSchema.safeParse(data);

    if (!result.success) {
      const error = result.error.issues[0];

      return {
        success: false,
        errorMessage: 'Invalid form data',
        ...(error.path && {
          field: error.path.join('.') as keyof FeatureRequestFormInput,
        }),
      };
    }

    const { title, category, body } = result.data;

    const [feature] = await db
      .insert(FeatureRequestTable)
      .values({
        userId: user.id,
        usernameSnapshot: user.username ?? user.name,
        title,
        category,
        body,
        status: 'new',
      })
      .returning();

    if (!feature) {
      return {
        success: false,
        errorMessage: 'Error submitting feature request.',
      };
    }

    try {
      const html = await renderFeatureRequestEmail({
        name: user.username ?? user.name,
        title: feature.title,
      });

      await emailClient.send(
        new SendEmailCommand({
          Source: env.NOREPLY_EMAIL,

          Destination: {
            ToAddresses: [user.email],
          },

          Message: {
            Subject: {
              Data: `Thanks for your idea!`,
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
      console.error(`createFeatureRequest email error`);

      return {
        success: false,
        errorMessage: 'Email was not sent',
      };
    }

    return {
      success: true,
      message: 'Thanks for your idea!',
    };
  } catch (error) {
    console.error(`createFeatureRequest action error`, error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later',
    };
  }
};
