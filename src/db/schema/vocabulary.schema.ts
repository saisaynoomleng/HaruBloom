import { type InferInsertModel, type InferSelectModel, sql } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import { timestamps, vocabularyAddedBy } from './schema-helper';
import { TagTable } from './tags.schema';
import { UserTable } from './users.schema';

export const VocabularyTable = t.pgTable(
  'vocabulary',
  {
    id: t.uuid('id').primaryKey().notNull().defaultRandom(),
    userId: t
      .uuid('user_id')
      .references(() => UserTable.id, { onDelete: 'cascade' })
      .notNull(),
    tagId: t
      .uuid('tag_id')
      .references(() => TagTable.id, { onDelete: 'set null' }),
    name: t.varchar('name', { length: 255 }).notNull(),
    phoneticInEnglish: t.text('phonetic_in_english').notNull(),
    phoneticInBurmese: t.text('phonetic_in_burmese').notNull(),
    definitionInEnglish: t.text('definition_in_english').notNull(),
    definitionInBurmese: t.text('definition_in_burmese').notNull(),
    isFeatured: t.boolean('is_featured').notNull().default(false),
    examples: t.jsonb('examples').$type<string[]>().notNull(),
    addedBy: vocabularyAddedBy('added_by').notNull(),
    ...timestamps,
  },
  (table) => [
    t.index('vocabulary_userId_idx').on(table.userId),
    t
      .uniqueIndex('vocabulary_userId_unique_idx')
      .on(table.userId, sql`lower(${table.name})`),
    t.index('vocabulary_tagId_idx').on(table.tagId),
  ],
);

export type InferSelectVocabularyTable = InferSelectModel<
  typeof VocabularyTable
>;
export type InferInsertVocabularyTable = InferInsertModel<
  typeof VocabularyTable
>;
