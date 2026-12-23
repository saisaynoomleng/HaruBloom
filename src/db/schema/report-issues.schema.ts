import { type InferInsertModel, type InferSelectModel, sql } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import * as z from 'zod';
import { timestamps } from './schema-helper';
import { UserTable } from './users.schema';

export const ReportIssueCategoryValues = [
  'ai_chat_and_conversation',
  'account_and_authentication',
  'subscription_and_billing',
  'flashcards_and_learning_tools',
  'ui_and_design',
  'other',
] as const;

export const ReportIssueStatusValues = [
  'new',
  'in_progress',
  'awaiting_approval',
  'resolved',
  'reopen',
  'critical',
] as const;

export const ReportIssueCategorySchema = z.enum(ReportIssueCategoryValues);
export const ReportIssueStatusSchema = z.enum(ReportIssueStatusValues);

export const reportIssueCategory = t.pgEnum(
  'report_issue_category',
  ReportIssueCategoryValues,
);
export const reportIssueStatus = t.pgEnum(
  'report_issue_status',
  ReportIssueStatusValues,
);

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
export type ReportIssueCategory = z.infer<typeof ReportIssueCategorySchema>;
export type ReportIssueStatus = z.infer<typeof ReportIssueStatusSchema>;
