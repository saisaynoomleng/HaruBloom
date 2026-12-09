import * as z from 'zod';

export const BloomlistsSchema = z.array(
  z.object({
    name: z.string(),
    id: z.uuid(),
    createdAt: z.coerce.date(),
    totalTodos: z.int().nonnegative(),
  }),
);
export type BloomlistsSchemaOutput = z.output<typeof BloomlistsSchema>;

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
export type TodoListsSchemaOutput = z.output<typeof TodoListsSchema>;
