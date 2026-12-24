import * as z from 'zod';
import { CEFRLevelValues } from '@/db/schema';
import {
  PlacementQuestionFormatValues,
  PlacementQuestionSkillValues,
} from '@/db/schema/placement-questions.schema';

export const PlacementBlueprintPartValues = [
  'passage_01',
  'passage_02',
  'writing_01',
  'writing_02',
  'grammar',
  'vocabulary',
  'correction',
] as const;

const PlacementBlueprintPartSchema = z.enum(PlacementBlueprintPartValues);

type Skill = (typeof PlacementQuestionSkillValues)[number];
type Format = (typeof PlacementQuestionFormatValues)[number];

const SKILL_RULES: Record<Skill, { count: number; formats: Format[] }> = {
  grammar: { count: 5, formats: ['fill_blank', 'multiple_choice'] },
  vocabulary: { count: 4, formats: ['fill_blank', 'multiple_choice'] },
  sentence_correction: { count: 3, formats: ['sentence_correction'] },
  reading: { count: 6, formats: ['multiple_choice', 'short_answer'] },
  writing: { count: 2, formats: ['writing'] },
};

export const PASSAGE_LEVELS = {
  passage_01: 'a2',
  passage_02: 'b2',
} as const;

export const WRITING_LEVELS = {
  writing_01: 'b1',
  writing_02: 'c1',
} as const;

const PlacementBlueprintSlotSchema = z.object({
  part: PlacementBlueprintPartSchema,
  position: z.number().int().min(1).max(20),
  skill: z.enum(PlacementQuestionSkillValues),
  format: z.enum(PlacementQuestionFormatValues),
  level: z.enum(CEFRLevelValues),
  maxPoints: z.number().int().min(0).max(20),
  wordRange: z
    .object({
      min: z.number().int().positive(),
      max: z.number().int().positive(),
    })
    .refine((word) => word.max > word.min, {
      error: 'Max must be greater than min',
      path: ['wordRange'],
    })
    .optional()
    .nullable(),
});

export const PlacementBlueprintSchema = z
  .array(PlacementBlueprintSlotSchema)
  .length(20)
  .superRefine((blueprints, ctx) => {
    const fail = (message: string) => ctx.addIssue({ code: 'custom', message });

    if (new Set(blueprints.map((b) => b.position)).size !== blueprints.length) {
      fail('Positions must be unique');
    }

    for (const skill of PlacementQuestionSkillValues) {
      const { count } = SKILL_RULES[skill];
      if (blueprints.filter((b) => b.skill === skill).length !== count) {
        fail(`${skill} must have ${count} questions`);
      }
    }

    for (const slot of blueprints) {
      if (!SKILL_RULES[slot.skill].formats.includes(slot.format)) {
        fail(`Position ${slot.position}: format does not match skill`);
      }
      if ((slot.format === 'writing') !== Boolean(slot.wordRange)) {
        fail(`Position ${slot.position}: only writing needs a word range`);
      }
    }
  });
export type PlacementBlueprint = z.infer<typeof PlacementBlueprintSchema>;

export const Blueprint: PlacementBlueprint = [
  // passage 01
  {
    part: 'passage_01',
    position: 1,
    skill: 'reading',
    format: 'multiple_choice',
    level: 'a1',
    maxPoints: 1,
  },
  {
    part: 'passage_01',
    position: 2,
    skill: 'reading',
    format: 'multiple_choice',
    level: 'a2',
    maxPoints: 2,
  },
  {
    part: 'passage_01',
    position: 3,
    skill: 'reading',
    format: 'short_answer',
    level: 'a2',
    maxPoints: 4,
  },

  // passage 02
  {
    part: 'passage_02',
    position: 4,
    skill: 'reading',
    format: 'multiple_choice',
    level: 'b1',
    maxPoints: 3,
  },
  {
    part: 'passage_02',
    position: 5,
    skill: 'reading',
    format: 'multiple_choice',
    level: 'b2',
    maxPoints: 4,
  },
  {
    part: 'passage_02',
    position: 6,
    skill: 'reading',
    format: 'short_answer',
    level: 'c1',
    maxPoints: 10,
  },

  // grammar
  {
    part: 'grammar',
    position: 7,
    skill: 'grammar',
    format: 'fill_blank',
    level: 'a2',
    maxPoints: 2,
  },
  {
    part: 'grammar',
    position: 8,
    skill: 'grammar',
    format: 'fill_blank',
    level: 'a2',
    maxPoints: 2,
  },
  {
    part: 'grammar',
    position: 9,
    skill: 'grammar',
    format: 'fill_blank',
    level: 'b1',
    maxPoints: 3,
  },
  {
    part: 'grammar',
    position: 10,
    skill: 'grammar',
    format: 'multiple_choice',
    level: 'b2',
    maxPoints: 4,
  },
  {
    part: 'grammar',
    position: 11,
    skill: 'grammar',
    format: 'multiple_choice',
    level: 'c1',
    maxPoints: 5,
  },

  // vocab
  {
    part: 'vocabulary',
    position: 12,
    skill: 'vocabulary',
    format: 'multiple_choice',
    level: 'a2',
    maxPoints: 2,
  },
  {
    part: 'vocabulary',
    position: 13,
    skill: 'vocabulary',
    format: 'multiple_choice',
    level: 'b1',
    maxPoints: 3,
  },
  {
    part: 'vocabulary',
    position: 14,
    skill: 'vocabulary',
    format: 'fill_blank',
    level: 'b2',
    maxPoints: 4,
  },
  {
    part: 'vocabulary',
    position: 15,
    skill: 'vocabulary',
    format: 'fill_blank',
    level: 'c2',
    maxPoints: 6,
  },

  // correction
  {
    part: 'correction',
    position: 16,
    skill: 'sentence_correction',
    format: 'sentence_correction',
    level: 'b1',
    maxPoints: 6,
  },
  {
    part: 'correction',
    position: 17,
    skill: 'sentence_correction',
    format: 'sentence_correction',
    level: 'b2',
    maxPoints: 8,
  },
  {
    part: 'correction',
    position: 18,
    skill: 'sentence_correction',
    format: 'sentence_correction',
    level: 'c1',
    maxPoints: 10,
  },

  // writing
  {
    part: 'writing_01',
    position: 19,
    skill: 'writing',
    format: 'writing',
    level: 'b1',
    maxPoints: 6,
    wordRange: {
      min: 50,
      max: 100,
    },
  },
  {
    part: 'writing_02',
    position: 20,
    skill: 'writing',
    format: 'writing',
    level: 'c1',
    maxPoints: 15,
    wordRange: {
      min: 100,
      max: 300,
    },
  },
];
