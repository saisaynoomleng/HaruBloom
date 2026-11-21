import { defineRelations } from 'drizzle-orm';
import * as schema from './schema';

export const relations = defineRelations(schema, (r) => ({
  UserTable: {
    accounts: r.many.AccountTable({
      from: r.UserTable.id,
      to: r.AccountTable.userId,
    }),

    todoLists: r.many.TodoListTable({
      from: r.UserTable.id,
      to: r.TodoListTable.userId,
    }),
  },

  AccountTable: {
    user: r.one.UserTable({
      from: r.AccountTable.userId,
      to: r.UserTable.id,
    }),
  },

  TodoListTable: {
    user: r.one.UserTable({
      from: r.TodoListTable.userId,
      to: r.UserTable.id,
    }),

    tasks: r.many.UserTaskTable({
      from: r.TodoListTable.id,
      to: r.UserTaskTable.listId,
    }),
  },
}));
