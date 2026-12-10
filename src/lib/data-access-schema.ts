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
    id: z.uuid(),
    title: z.string(),
    isPinned: z.boolean(),
    updatedAt: z.coerce.date(),
  }),
);
export type ChatsSchemaResult = z.output<typeof ChatsSchema>;

export const ChatsSchemaForPage = z.array(
  z.object({
    id: z.uuid(),
    title: z.string(),
    isPinned: z.boolean(),
    updatedAt: z.coerce.date(),
    createdAt: z.coerce.date(),
    mode: z.enum(['free_conversation', 'grammar', 'role_play', 'test_prep']),
  }),
);
export type ChatsSchemaForPageResult = z.output<typeof ChatsSchemaForPage>;
