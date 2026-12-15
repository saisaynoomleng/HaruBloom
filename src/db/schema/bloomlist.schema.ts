import * as t from 'drizzle-orm/pg-core';
import { UserTable } from './users.schema';
import { timestamps } from './schema-helper';
import { TagTable } from './tags.schema';
import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';

export const BloomlistTable = t.pgTable(
  'bloomlists',
  {
    id: t.uuid('id').primaryKey().defaultRandom(),
    userId: t
      .uuid('user_id')
      .references(() => UserTable.id, { onDelete: 'cascade' })
      .notNull(),
    tagId: t
      .uuid('tag_id')
      .references(() => TagTable.id, { onDelete: 'set null' }),
    name: t.varchar('name', { length: 255 }).notNull(),
    ...timestamps,
  },
  (table) => [t.index('todoList_userId_idx').on(table.userId)],
);

export type InferSelectBloomlistTable = InferSelectModel<typeof BloomlistTable>;
export type InferInsertBloomlistTable = InferInsertModel<typeof BloomlistTable>;
