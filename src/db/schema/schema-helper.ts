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
  'pending',
  'rejected',
  'approved',
]);

export const taskPriority = t.pgEnum('task_priority', [
  'low',
  'medium',
  'high',
]);

export const taskStatus = t.pgEnum('learning_goal_status', ['complete', 'new']);

export const featureRequestCategory = t.pgEnum('feature_request_category', [
  'ai_chat_and_conversation',
  'grammar_and_vocabulary',
  'speaking_and_pronunciation',
  'flashcards_and_learning_tools',
  'dashboard_and_progress',
  'other',
]);

export const featureRequestStatus = t.pgEnum('feature_request_status', [
  'new',
  'beta_testing',
  'in_progress',
  'under_reviewed',
  'planned',
  'declined',
]);

export const reportIssueCategory = t.pgEnum('report_issue_category', [
  'ai_chat_and_conversation',
  'account_and_authentication',
  'subscription_and_billing',
  'flashcards_and_learning_tools',
  'ui_and_design',
  'other',
]);

export const reportIssueStatus = t.pgEnum('report_issue_status', [
  'new',
  'in_progress',
  'awaiting_approval',
  'resolved',
  'reopen',
  'critical',
]);

export const chatMode = t.pgEnum('chat_mode', [
  'free_conversation',
  'grammar',
  'role_play',
  'test_prep',
  'vocabulary',
]);

export const chatStyle = t.pgEnum('chat_style', [
  'gentle',
  'detailed',
  'strict',
]);

export const chatLevel = t.pgEnum('chat_level', [
  'a1',
  'a2',
  'b1',
  'b2',
  'c1',
  'c2',
]);

export const chatMessageRole = t.pgEnum('chat_message_role', [
  'system',
  'user',
  'assistant',
]);

export const chatMessageStatus = t.pgEnum('chat_message_status', [
  'completed',
  'streaming',
]);

export const flashcardType = t.pgEnum('flashcard_type', [
  'free_conversation',
  'grammar',
  'role_play',
  'vocabulary',
  'test_prep',
]);

export const flashcardDifficulty = t.pgEnum('flashcard_difficulty', [
  'beginner',
  'intermediate',
  'advanced',
]);

export const vocabularyAddedBy = t.pgEnum('vocabulary_added_by', [
  'haru',
  'user',
]);
