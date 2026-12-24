import { type InferInsertModel, type InferSelectModel, sql } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-orm/zod';
import * as z from 'zod';
import { cefrLevel } from './cefr.schema';
import { difficulty, timestamps } from './schema-helper';
import { TagTable } from './tags.schema';
import { UserTable } from './users.schema';

export const addedBy = t.pgEnum('vocabulary_added_by', ['haru', 'user']);

export const partOfSpeechValues = [
  'noun',
  'pronoun',
  'verb',
  'adjective',
  'adverb',
  'preposition',
  'conjunction',
  'interjection',
] as const;

export const countabilityValues = [
  'countable',
  'uncountable',
  'both',
  'not_applicable',
] as const;

export const partOfSpeech = t.pgEnum(
  'vocabulary_part_of_speech',
  partOfSpeechValues,
);

export const VocabularyDefinitionSchema = z.object({
  context: z.string(),
  english: z.string(),
  burmese: z.string(),
  countability: z.enum(countabilityValues).nullable(),
});
export type VocabularyDefinition = z.infer<typeof VocabularyDefinitionSchema>;

export const VocabularyExampleSchema = z.object({
  english: z.string(),
  burmese: z.string(),
});
type Example = z.infer<typeof VocabularyExampleSchema>;

export const VocabularyWordFamilySchema = z.object({
  name: z.string(),
  partOfSpeech: z.enum(partOfSpeechValues),
});
type WordFamily = z.infer<typeof VocabularyWordFamilySchema>;

export const frequencyValues = ['common', 'uncommon', 'rare'] as const;
export const frequency = t.pgEnum('vocabulary_frequency', frequencyValues);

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
    contexts: t.json('contexts').$type<string[]>().notNull(),
    partOfSpeech: partOfSpeech('part_of_speech').notNull(),
    phoneticInEnglish: t.text('phonetic_in_english').notNull(),
    phoneticInBurmese: t.text('phonetic_in_burmese').notNull(),
    level: cefrLevel('level').notNull().default('a1'),
    difficulty: difficulty('difficulty').notNull().default('beginner'),
    definitions: t
      .jsonb('definitions')
      .$type<VocabularyDefinition[]>()
      .notNull()
      .default(sql`'[]'::jsonb`),
    usages: t.jsonb('usages').$type<string[]>().notNull(),
    examples: t.jsonb('examples').$type<Example[]>().notNull(),
    wordFamilies: t.jsonb('word_families').$type<WordFamily[]>(),
    collocations: t.jsonb('collocations').$type<string[]>(),
    synonyms: t.jsonb('synonyms').$type<string[]>(),
    antonyms: t.jsonb('antonyms').$type<string[]>(),
    frequency: frequency('frequency').notNull().default('common'),
    isFeatured: t.boolean('is_featured').notNull().default(false),
    addedBy: addedBy('added_by').notNull(),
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

export const CreateVocabularySchema = createInsertSchema(VocabularyTable, {
  definitions: z.array(VocabularyDefinitionSchema),
  usages: z.array(z.string()),
  examples: z.array(VocabularyExampleSchema),
  wordFamilies: z.array(VocabularyWordFamilySchema),
  collocations: z.array(z.string()),
  synonyms: z.array(z.string()),
  antonyms: z.array(z.string()),
});

export const SelectVocabularySchema = createSelectSchema(VocabularyTable, {
  definitions: z.array(VocabularyDefinitionSchema),
  usages: z.array(z.string()),
  examples: z.array(VocabularyExampleSchema),
  wordFamilies: z.array(VocabularyWordFamilySchema),
  collocations: z.array(z.string()),
  synonyms: z.array(z.string()),
  antonyms: z.array(z.string()),
});
