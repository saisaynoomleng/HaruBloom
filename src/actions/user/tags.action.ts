'use server';

import { getUserTagsQuery } from '@/db/query/tags.query';
import { getUserAuth } from '../auth.action';

export const getUserTags = async () => {
  const authData = await getUserAuth();

  if (!authData) {
    throw new Error('Unauthorized');
  }

  return await getUserTagsQuery(authData.user.id);
};
