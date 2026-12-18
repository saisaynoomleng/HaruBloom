import { stepCountIs, ToolLoopAgent } from 'ai';
import { env } from '@/lib/env/server';
import { openai } from '../agent-core';
import { systemPrompt } from './vocabulary.prompts';
import {
  compareVocabulary,
  generateVocabulary,
  generateVocabularyExamples,
  suggestVocabulary,
  translateVocabulary,
} from './vocabulary.tools';

export const VocabularyCoach = new ToolLoopAgent({
  model: openai(env.MODEL_TIER_2),
  instructions: systemPrompt,
  tools: {
    generateVocabulary,
    suggestVocabulary,
    generateVocabularyExamples,
    translateVocabulary,
    compareVocabulary,
  },
  stopWhen: stepCountIs(5),
});
