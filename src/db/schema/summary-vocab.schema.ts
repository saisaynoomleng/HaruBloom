import * as t from 'drizzle-orm/pg-core';
import { SummaryTable } from './summaries.schema';
import { VocabularyTable } from './vocabulary.schema';

export const SummaryVocabularyJoinTable = t.pgTable(
  'summary_vocabulary',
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
    t.index('summary_vocab_vocabularyId_idx').on(table.vocabularyId),
  ],
);
