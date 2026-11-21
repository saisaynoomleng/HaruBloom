import * as t from 'drizzle-orm/pg-core';
import { UserTable } from './users.schema';
import { taskPriority, taskStatus, timestamps } from './schema-helper';

export const UserTaskTable = t.pgTable(
  'user_tasks',
  {
    id: t.uuid('id').primaryKey().defaultRandom(),
    listId: t
      .uuid('list_id')
      .references(() => UserTable.id, { onDelete: 'cascade' })
      .notNull(),
    name: t.varchar('name', { length: 255 }).notNull(),
    body: t.text('body').notNull(),
    priority: taskPriority('priority').notNull().default('low'),
    status: taskStatus('status').notNull().default('new'),
    ...timestamps,
  },
  (table) => [
    t.index('tasks_listId_idx').on(table.listId),
    t.index('tasks_listId_priority_idx').on(table.listId, table.priority),
  ],
);
