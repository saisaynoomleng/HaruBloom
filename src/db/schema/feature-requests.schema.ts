import { type InferInsertModel, type InferSelectModel, sql } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import {
  featureRequestCategory,
  featureRequestStatus,
  timestamps,
} from './schema-helper';
import { UserTable } from './users.schema';

export const FeatureRequestTable = t.pgTable(
  'feature_requests',
  {
    id: t.uuid('id').primaryKey().notNull().defaultRandom(),
    userId: t
      .uuid('user_id')
      .references(() => UserTable.id, { onDelete: 'set null' }),
    usernameSnapshot: t.varchar('username_snapshot').notNull(),
    title: t.text('title').notNull(),
    category: featureRequestCategory('category').notNull().default('other'),
    body: t.text('body').notNull(),
    status: featureRequestStatus('status').notNull().default('new'),
    ...timestamps,
  },
  (table) => [
    t.index('featureRequest_userId_idx').on(table.userId),
    t
      .index('featureRequest_new_status_idx')
      .on(table.status)
      .where(sql`${table.status} = 'new'`),
    t.index('featureRequest_createdAt_id').on(table.status, table.createdAt),
  ],
);

export type InferSelectFeatrueRequestTable = InferSelectModel<
  typeof FeatureRequestTable
>;
export type InferInsertFeatureRequestTable = InferInsertModel<
  typeof FeatureRequestTable
>;
