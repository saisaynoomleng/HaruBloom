'use server';

import WelcomeEmail from '@/components/emails/templates/WelcomeEmail';
import { env } from '@/lib/env/server';
import { toTitleCase } from '@/lib/formatter';
import { resend } from '@/lib/resend';
import type { ActionResponse } from '@/lib/types';

export const welcomeEmail = async ({
  name,
  email,
}: {
  name: string;
  email: string;
}): Promise<ActionResponse> => {
  const html = WelcomeEmail({ name });

  try {
    const { error } = await resend.emails.send({
      from: `HaruBloom <${env.NOREPLY_EMAIL}>`,
      to: [email],
      subject: `Welcome to HaruBloom, ${toTitleCase(name)}`,
      react: html,
    });

    if (error) {
      console.error('welcomeEmail Resend error', error);

      return {
        success: false,
        errorMessage: 'Something went wrong, try again later.',
      };
    }

    return {
      success: true,
      message: 'Welcome message sent, please check your email.',
    };
  } catch (error) {
    console.error('welcomeEmail error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
