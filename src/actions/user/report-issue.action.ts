'use server';

import type { ActionResponse } from '@/lib/types';
import {
  ReportIssueFormSchema,
  type ReportIssueFormInput,
} from '@/lib/zod-schema';
import { getUserAuthQuery } from '../auth.action';
import db from '@/db';
import { ReportIssueTable } from '@/db/schema';
import { renderReportIssueEmail } from '@/components/emails/templates/ReportIssueEmail';
import { emailClient } from '@/lib/email-client';
import { SendEmailCommand } from '@aws-sdk/client-ses';
import { env } from '@/lib/env/server';

export const createReportIssue = async (
  data: ReportIssueFormInput,
): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuthQuery();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const result = ReportIssueFormSchema.safeParse(data);

    if (!result.success) {
      const error = result.error.issues[0];

      return {
        success: false,
        errorMessage: error.message,
      };
    }

    const { title, category, body } = result.data;

    const [issue] = await db
      .insert(ReportIssueTable)
      .values({
        userId: user.id,
        usernameSnapshot: user.username ?? '',
        title,
        category,
        body,
        status: 'new',
      })
      .returning();

    if (!issue) {
      return {
        success: false,
        errorMessage: 'Cannot submit the issue right now, try again later',
      };
    }

    try {
      const html = await renderReportIssueEmail({
        name: user.username ?? user.name,
        email: user.email,
        title,
      });

      await emailClient.send(
        new SendEmailCommand({
          Source: env.NOREPLY_EMAIL,

          Destination: {
            ToAddresses: [user.email],
          },

          Message: {
            Subject: {
              Data: `We got your report`,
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
      console.error('userCreateReportIssue error', error);
    }

    return {
      success: true,
      message: `Issue has been reported, sorry for your inconveniences. We'll look into it.`,
    };
  } catch (error) {
    console.error('createReportIssue error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later',
    };
  }
};
