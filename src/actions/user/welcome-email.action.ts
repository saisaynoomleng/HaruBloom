'use server';

import { renderWelcomeEmail } from '@/components/emails/templates/WelcomeEmail';
import { emailClient } from '@/lib/email-client';
import { env } from '@/lib/env/server';
import { toTitleCase } from '@/lib/formatter';
import { SendEmailCommand } from '@aws-sdk/client-ses';

export const welcomeEmail = async ({
  name,
  email,
}: {
  name: string;
  email: string;
}) => {
  const html = await renderWelcomeEmail({ name });

  await emailClient.send(
    new SendEmailCommand({
      Source: env.NOREPLY_EMAIL,

      Destination: {
        ToAddresses: [email],
      },

      Message: {
        Subject: {
          Data: `Welcome to HaruBloom, ${toTitleCase(name)}`,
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
