import * as t from 'drizzle-orm/pg-core';
import { timestamps, userRole } from './schema-helper';

export const UserTable = t.pgTable('users', {
  id: t.uuid('id').primaryKey().defaultRandom(),
  name: t.text('name').notNull(),
  username: t.text('username').unique(),
  displayUsername: t.text('display_username'),
  email: t.text('email').notNull().unique(),
  emailVerified: t.boolean('email_verified').default(false).notNull(),
  imageUrl: t.text('image_url'),
  role: t.text('role'),
  banned: t.boolean('banned').default(false),
  banReason: t.text('ban_reason'),
  banExpires: t.timestamp('ban_expires'),
  ...timestamps,
});
