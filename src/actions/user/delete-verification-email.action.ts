'use server';

import DeleteUserVerificationEmail from '@/components/emails/templates/DeleteUserVerificationEmail';
import { env } from '@/lib/env/server';
import { resend } from '@/lib/resend';
import type { ActionResponse } from '@/lib/types';

type DeleteUserVerificationEmailProps = {
  name: string;
  url: string;
  expireAt?: number;
  email: string;
};

export const deleteUserVerificationEmail = async ({
  name,
  url,
  expireAt = 15,
  email,
}: DeleteUserVerificationEmailProps): Promise<ActionResponse> => {
  try {
    const html = DeleteUserVerificationEmail({ name, url, expireAt });

    const { error } = await resend.emails.send({
      from: `HaruBloom <${env.NOREPLY_EMAIL}>`,
      to: [email],
      subject: 'Confirm your account deletion',
      react: html,
    });

    if (error) {
      return {
        success: false,
        errorMessage: 'Email was not sent',
      };
    }

    return {
      success: true,
      message: 'Account deleted successfully',
    };
  } catch (error) {
    console.error('deleteUserVerificationEmail error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
