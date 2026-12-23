import * as t from 'drizzle-orm/pg-core';
import * as z from 'zod';
import { PlacementAttemptTable } from './placement-attempts.schema';

export const PlacementPassageTable = t.pgTable('placement_passages', {
  id: t.uuid('id').notNull().primaryKey().defaultRandom(),
  attemptId: t
    .uuid('attempt_id')
    .references(() => PlacementAttemptTable.id, { onDelete: 'cascade' })
    .notNull(),
  content: t.text('content').notNull(),
});
