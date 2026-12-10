import * as z from 'zod';

export const BloomlistsSchema = z.array(
  z.object({
    name: z.string(),
    id: z.uuid(),
    createdAt: z.coerce.date(),
    totalTodos: z.int().nonnegative(),
  }),
);
export type BloomlistsSchemaResult = z.output<typeof BloomlistsSchema>;

export const TodoListsSchema = z.array(
  z.object({
    id: z.uuid(),
    name: z.string(),
    createdAt: z.coerce.date(),
    priority: z.enum(['low', 'medium', 'high']).nullable(),
    note: z.string().nullable(),
    status: z.enum(['complete', 'new']),
    dueAt: z.coerce.date().nullable(),
  }),
);
export type TodoListsSchemaResult = z.output<typeof TodoListsSchema>;

export const ChatsSchema = z.array(
  z.object({
    title: z.string(),
    id: z.uuid(),
    updatedAt: z.coerce.date(),
    isPinned: z.boolean(),
  }),
);
export type ChatsSchemaResult = z.output<typeof ChatsSchema>;
