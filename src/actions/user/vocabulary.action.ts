'use server';

import { and, eq } from 'drizzle-orm';
import db from '@/db';
import {
  type GetAllVocabularyQueryProps,
  type GetAllVocabularyResult,
  type GetVocabularyDetailResult,
  getAllVocabularyQuery,
  getVocabularyDetailQuery,
} from '@/db/query/vocabulary.query';
import { VocabularyTable } from '@/db/schema';
import type { ActionResponse, ActionResponseWithData } from '@/lib/types';
import {
  type VocabularyFormInput,
  VocabularyFormSchema,
} from '@/lib/validations.schema';
import { getUserAuth } from '../auth.action';

export const getAllVocabulary = async ({
  limit,
  sortAlphabet,
  sortDate,
  isFeatured,
  tag: tagId,
}: Omit<GetAllVocabularyQueryProps, 'userId'>): Promise<
  ActionResponseWithData<GetAllVocabularyResult>
> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const result = await getAllVocabularyQuery({
      limit,
      sortAlphabet,
      sortDate,
      isFeatured,
      tag: tagId,
      userId: user.id,
    });

    if (!result) {
      return {
        success: false,
        errorMessage: 'Cannot get vocabulary, try again later.',
      };
    }

    return {
      success: true,
      data: result,
    };
  } catch (error) {
    console.error('getAllVocabulary error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const deleteVocabulary = async (id: string): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const [deleteVocab] = await db
      .delete(VocabularyTable)
      .where(
        and(eq(VocabularyTable.userId, user.id), eq(VocabularyTable.id, id)),
      )
      .returning({ id: VocabularyTable.id });

    if (!deleteVocab) {
      return {
        success: false,
        errorMessage: 'Cannot delete vocabulary right now, try again later.',
      };
    }

    return {
      success: true,
      message: 'Vocabulary deleted successfully.',
    };
  } catch (error) {
    console.error('deleteVocabulary error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later',
    };
  }
};

export const addTagToVocabulary = async ({
  id,
  tagId,
}: {
  id: string;
  tagId: string;
}): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const [addTag] = await db
      .update(VocabularyTable)
      .set({
        tagId,
      })
      .where(
        and(eq(VocabularyTable.userId, user.id), eq(VocabularyTable.id, id)),
      )
      .returning({ id: VocabularyTable.id });

    if (!addTag) {
      return {
        success: false,
        errorMessage:
          'Cannot add tag to vocabulary right now, try again later.',
      };
    }

    return {
      success: true,
      message: 'Bloomtag added to vocabulary successfully.',
    };
  } catch (error) {
    console.error('addTagToVocabulary error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later',
    };
  }
};

export const removeTagFromVocabulary = async (
  id: string,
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

    const [removeTag] = await db
      .update(VocabularyTable)
      .set({
        tagId: null,
      })
      .where(
        and(eq(VocabularyTable.userId, user.id), eq(VocabularyTable.id, id)),
      )
      .returning({ id: VocabularyTable.id });

    if (!removeTag) {
      return {
        success: false,
        errorMessage:
          'Cannot remove Bloomtag from vocabulary right now, try again later.',
      };
    }

    return {
      success: true,
      message: 'Bloomtag remove from vocabulary successfully.',
    };
  } catch (error) {
    console.error('removeTagFromVocabulary error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later',
    };
  }
};

export const setFeaturedVocabulary = async (
  id: string,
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

    const [setFeatured] = await db
      .update(VocabularyTable)
      .set({
        isFeatured: true,
      })
      .where(
        and(eq(VocabularyTable.userId, user.id), eq(VocabularyTable.id, id)),
      )
      .returning({ id: VocabularyTable.id });

    if (!setFeatured) {
      return {
        success: false,
        errorMessage:
          'Cannot set vocabulary to featured list right now, try again later.',
      };
    }

    return {
      success: true,
      message: 'Vocabulary add to featured list successfully.',
    };
  } catch (error) {
    console.error('setFeaturedVocabulary error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later',
    };
  }
};

export const removeFeaturedVocabulary = async (
  id: string,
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

    const [removeFeatured] = await db
      .update(VocabularyTable)
      .set({
        isFeatured: false,
      })
      .where(
        and(eq(VocabularyTable.userId, user.id), eq(VocabularyTable.id, id)),
      )
      .returning({ id: VocabularyTable.id });

    if (!removeFeatured) {
      return {
        success: false,
        errorMessage:
          'Cannot remove vocabulary from featured list right now, try again later.',
      };
    }

    return {
      success: true,
      message: 'Vocabulary add to featured list successfully.',
    };
  } catch (error) {
    console.error('removeFeaturedVocabulary error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later',
    };
  }
};

export const createVocabulary = async (
  data: VocabularyFormInput,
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

    const result = VocabularyFormSchema.safeParse(data);

    if (!result.success) {
      console.error(result.error.issues[0].message);

      return {
        success: false,
        errorMessage: 'Invalid response body',
      };
    }

    // const {
    //   name,
    //   phoneticInBurmese,
    //   phoneticInEnglish,

    //   isFeatured,
    //   examples,
    // } = result.data;

    // const [createVocab] = await db
    //   .insert(VocabularyTable)
    //   .values({
    //     userId: user.id,
    //     name,
    //     phoneticInBurmese,
    //     phoneticInEnglish,
    //     isFeatured,
    //     examples,
    //     addedBy: 'user',
    //   })
    //   .returning({ id: VocabularyTable.id });

    // if (!createVocab) {
    //   return {
    //     success: false,
    //     errorMessage: 'Cannot create a vocabulary right now, try again later',
    //   };
    // }

    return {
      success: true,
      message: 'Vocabulary created successfully',
    };
  } catch (error) {
    console.error('createVocabulary error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const editVocabulary = async (
  data: VocabularyFormInput & { id: string },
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

    const result = VocabularyFormSchema.safeParse(data);

    if (!result.success) {
      console.error(result.error.issues[0].message);

      return {
        success: false,
        errorMessage: 'Invalid response body',
      };
    }

    const [updateVocab] = await db
      .update(VocabularyTable)
      .set({
        ...result.data,
      })
      .where(
        and(
          eq(VocabularyTable.userId, user.id),
          eq(VocabularyTable.id, data.id),
        ),
      )
      .returning({ id: VocabularyTable.id });

    if (!updateVocab) {
      return {
        success: false,
        errorMessage: 'Cannot edit a vocabulary right now, try again later',
      };
    }

    return {
      success: true,
      message: 'Vocabulary edited successfully',
    };
  } catch (error) {
    console.error('editVocabulary error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const getVocabularyDetail = async (
  id: string,
): Promise<ActionResponseWithData<GetVocabularyDetailResult>> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const result = await getVocabularyDetailQuery({ id, userId: user.id });

    if (!result) {
      return {
        success: false,
        errorMessage: 'Vocabulary detail not found',
      };
    }

    return {
      success: true,
      data: result,
    };
  } catch (error) {
    console.error('getVocabularyDetail error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
