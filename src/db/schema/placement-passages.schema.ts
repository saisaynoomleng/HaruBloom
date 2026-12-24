import * as t from 'drizzle-orm/pg-core';
import { PlacementAttemptTable } from './placement-attempts.schema';
import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';

export const PlacementPassageTable = t.pgTable('placement_passages', {
  id: t.uuid('id').notNull().primaryKey().defaultRandom(),
  attemptId: t
    .uuid('attempt_id')
    .references(() => PlacementAttemptTable.id, { onDelete: 'cascade' })
    .notNull(),
  content: t.text('content').notNull(),
});

export type InferSelectPlacementPassageTable = InferSelectModel<
  typeof PlacementPassageTable
>;
export type InferInsertPlacementPassageTable = InferInsertModel<
  typeof PlacementPassageTable
>;
