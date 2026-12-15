import { type InferInsertModel, type InferSelectModel, sql } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import { timestamps } from './schema-helper';
import { UserTable } from './users.schema';

export const UserLearningProgressTable = t.pgTable(
  'user_learning_progresses',
  {
    id: t.uuid('id').primaryKey().notNull().defaultRandom(),
    userId: t
      .uuid('user_id')
      .references(() => UserTable.id, { onDelete: 'cascade' })
      .notNull()
      .unique(),
    currentStreak: t.integer('current_streak').default(0).notNull(),
    longestStreak: t.integer('longest_streak').default(0).notNull(),
    lastActiveAt: t.date('last_active_at'),
    totalXp: t.integer('total_xp').notNull().default(0),
    ...timestamps,
  },
  (table) => [
    t.check('xp_check', sql`${table.totalXp} >= 0`),
    t.check(
      'streak_check',
      sql`${table.currentStreak} >= 0 AND ${table.longestStreak} >= 0`,
    ),
    t.check(
      'longest_streak_check',
      sql`${table.longestStreak} >= ${table.currentStreak}`,
    ),
  ],
);

export type InferSelectUserLearningProgressTable = InferSelectModel<
  typeof UserLearningProgressTable
>;
export type InferInsertUserLearningProgressTable = InferInsertModel<
  typeof UserLearningProgressTable
>;
