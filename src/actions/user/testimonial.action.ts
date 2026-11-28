'use server';

import type { ActionResponseWithData } from '@/lib/types';
import {
  TestimonialFormSchema,
  type TestimonialFormInput,
} from '@/lib/zod-schema';
import { getUserAuth } from '../auth.action';
import db from '@/db';
import { TestimonialTable } from '@/db/schema';

export const createUserTestimonial = async (
  data: TestimonialFormInput,
): Promise<ActionResponseWithData<TestimonialFormInput>> => {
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
