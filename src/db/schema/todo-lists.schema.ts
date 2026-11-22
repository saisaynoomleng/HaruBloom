import * as t from 'drizzle-orm/pg-core';
import { UserTable } from './users.schema';
import { timestamps } from './schema-helper';
import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';

export const TodoListTable = t.pgTable(
  'todo_lists',
  {
    id: t.uuid('id').primaryKey().defaultRandom(),
    userId: t
      .uuid('user_id')
      .references(() => UserTable.id, { onDelete: 'cascade' })
      .notNull(),
    name: t.varchar('name', { length: 255 }).notNull(),
    ...timestamps,
  },
  (table) => [t.index('todoList_userId_idx').on(table.userId)],
);

export type InsertTodoListTable = InferInsertModel<typeof TodoListTable>;
export type SelectTodoListTable = InferSelectModel<typeof TodoListTable>;
