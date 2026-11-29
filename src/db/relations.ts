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

    testimonials: r.many.TestimonialTable({
      from: r.UserTable.id,
      to: r.TestimonialTable.userId,
    }),

    reportIssues: r.many.ReportIssueTable({
      from: r.UserTable.id,
      to: r.ReportIssueTable.userId,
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

    todos: r.many.TodoTable({
      from: r.TodoListTable.id,
      to: r.TodoTable.listId,
    }),
  },
}));
