import { defineRelations } from 'drizzle-orm';
import * as schema from './schema';

export const relations = defineRelations(schema, (r) => ({
  UserTable: {
    accounts: r.many.AccountTable({
      from: r.UserTable.id,
      to: r.AccountTable.userId,
    }),

    bloomlists: r.many.BloomlistTable({
      from: r.UserTable.id,
      to: r.BloomlistTable.userId,
    }),

    testimonials: r.many.TestimonialTable({
      from: r.UserTable.id,
      to: r.TestimonialTable.userId,
    }),

    reportIssues: r.many.ReportIssueTable({
      from: r.UserTable.id,
      to: r.ReportIssueTable.userId,
    }),

    chats: r.many.ChatTable({
      from: r.UserTable.id,
      to: r.ChatTable.userId,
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
      from: r.BloomlistTable.userId,
      to: r.UserTable.id,
    }),

    todos: r.many.TodoTable({
      from: r.BloomlistTable.id,
      to: r.TodoTable.listId,
    }),
  },

  ChatTable: {
    user: r.one.UserTable({
      from: r.ChatTable.userId,
      to: r.UserTable.id,
    }),

    messages: r.many.ChatMessageTable({
      from: r.ChatTable.id,
      to: r.ChatMessageTable.chatId,
    }),
  },

  ChatMessageTable: {
    chat: r.one.ChatTable({
      from: r.ChatMessageTable.chatId,
      to: r.ChatTable.id,
    }),
  },

  BloomlistTable: {
    user: r.one.UserTable({
      from: r.BloomlistTable.userId,
      to: r.UserTable.id,
    }),

    todos: r.many.TodoTable({
      from: r.BloomlistTable.id,
      to: r.TodoTable.listId,
    }),
  },
}));
