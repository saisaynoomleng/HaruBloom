import * as t from 'drizzle-orm/pg-core';
import { timestamps, userRole } from './schema-helper';

export const UserTable = t.pgTable('users', {
  id: t.uuid('id').primaryKey().defaultRandom(),
  name: t.text('name').notNull(),
  username: t.text('username').unique().notNull(),
  displayUsername: t.text('display_username'),
  email: t.text('email').notNull().unique(),
  emailVerified: t.boolean('email_verified').default(false).notNull(),
  imageUrl: t.text('image_url'),
  role: userRole('role').notNull().default('user'),
  banned: t.boolean('banned').default(false),
  banReason: t.text('ban_reason'),
  banExpires: t.timestamp('ban_expires'),
  isWelcomeEmailSent: t
    .boolean('is_welcome_email_sent')
    .notNull()
    .default(false),
  ...timestamps,
});
