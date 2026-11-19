import * as t from 'drizzle-orm/pg-core';
import { UserTable } from './users.schema';
import {
  learningGoalPriority,
  learningGoalStatus,
  timestamps,
} from './schema-helper';

export const LearningGoalTable = t.pgTable(
  'learning_goals',
  {
    id: t.uuid('id').primaryKey().defaultRandom(),
    userId: t
      .uuid('user_id')
      .references(() => UserTable.id, { onDelete: 'cascade' })
      .notNull(),
    title: t.varchar('title', { length: 255 }).notNull(),
    body: t.text('body').notNull(),
    priority: learningGoalPriority('priority').notNull().default('low'),
    status: learningGoalStatus('status').notNull().default('new'),
    ...timestamps,
  },
  (table) => [
    t.index('learningGoal_userId_status_idx').on(table.userId, table.status),
    t
      .index('learningGoal_userId_priority_idx')
      .on(table.userId, table.priority),
  ],
);
