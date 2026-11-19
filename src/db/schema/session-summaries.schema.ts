import * as t from 'drizzle-orm/pg-core';
import { UserTable } from './users.schema';
import { timestamps } from './schema-helper';

export const SessionSummaryTable = t.pgTable(
  'session_summaries',
  {
    id: t.uuid('id').primaryKey().defaultRandom(),
    userId: t
      .uuid('user_id')
      .references(() => UserTable.id, { onDelete: 'cascade' })
      .notNull(),
    chatId: t.uuid('chat_id'),
  },
  (table) => [t.index('summary_userId_idx').on(table.userId)],
);
