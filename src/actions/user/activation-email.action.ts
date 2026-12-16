'use server';

import ActivationEmail from '@/components/emails/templates/ActivationEmail';
import { env } from '@/lib/env/server';
import { resend } from '@/lib/resend';
import type { ActionResponse } from '@/lib/types';

type ActivationEmailProps = {
  name: string;
  url: string;
  expireAt?: number;
  email: string;
};

export const activationEmail = async ({
  name,
  url,
  expireAt = 15,
  email,
}: ActivationEmailProps): Promise<ActionResponse> => {
  try {
    const html = ActivationEmail({ name, url, expireAt });

    const { error } = await resend.emails.send({
      from: `HaruBloom <${env.NOREPLY_EMAIL}>`,
      to: [email],
      subject: 'Verify you email with HaruBloom',
      react: html,
    });

    if (error) {
      console.error('userActivationEmail Resend Error', error);

      return {
        success: false,
        errorMessage: 'Something went wrong, try again later.',
      };
    }

    return {
      success: true,
      message: 'Activation email sent!',
    };
  } catch (error) {
    console.error('activationEmail error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
