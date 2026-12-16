'use server';

import FeatureRequestEmail from '@/components/emails/templates/FeatureRequestEmail';
import db from '@/db';
import { FeatureRequestTable } from '@/db/schema';
import { env } from '@/lib/env/server';
import { resend } from '@/lib/resend';
import type { ActionResponse } from '@/lib/types';
import {
  type FeatureRequestFormInput,
  FeatureRequestFormSchema,
} from '@/lib/zod-schema';
import { getUserAuth } from '../auth.action';

export const createFeatureRequest = async (
  data: FeatureRequestFormInput,
): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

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
      const html = FeatureRequestEmail({
        name: user.username ?? user.name,
        title: feature.title,
      });

      const { error } = await resend.emails.send({
        from: `HaruBloom <${env.NOREPLY_EMAIL}>`,
        to: [user.email],
        subject: `Thanks for your idea!`,
        react: html,
      });

      if (error) {
        console.error(`featureRequest Resend error`, error);

        return {
          success: false,
          errorMessage: 'Something went wrong, try again later.',
        };
      }
    } catch (error) {
      console.error(`createFeatureRequest email error`, error);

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
