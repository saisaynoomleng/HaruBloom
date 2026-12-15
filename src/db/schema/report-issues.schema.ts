import * as t from 'drizzle-orm/pg-core';
import { UserTable } from './users.schema';
import {
  reportIssueCategory,
  reportIssueStatus,
  timestamps,
} from './schema-helper';
import { sql, type InferInsertModel, type InferSelectModel } from 'drizzle-orm';

export const ReportIssueTable = t.pgTable(
  'report_issues',
  {
    id: t.uuid('id').defaultRandom().primaryKey().notNull(),
    userId: t
      .uuid('user_id')
      .references(() => UserTable.id, { onDelete: 'set null' }),
    usernameSnapshot: t.varchar('username_snapshot').notNull(),
    title: t.text('title').notNull(),
    category: reportIssueCategory('category').notNull().default('other'),
    body: t.text('body').notNull(),
    imageUrl: t.text('image_url'),
    status: reportIssueStatus('status').notNull().default('new'),
    ...timestamps,
  },
  (table) => [
    t.index('reportIssue_userId_idx').on(table.userId),
    t.index('reportIssue_createdAt_idx').on(table.status, table.createdAt),
    t
      .index('reportIssue_critical_idx')
      .on(table.status)
      .where(sql`${table.status} = 'critical'`),
  ],
);

export type InferSelectReportIssueTable = InferSelectModel<
  typeof ReportIssueTable
>;
export type InferInsertReportIssueTable = InferInsertModel<
  typeof ReportIssueTable
>;
