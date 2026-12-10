import * as t from 'drizzle-orm/pg-core';
import { FlashcardTable } from './flashcards.schema';
import { timestamps } from './schema-helper';

export const FlashcardExampleTable = t.pgTable(
  'flashcard_examples',
  {
    id: t.uuid('id').primaryKey().notNull().defaultRandom(),
    flashcardId: t
      .uuid('flashcard_id')
      .references(() => FlashcardTable.id, { onDelete: 'cascade' })
      .notNull(),
    text: t.text('text').notNull(),
    ...timestamps,
  },
  (table) => [
    t.index('flashcardExample_flashcardId_idx').on(table.flashcardId),
  ],
);
