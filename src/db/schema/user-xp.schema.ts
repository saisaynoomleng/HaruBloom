import * as t from 'drizzle-orm/pg-core';
import { UserTable } from './users.schema';
import { timestamps } from './schema-helper';
import { sql } from 'drizzle-orm';

export const UserXPTable = t.pgTable(
  'user_xp',
  {
    id: t.uuid('id').primaryKey().defaultRandom(),
    userId: t
      .uuid('user_id')
      .references(() => UserTable.id, { onDelete: 'cascade' })
      .notNull(),
    xp: t.integer('xp').notNull(),
    ...timestamps,
  },
  (table) => [t.check('xp_check', sql`${table.xp} >= 0`)],
);
