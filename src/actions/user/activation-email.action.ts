'use server';

import { renderActivationEmail } from '@/components/emails/templates/ActivationEmail';
import { emailClient } from '@/lib/email-client';
import { env } from '@/lib/env/server';
import { SendEmailCommand } from '@aws-sdk/client-ses';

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
}: ActivationEmailProps) => {
  const html = await renderActivationEmail({ name, url, expireAt });

  await emailClient.send(
    new SendEmailCommand({
      Source: env.NOREPLY_EMAIL,

      Destination: {
        ToAddresses: [email],
      },

      Message: {
        Subject: {
          Data: 'Verify you email with HaruBloom',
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
};
