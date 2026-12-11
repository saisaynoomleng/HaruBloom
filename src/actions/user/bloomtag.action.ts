'use server';

import { getUserTagsQuery } from '@/db/query/tags.query';
import { getUserAuth } from '../auth.action';
import type { ActionResponse } from '@/lib/types';
import {
  CreateBloomTagFormSchema,
  type CreateBloomTagFormInput,
} from '@/lib/zod-schema';
import db from '@/db';
import { TagTable } from '@/db/schema';

export const getUserTags = async () => {
  const authData = await getUserAuth();

  if (!authData) {
    throw new Error('Unauthorized');
  }

  return await getUserTagsQuery(authData.user.id);
};

export const createBloomtag = async (
  data: CreateBloomTagFormInput,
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

    const result = CreateBloomTagFormSchema.safeParse(data);

    if (!result.success) {
      console.error(result.error.issues[0].message);

      return {
        success: false,
        errorMessage: 'Invalid request body!',
      };
    }

    const { name, colorCode } = result.data;

    const [newTag] = await db
      .insert(TagTable)
      .values({
        userId: user.id,
        name,
        colorCode,
      })
      .returning({ id: TagTable.id });

    if (!newTag) {
      return {
        success: false,
        errorMessage:
          'Cannot create a new Bloom Tag right now, try again later.',
      };
    }

    return {
      success: true,
      message: 'New Bloom Tag created successfully!',
    };
  } catch (error) {
    console.error('createBloomtag error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
