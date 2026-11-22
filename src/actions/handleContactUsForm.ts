'use server';

import db from '@/db';
import { ContactTable } from '@/db/schema';
import type { ActionResponseWithData } from '@/lib/types';
import {
  ContactUsFormSchema,
  type ContactUsFormInput,
  type ContactUsFormOutput,
} from '@/lib/zod-schema';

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
      .returning({ email: ContactTable.email });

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
