'use server';

import { renderContactEmail } from '@/components/emails/templates/ContactEmail';
import db from '@/db';
import { ContactTable } from '@/db/schema';
import { emailClient } from '@/lib/email-client';
import { env } from '@/lib/env/server';
import type { ActionResponseWithData } from '@/lib/types';
import {
  ContactUsFormSchema,
  type ContactUsFormInput,
  type ContactUsFormOutput,
} from '@/lib/zod-schema';
import { SendEmailCommand } from '@aws-sdk/client-ses';

export const handleContactUsForm = async (
  data: ContactUsFormInput,
): Promise<ActionResponseWithData<ContactUsFormOutput>> => {
  try {
    const result = ContactUsFormSchema.safeParse(data);

    if (!result.success) {
      return {
        success: false,
        errorMessage: 'Something went wrong, try again later.',
        field: result.error?.issues[0]?.path.join(
          '.',
        ) as keyof ContactUsFormInput,
      };
    }

    const { name, email, topic, subject, message } = result.data;

    const [contact] = await db
      .insert(ContactTable)
      .values({
        name,
        email,
        topic,
        subject,
        message,
      })
      .returning({ email: ContactTable.email, name: ContactTable.name });

    if (!contact) {
      return {
        success: false,
        errorMessage:
          'Cannot submit the contact form right now, try again later.',
      };
    }

    try {
      const html = await renderContactEmail({
        email: contact.email,
        name: contact.name,
      });

      await emailClient.send(
        new SendEmailCommand({
          Source: env.CONTACT_EMAIL,

          Destination: {
            ToAddresses: [contact.email],
          },

          ReplyToAddresses: [env.REPLY_TO_EMAIL],

          Message: {
            Subject: {
              Data: 'We got your message',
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
      console.error('Contact form email error', error);

      return {
        success: false,
        errorMessage: 'Failed to send an email.',
      };
    }

    return {
      success: true,
      message: 'Thank you for your contact, our team will be with you shortly!',
    };
  } catch (error) {
    console.error('handleContactUsForm error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
