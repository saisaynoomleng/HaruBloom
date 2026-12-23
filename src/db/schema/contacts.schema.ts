import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import * as z from 'zod';
import { timestamps } from './schema-helper';

export const ContactStatusValues = [
  'new',
  'spam',
  'resolved',
  'in_progress',
] as const;

export const ContactTopicValues = [
  'general_question',
  'billing',
  'partnership',
  'other',
] as const;

export const contactStatus = t.pgEnum('contact_status', ContactStatusValues);
export const contactTopic = t.pgEnum('contact_topic', ContactTopicValues);

export const ContactTopicSchema = z.enum(ContactTopicValues);
export const ContactStatusSchema = z.enum(ContactStatusValues);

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
export type ContactTopic = z.infer<typeof ContactTopicSchema>;
export type ContactStatus = z.infer<typeof ContactStatusSchema>;
