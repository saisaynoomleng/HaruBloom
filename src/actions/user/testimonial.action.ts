'use server';

import TestimonialEmail from '@/components/emails/templates/TestimonialEmail';
import db from '@/db';
import { TestimonialTable } from '@/db/schema';
import { env } from '@/lib/env/server';
import type { ActionResponse } from '@/lib/types';
import {
  type TestimonialFormInput,
  TestimonialFormSchema,
} from '@/lib/zod-schema';
import { getUserAuth } from '../auth.action';
import { resend } from '@/lib/resend';

export const createUserTestimonial = async (
  data: TestimonialFormInput,
): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const result = TestimonialFormSchema.safeParse(data);

    if (!result.success) {
      const error = result.error.issues[0];

      return {
        success: false,
        errorMessage: 'Invalid form data',
        ...(error.path && {
          field: error.path.join('.') as keyof TestimonialFormInput,
        }),
      };
    }

    const { title, body } = result.data;

    const [testimonial] = await db
      .insert(TestimonialTable)
      .values({
        userId: user.id,
        status: 'pending',
        title,
        body,
      })
      .returning();

    if (!testimonial) {
      return {
        success: false,
        errorMessage: 'Error submitting the testimonial',
      };
    }

    try {
      const html = TestimonialEmail({
        name: user.username ?? user.name,
      });

      const { error } = await resend.emails.send({
        from: `HaruBloom <${env.NOREPLY_EMAIL}>`,
        to: [user.email],
        subject: `Thank you for sharing your story`,
        react: html,
      });

      if (error) {
        console.error(`createUserTestimonial Resend error`, error);

        return {
          success: false,
          errorMessage: 'Something went wrong, try again later.',
        };
      }
    } catch (error) {
      console.error(`createUserTestimonial email error`, error);

      return {
        success: false,
        errorMessage: 'Email was not sent',
      };
    }

    return {
      success: true,
      message: 'Thank you for sharing your story!',
    };
  } catch (error) {
    console.error(`createUserTestimonial Action error`, error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
