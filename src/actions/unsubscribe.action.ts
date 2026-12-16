'use server';

import { eq } from 'drizzle-orm';
import db from '@/db';
import { NewsletterTable } from '@/db/schema';

export const handleUnsubscribeEmail = async (
  _initialFormState: { success: boolean; message: string },
  formData: FormData,
): Promise<{ success: boolean; message: string }> => {
  try {
    const email = formData.get('email')?.toString().trim();

    if (!email) {
      return {
        success: false,
        message: 'Email not found in our system',
      };
    }

    const userEmail = await db.query.NewsletterTable.findFirst({
      columns: {
        email: true,
      },
      where: { email },
    });

    if (!userEmail) {
      return {
        success: false,
        message:
          "Your email is not in our list, may be you've already unsubscribed!",
      };
    }

    const unsubscribe = await db
      .delete(NewsletterTable)
      .where(eq(NewsletterTable.email, userEmail.email));

    if (!unsubscribe) {
      return {
        success: false,
        message: 'Unsubsribe failed, try again later.',
      };
    }

    return {
      success: true,
      message: `You've successfully unsubscribed from HaruBloom emails. We won't sent you any more email updates.`,
    };
  } catch (error) {
    console.error(`handleUnsubscribeEmail error`, error);

    return {
      success: false,
      message: `Something went wrong, try again later.`,
    };
  }
};
