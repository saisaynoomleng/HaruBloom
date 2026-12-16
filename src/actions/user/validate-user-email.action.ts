'use server';

import ValidationEmail from '@/components/emails/templates/ValidationEmail';
import { env } from '@/lib/env/server';
import { toTitleCase } from '@/lib/formatter';
import { resend } from '@/lib/resend';
import type { ActionResponse } from '@/lib/types';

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
    const html = ValidationEmail({ expiresAt: 15, otp, purpose });

    const { error } = await resend.emails.send({
      from: `HaruBloom <${env.NOREPLY_EMAIL}>`,
      to: [email],
      subject: `${toTitleCase(purposeText[purpose])}`,
      react: html,
    });

    if (error) {
      console.error('userValidationEmail Resend error', error);

      return {
        success: false,
        errorMessage: 'Something went wrong, try again later.',
      };
    }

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
