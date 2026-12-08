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
