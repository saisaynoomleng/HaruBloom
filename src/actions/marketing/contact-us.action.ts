'use server';

import ContactEmail from '@/components/emails/templates/ContactEmail';
import db from '@/db';
import { ContactTable } from '@/db/schema';
import { env } from '@/lib/env/server';
import type { ActionResponse } from '@/lib/types';
import { type ContactUsFormInput, ContactUsFormSchema } from '@/lib/zod-schema';
import { resend } from '@/lib/resend';

export const createContactUs = async (
  data: ContactUsFormInput,
): Promise<ActionResponse> => {
  try {
    const result = ContactUsFormSchema.safeParse(data);

    if (!result.success) {
      console.error(
        'createContactUs form data error',
        result.error.issues[0].message,
      );

      return {
        success: false,
        errorMessage: 'Invalid request body.',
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
        status: 'new',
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
      const html = ContactEmail({ name, email });

      const { data, error } = await resend.emails.send({
        from: `HaruBloom <${env.NOREPLY_EMAIL}>`,
        to: [email],
        replyTo: env.REPLY_TO_EMAIL,
        subject: `We got your message`,
        react: html,
      });

      if (error) {
        console.error('contactUs Resend error', error);

        return {
          success: false,
          errorMessage: 'Something went wrong, try again later.',
        };
      }
    } catch (error) {
      console.error('Contact form email error', error);

      return {
        success: false,
        errorMessage: 'Something went wrong, try again later.',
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
