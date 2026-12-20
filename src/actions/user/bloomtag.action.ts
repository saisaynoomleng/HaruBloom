'use server';

import { and, eq } from 'drizzle-orm';
import db from '@/db';
import { getAllTagsQuery, getUserTagsQuery } from '@/db/query/tags.query';
import { TagTable } from '@/db/schema';
import {
  type BloomtagsResult,
  BloomtagsSchema,
} from '@/lib/data-access-schema';
import type { ActionResponse, ActionResponseWithData } from '@/lib/types';
import {
  type CreateBloomTagFormInput,
  CreateBloomTagFormSchema,
  type EditBloomTagFormInput,
  EditBloomTagFormSchema,
} from '@/lib/validations.schema';
import { getUserAuth } from '../auth.action';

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

export const getAllBloomtags = async ({
  orderBy,
  sortBy,
  limit,
}: {
  orderBy: 'asc' | 'desc';
  sortBy: 'asc' | 'desc';
  limit: number;
}): Promise<ActionResponseWithData<BloomtagsResult>> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
        data: { hasMore: false, rows: [] },
      };
    }

    const { user } = authData;

    const result = await getAllTagsQuery({
      orderBy,
      sortBy,
      userId: user.id,
      limit,
    });

    const validated = BloomtagsSchema.parse(result);

    return {
      success: true,
      message: 'All bloomtags',
      data: validated,
    };
  } catch (error) {
    console.error('getAllBloomtags error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
      data: { hasMore: false, rows: [] },
    };
  }
};

export const deleteBloomtag = async (id: string): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const deleteTag = await db
      .delete(TagTable)
      .where(and(eq(TagTable.id, id), eq(TagTable.userId, authData.user.id)))
      .returning({ id: TagTable.id });

    if (!deleteTag) {
      return {
        success: false,
        errorMessage: 'Error deleting a Bloomtag, try again later.',
      };
    }

    return {
      success: true,
      message: 'Bloomtag deleted',
    };
  } catch (error) {
    console.error('deleteBloomtag error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const editBloomtag = async (
  data: EditBloomTagFormInput,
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

    const result = EditBloomTagFormSchema.safeParse(data);

    if (!result.success) {
      console.error(result.error.issues[0].message);

      return {
        success: false,
        errorMessage: 'Invalid request body',
      };
    }

    const { name, id, colorCode } = result.data;

    const [edited] = await db
      .update(TagTable)
      .set({
        name,
        colorCode,
      })
      .where(and(eq(TagTable.id, id), eq(TagTable.userId, user.id)))
      .returning({ id: TagTable.id });

    if (!edited) {
      return {
        success: false,
        errorMessage: 'Cannot edit the Bloom Tag right now',
      };
    }

    return {
      success: true,
      message: 'Bloom Tag edited successfully.',
    };
  } catch (error) {
    console.error('editBloomtag error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
