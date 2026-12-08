import * as t from 'drizzle-orm/pg-core';
import { taskPriority, taskStatus, timestamps } from './schema-helper';
import { BloomlistTable } from './bloomlist.schema';

export const TodoTable = t.pgTable(
  'todos',
  {
    id: t.uuid('id').primaryKey().defaultRandom(),
    listId: t
      .uuid('list_id')
      .references(() => BloomlistTable.id, { onDelete: 'cascade' })
      .notNull(),
    name: t.varchar('name', { length: 255 }).notNull(),
    priority: taskPriority('priority').notNull().default('low'),
    body: t.text('body'),
    dueAt: t.timestamp('due_at', { withTimezone: true }),
    status: taskStatus('status').notNull().default('new'),
    ...timestamps,
  },
  (table) => [
    t.index('tasks_listId_idx').on(table.listId),
    t.index('tasks_listId_priority_idx').on(table.listId, table.priority),
  ],
);
