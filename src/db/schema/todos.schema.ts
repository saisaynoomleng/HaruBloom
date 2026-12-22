import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import { BloomlistTable } from './bloomlist.schema';
import { timestamps } from './schema-helper';
import * as z from 'zod';

export const TodoStatusValues = ['complete', 'new'] as const;
export const TodoPriorityValues = ['low', 'medium', 'high'] as const;

export const TodoStatusSchema = z.enum(TodoStatusValues);
export const TodoPrioritySchema = z.enum(TodoPriorityValues);

export const status = t.pgEnum('todo_status', TodoStatusValues);
export const priority = t.pgEnum('todo_priority', TodoPriorityValues);

export const TodoTable = t.pgTable(
  'todos',
  {
    id: t.uuid('id').primaryKey().defaultRandom(),
    listId: t
      .uuid('list_id')
      .references(() => BloomlistTable.id, { onDelete: 'cascade' })
      .notNull(),
    name: t.varchar('name', { length: 255 }).notNull(),
    priority: priority('priority'),
    body: t.text('body'),
    dueAt: t.timestamp('due_at', { withTimezone: true }),
    status: status('status').notNull().default('new'),
    ...timestamps,
  },
  (table) => [
    t.index('todo_listId_idx').on(table.listId),
    t.index('todo_listId_priority_idx').on(table.listId, table.priority),
  ],
);

export type InferSelectTodoTable = InferSelectModel<typeof TodoTable>;
export type InferInsertTodoTable = InferInsertModel<typeof TodoTable>;
