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

export const contactStatus = t.pgEnum('contact_status', [
  'new',
  'spam',
  'resolved',
  'in_progress',
]);

export const contactTopic = t.pgEnum('contact_topic', [
  'general_question',
  'bug',
  'billing',
  'feature_request',
  'partnership',
  'other',
]);

export const testimonialStatus = t.pgEnum('testimonial_status', [
  'new',
  'spam',
  'verified',
]);

export const learningGoalPriority = t.pgEnum('learning_goal_priority', [
  'low',
  'medium',
  'high',
]);

export const learningGoalStatus = t.pgEnum('learning_goal_status', [
  'complete',
  'archive',
  'new',
]);
