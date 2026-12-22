import * as t from 'drizzle-orm/pg-core';

export const timestamps = {
  createdAt: t
    .timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: t
    .timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};

export const userRole = t.pgEnum('user_role', ['user', 'admin', 'superadmin']);

export const difficultyValues = [
  'beginner',
  'intermediate',
  'advanced',
] as const;
export const difficulty = t.pgEnum('difficulty', difficultyValues);
