'use server';

import ReportIssueEmail from '@/components/emails/templates/ReportIssueEmail';
import db from '@/db';
import { ReportIssueTable } from '@/db/schema';
import { env } from '@/lib/env/server';
import { resend } from '@/lib/resend';
import type { ActionResponse } from '@/lib/types';
import {
  type ReportIssueFormInput,
  ReportIssueFormSchema,
} from '@/lib/zod-schema';
import { getUserAuth } from '../auth.action';

export const createReportIssue = async (
  data: ReportIssueFormInput,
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
      const html = ReportIssueEmail({
        name: user.username ?? user.name,
        email: user.email,
        title,
      });

      const { error } = await resend.emails.send({
        from: `HaruBloom <${env.NOREPLY_EMAIL}>`,
        to: [user.email],
        subject: `We got your report`,
        react: html,
      });

      if (error) {
        console.error('reportIssue Resend error', error);

        return {
          success: false,
          errorMessage: 'Something went wrong, try again later.',
        };
      }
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
