import type { OpenAILanguageModelResponsesOptions } from '@ai-sdk/openai';
import { generateText, Output, stepCountIs } from 'ai';
import { env } from '@/lib/env/server';
import { openai } from './agent-core';
import * as p from '../prompts/placement.prompt';
import { PlacementTestSchema } from '../schemas/placement/placement.schema';

import 'dotenv/config';

const TOPICS = [
  'daily routines',
  'food and cooking',
  'travel',
  'work and careers',
  'health and exercise',
  'technology',
  'the environment',
  'hobbies',
  'education',
  'shopping',
  'city and country life',
  'friendship',
] as const;

export function pickTopics(count: number): string[] {
  const pool: string[] = [...TOPICS];
  const selected: string[] = [];

  for (let i = 0; i < count; i++) {
    const random = Math.floor(Math.random() * pool.length);
    const [topic] = pool.splice(random, 1);
    selected.push(topic);
  }

  return selected;
}

const [t1, t2, t3, t4] = pickTopics(4);

const prompt = [
  'Write the whole placement test in one response.',
  p.placementPassagePrompt('passage_01', t1),
  p.placementPassagePrompt('passage_02', t2),
  p.placementWritingPrompt('writing_01', t3),
  p.placementWritingPrompt('writing_02', t4),
  p.placementGrammarPrompt(),
  p.placementVocabularyPrompt(),
  p.placementCorrectionPrompt(),
].join('\n\n---\n\n');

export const PlacementQuestionAgent = async () => {
  const result = await generateText({
    model: openai(env.MODEL_TIER_2),
    instructions: p.placementSystemPrompt,
    prompt,
    output: Output.object({
      name: 'placement_question',
      schema: PlacementTestSchema,
    }),
    stopWhen: stepCountIs(1),
    providerOptions: {
      openai: {
        strictJsonSchema: true,
        reasoningEffort: 'medium',
      } satisfies OpenAILanguageModelResponsesOptions,
    },
  });

  const { reading, writing, grammar, vocabulary, sentenceCorrection } =
    result.output;

  const positions = [
    ...reading.flatMap((r) => [...r.multipleChoice, r.shortAnswer]),
    ...writing.map((w) => w.question),
    ...grammar.multipleChoice,
    ...grammar.fillBlank,
    ...vocabulary.multipleChoice,
    ...vocabulary.fillBlank,
    ...sentenceCorrection.questions,
  ].map((q) => q.position);

  const valid =
    new Set(positions).size === 20 && positions.every((n) => n >= 1 && n <= 20);

  if (valid)
    return {
      output: result.output,
      modelId: result.finalStep.response.modelId,
    };
  else throw new Error('Could not generate the placement test');
};
