import * as t from 'drizzle-orm/pg-core';
import { timestamps } from './schema-helper';
import { UserTable } from './users.schema';

export const TagTable = t.pgTable(
  'tags',
  {
    id: t.uuid('id').primaryKey().notNull().defaultRandom(),
    userId: t
      .uuid('user_id')
      .references(() => UserTable.id, { onDelete: 'cascade' })
      .notNull(),
    name: t.varchar('name', { length: 255 }).notNull(),
    ...timestamps,
  },
  (table) => [t.index('tag_userId_idx').on(table.userId)],
);
