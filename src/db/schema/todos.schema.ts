import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import { BloomlistTable } from './bloomlist.schema';
import { taskPriority, taskStatus, timestamps } from './schema-helper';

export const TodoTable = t.pgTable(
  'todos',
  {
    id: t.uuid('id').primaryKey().defaultRandom(),
    listId: t
      .uuid('list_id')
      .references(() => BloomlistTable.id, { onDelete: 'cascade' })
      .notNull(),
    name: t.varchar('name', { length: 255 }).notNull(),
    priority: taskPriority('priority'),
    body: t.text('body'),
    dueAt: t.timestamp('due_at', { withTimezone: true }),
    status: taskStatus('status').notNull().default('new'),
    ...timestamps,
  },
  (table) => [
    t.index('todo_listId_idx').on(table.listId),
    t.index('todo_listId_priority_idx').on(table.listId, table.priority),
  ],
);

export type InferSelectTodoTable = InferSelectModel<typeof TodoTable>;
export type InferInsertTodoTable = InferInsertModel<typeof TodoTable>;
