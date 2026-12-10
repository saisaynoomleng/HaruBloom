import * as t from 'drizzle-orm/pg-core';
import { FlashcardTable } from './flashcards.schema';
import { timestamps } from './schema-helper';

export const FlashcardTagTable = t.pgTable(
  'flashcard_tags',
  {
    id: t.uuid('id').primaryKey().notNull().defaultRandom(),
    flashcardId: t
      .uuid('flashcard_id')
      .references(() => FlashcardTable.id, { onDelete: 'cascade' })
      .notNull(),
    name: t.varchar('name', { length: 255 }).notNull(),
    ...timestamps,
  },
  (table) => [t.index('flashcardTag_flashcardId_idx').on(table.flashcardId)],
);
