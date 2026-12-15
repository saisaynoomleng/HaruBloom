import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import { timestamps } from './schema-helper';

export const NewsletterTable = t.pgTable('newsletters', {
  id: t.uuid('id').primaryKey().defaultRandom(),
  email: t.varchar('email', { length: 255 }).notNull().unique(),
  ...timestamps,
});

export type InferSelectNewsletterTable = InferSelectModel<
  typeof NewsletterTable
>;
export type InferInsertNewsletterTable = InferInsertModel<
  typeof NewsletterTable
>;
