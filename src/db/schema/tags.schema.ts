import * as t from 'drizzle-orm/pg-core';
import { timestamps } from './schema-helper';
import { UserTable } from './users.schema';
import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';

export const TagTable = t.pgTable(
  'tags',
  {
    id: t.uuid('id').primaryKey().notNull().defaultRandom(),
    userId: t
      .uuid('user_id')
      .references(() => UserTable.id, { onDelete: 'cascade' })
      .notNull(),
    name: t.varchar('name', { length: 255 }).notNull(),
    colorCode: t
      .varchar('color_code', { length: 255 })
      .notNull()
      .default('#1a1a1a'),
    ...timestamps,
  },
  (table) => [t.index('tag_userId_idx').on(table.userId)],
);

export type InferInsertTagTable = InferInsertModel<typeof TagTable>;
export type InferSelectTagTable = InferSelectModel<typeof TagTable>;
