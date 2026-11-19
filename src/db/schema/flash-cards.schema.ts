import * as t from 'drizzle-orm/pg-core';
import { UserTable } from './users.schema';
import { timestamps } from './schema-helper';

export const FlashCardTable = t.pgTable(
  'flash_cards',
  {
    id: t.uuid('id').primaryKey().defaultRandom(),
    userId: t
      .uuid('user_id')
      .references(() => UserTable.id, { onDelete: 'cascade' })
      .notNull(),
    question: t.text('question').notNull(),
    answer: t.text('answer').notNull(),
    isFeatured: t.boolean('is_featured').notNull().default(false),
    ...timestamps,
  },
  (table) => [
    t.index('flashCard_userId_featured_idx').on(table.userId, table.isFeatured),
  ],
);
