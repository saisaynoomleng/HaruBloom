'use server';

import type { ActionResponse, ActionResponseWithData } from '@/lib/types';
import {
  CreateBloomlistFormSchema,
  EditBloomlistFormSchema,
  type CreateBloomlistFormInput,
  type EditBloomlistFormInput,
} from '@/lib/zod-schema';
import { getUserAuthQuery } from '../auth.action';
import db from '@/db';
import { BloomlistTable } from '@/db/schema';
import {
  BloomlistsSchema,
  type BloomlistsSchemaResult,
} from '@/lib/data-access-schema';
import {
  deleteBloomlistQuery,
  editBloomlistQuery,
  getAllBloomlistQuery,
  getBloomlistTitleQuery,
} from '@/db/query/bloomlist.query';

export const getBloomlists = async (
  orderBy: 'asc' | 'desc',
): Promise<ActionResponseWithData<BloomlistsSchemaResult>> => {
  try {
    const authData = await getUserAuthQuery();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized!',
        data: [],
      };
    }

    const { user } = authData;

    const data = await getAllBloomlistQuery({ userId: user.id, orderBy });

    const result = BloomlistsSchema.parse(data);

    return {
      success: true,
      message: '',
      data: result,
    };
  } catch (error) {
    console.error(`getBloomlist error`, error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
      data: [],
    };
  }
};

export const createBloomlist = async (
  data: CreateBloomlistFormInput,
): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuthQuery();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized!',
      };
    }

    const { user } = authData;

    const result = CreateBloomlistFormSchema.safeParse(data);

    if (!result.success) {
      const error = result.error.issues[0];

      return {
        success: false,
        errorMessage: error.message,
      };
    }

    const { name } = result.data;

    const [bloomlist] = await db
      .insert(BloomlistTable)
      .values({
        userId: user.id,
        name,
      })
      .returning({ id: BloomlistTable.id });

    if (!bloomlist) {
      return {
        success: false,
        errorMessage: 'Cannot create a Bloomlist right now, try again later.',
      };
    }

    return {
      success: true,
      message: `A new Bloomlist: ${name} was created successfully!`,
    };
  } catch (error) {
    console.error(`createBloomlist error`, error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const deleteBloomlist = async (id: string): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuthQuery();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const { user } = authData;

    const deleted = await deleteBloomlistQuery({ userId: user.id, id });

    if (!deleted) {
      return {
        success: false,
        errorMessage: 'Cannot find the bloomlist to delete',
      };
    }

    return {
      success: true,
      message: 'Bloomlist deleted!',
    };
  } catch (error) {
    console.error(`deleteBloomlist error`, error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again.',
    };
  }
};

export const editBloomlist = async (
  data: EditBloomlistFormInput,
): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuthQuery();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized!',
      };
    }

    const { user } = authData;

    const result = EditBloomlistFormSchema.safeParse(data);

    if (!result.success) {
      const error = result.error.issues[0];

      return {
        success: false,
        errorMessage: error.message,
      };
    }

    const { id, name } = result.data;

    const edited = await editBloomlistQuery({ userId: user.id, id, name });

    if (!edited) {
      return {
        success: false,
        errorMessage: 'Cannot edit the list this time, try again later.',
      };
    }

    return {
      success: true,
      message: 'Bloomlist edited successfully!',
    };
  } catch (error) {
    console.error(`editBloomlist error`, error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};

export const getBloomlistTitle = async (id: string) => {
  try {
    const authData = await getUserAuthQuery();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized!',
      };
    }

    const { user } = authData;

    const result = await getBloomlistTitleQuery(id, user.id);

    return result;
  } catch (error) {
    console.error(`getBloomlistTitle error`, error);

    return '';
  }
};
