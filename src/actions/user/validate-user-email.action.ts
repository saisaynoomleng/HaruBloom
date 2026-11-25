'use server';

import { renderValidationEmail } from '@/components/emails/templates/ValidationEmail';
import { emailClient } from '@/lib/email-client';
import { env } from '@/lib/env/server';
import { toTitleCase } from '@/lib/formatter';
import type { ActionResponse } from '@/lib/types';
import { SendEmailCommand } from '@aws-sdk/client-ses';

type Purpose = 'email-verification' | 'change-email' | 'forget-password';
type validateUserEmailProps = {
  email: string;
  otp: string;
  purpose: Purpose;
};

const purposeText: Record<Purpose, string> = {
  'email-verification': 'verify your email and finish creating your account',
  'forget-password': 'reset your password',
  'change-email': 'confirm your new email address',
};

export const validateUserEmail = async ({
  email,
  otp,
  purpose,
}: validateUserEmailProps): Promise<ActionResponse> => {
  try {
    const html = await renderValidationEmail({ expiresAt: 15, otp, purpose });

    await emailClient.send(
      new SendEmailCommand({
        Source: env.NOREPLY_EMAIL,

        Destination: {
          ToAddresses: [email],
        },

        Message: {
          Subject: {
            Data: `${toTitleCase(purposeText[purpose])}`,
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

    return {
      success: true,
      message: 'Validation email sent!',
    };
  } catch (error) {
    console.error('validateUserEmail error', error);

    return {
      success: false,
      errorMessage: 'Failed to sent validation email!',
    };
  }
};
