import * as t from 'drizzle-orm/pg-core';
import { timestamps } from './schema-helper';

export const LearningModeTable = t.pgTable('learning_modes', {
  id: t.uuid('id').primaryKey().defaultRandom(),
  sanityId: t.varchar('sanity_id', { length: 255 }).notNull().unique(),
  name: t.varchar('name', { length: 255 }).notNull().unique(),
  ...timestamps,
});
