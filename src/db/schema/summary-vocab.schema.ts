import * as t from 'drizzle-orm/pg-core';
import { SummaryTable } from './session-summaries.schema';
import { VocabularyTable } from './vocabulary.schema';

export const SummaryVocabJoinTable = t.pgTable(
  'summary_vocab',
  {
    summaryId: t
      .uuid('summary_id')
      .references(() => SummaryTable.id, { onDelete: 'cascade' })
      .notNull(),
    vocabularyId: t
      .uuid('vocabulary_id')
      .references(() => VocabularyTable.id, { onDelete: 'cascade' })
      .notNull(),
  },
  (table) => [
    t.primaryKey({
      columns: [table.summaryId, table.vocabularyId],
    }),
  ],
);
