import * as t from 'drizzle-orm/pg-core';
import { UserTable } from './users.schema';
import { cefrLevel, timestamps } from './schema-helper';
import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';

export const CEFRTable = t.pgTable('cefr', {
  id: t.uuid('id').primaryKey().notNull().defaultRandom(),
  userId: t
    .uuid('user_id')
    .references(() => UserTable.id, { onDelete: 'cascade' })
    .notNull()
    .unique(),
  listening: cefrLevel('listening').notNull().default('a1'),
  reading: cefrLevel('reading').notNull().default('a1'),
  writing: cefrLevel('writing').notNull().default('a1'),
  speaking: cefrLevel('speaking').notNull().default('a1'),
  lastAccessAt: t.timestamp('last_access_at', { withTimezone: true }).notNull(),
  ...timestamps,
});

export type InferSelectCEFRTable = InferSelectModel<typeof CEFRTable>;
export type InferInsertCEFRTable = InferInsertModel<typeof CEFRTable>;
