import type { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import * as z from 'zod';
import { timestamps } from './schema-helper';
import { UserTable } from './users.schema';

export const TestimonialStatusValues = [
  'pending',
  'rejected',
  'approved',
] as const;

export const TestimonialStatusSchema = z.enum(TestimonialStatusValues);

export const testimonialStatus = t.pgEnum(
  'testimonial_status',
  TestimonialStatusValues,
);

export const TestimonialTable = t.pgTable(
  'testimonials',
  {
    id: t.uuid('id').primaryKey().notNull().defaultRandom(),
    userId: t
      .uuid('user_id')
      .references(() => UserTable.id, { onDelete: 'cascade' })
      .notNull(),
    title: t.varchar('title', { length: 255 }).notNull(),
    body: t.text('body').notNull(),
    status: testimonialStatus('status').notNull().default('pending'),
    ...timestamps,
  },
  (table) => [t.index('testimonial_userId_idx').on(table.userId)],
);

export type InferSelectTestimonialTable = InferSelectModel<
  typeof TestimonialTable
>;
export type InferInsertTestimonialTable = InferInsertModel<
  typeof TestimonialTable
>;
export type TestimonialStatus = z.infer<typeof TestimonialStatusSchema>;
