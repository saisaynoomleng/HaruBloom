import { defineRelations } from 'drizzle-orm';
import * as schema from './schema';

export const relations = defineRelations(schema, (r) => ({
  UserTable: {
    accounts: r.many.AccountTable({
      from: r.UserTable.id,
      to: r.AccountTable.userId,
    }),

    bloomlists: r.many.BloomlistTable({
      from: r.UserTable.id,
      to: r.BloomlistTable.userId,
    }),

    testimonials: r.many.TestimonialTable({
      from: r.UserTable.id,
      to: r.TestimonialTable.userId,
    }),

    reportIssues: r.many.ReportIssueTable({
      from: r.UserTable.id,
      to: r.ReportIssueTable.userId,
    }),

    featureRequests: r.many.FeatureRequestTable({
      from: r.UserTable.id,
      to: r.FeatureRequestTable.userId,
    }),

    cefr: r.one.CEFRTable({
      from: r.UserTable.id,
      to: r.CEFRTable.userId,
    }),

    chats: r.many.ChatTable({
      from: r.UserTable.id,
      to: r.ChatTable.userId,
    }),

    tags: r.many.TagTable({
      from: r.UserTable.id,
      to: r.TagTable.userId,
    }),

    vocabulary: r.many.VocabularyTable({
      from: r.UserTable.id,
      to: r.VocabularyTable.userId,
    }),

    summaries: r.many.SummaryTable({
      from: r.UserTable.id,
      to: r.SummaryTable.userId,
    }),

    learningProgress: r.one.UserLearningProgressTable({
      from: r.UserTable.id,
      to: r.UserLearningProgressTable.id,
    }),
  },

  TagTable: {
    user: r.one.UserTable({
      from: r.TagTable.userId,
      to: r.UserTable.id,
    }),

    flashcards: r.many.FlashcardTable({
      from: r.TagTable.id,
      to: r.FlashcardTable.tagId,
    }),

    chats: r.many.ChatTable({
      from: r.TagTable.id,
      to: r.ChatTable.tagId,
    }),

    bloomlists: r.many.BloomlistTable({
      from: r.TagTable.id,
      to: r.BloomlistTable.tagId,
    }),

    vocabulary: r.many.VocabularyTable({
      from: r.TagTable.id,
      to: r.VocabularyTable.tagId,
    }),

    summaries: r.many.SummaryTable({
      from: r.TagTable.id,
      to: r.SummaryTable.tagId,
    }),
  },

  AccountTable: {
    user: r.one.UserTable({
      from: r.AccountTable.userId,
      to: r.UserTable.id,
    }),
  },

  ChatTable: {
    user: r.one.UserTable({
      from: r.ChatTable.userId,
      to: r.UserTable.id,
    }),

    messages: r.many.ChatMessageTable({
      from: r.ChatTable.id,
      to: r.ChatMessageTable.chatId,
    }),

    tag: r.one.TagTable({
      from: r.ChatTable.tagId,
      to: r.TagTable.id,
    }),

    flashcards: r.many.FlashcardTable({
      from: r.ChatTable.id,
      to: r.FlashcardTable.sourceChatId,
    }),
  },

  ChatMessageTable: {
    chat: r.one.ChatTable({
      from: r.ChatMessageTable.chatId,
      to: r.ChatTable.id,
    }),
  },

  BloomlistTable: {
    user: r.one.UserTable({
      from: r.BloomlistTable.userId,
      to: r.UserTable.id,
    }),

    tag: r.one.TagTable({
      from: r.BloomlistTable.tagId,
      to: r.TagTable.id,
    }),

    todos: r.many.TodoTable({
      from: r.BloomlistTable.id,
      to: r.TodoTable.listId,
    }),
  },

  FlashcardTable: {
    tag: r.one.TagTable({
      from: r.FlashcardTable.tagId,
      to: r.TagTable.id,
    }),
  },

  SummaryTable: {
    user: r.one.UserTable({
      from: r.SummaryTable.userId,
      to: r.UserTable.id,
    }),
  },

  VocabularyTable: {
    user: r.one.UserTable({
      from: r.VocabularyTable.userId,
      to: r.UserTable.id,
    }),
  },

  PlacementQuestionTable: {
    attempt: r.one.PlacementAttemptTable({
      from: r.PlacementQuestionTable.attemptId,
      to: r.PlacementAttemptTable.id,
    }),

    passage: r.one.PlacementPassageTable({
      from: r.PlacementQuestionTable.passageId,
      to: r.PlacementPassageTable.id,
    }),
  },
}));
