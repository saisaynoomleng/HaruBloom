import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import { contactStatus, contactTopic, timestamps } from './schema-helper';

export const ContactTable = t.pgTable('contacts', {
  id: t.uuid('id').primaryKey().defaultRandom(),
  name: t.varchar('name', { length: 255 }).notNull(),
  email: t.varchar('email', { length: 255 }).notNull(),
  topic: contactTopic('topic').notNull().default('other'),
  subject: t.text('subject').notNull(),
  message: t.text('message').notNull(),
  status: contactStatus('status').notNull().default('new'),
  ...timestamps,
});

export type InferSelectContactTable = InferSelectModel<typeof ContactTable>;
export type InferInsertContactTable = InferInsertModel<typeof ContactTable>;
