import { generateText, Output, tool } from 'ai';
import { env } from '@/lib/env/server';
import { openai } from '@/ai/agents/agent-core';
import { generateVocabularyPrompt } from '@/ai/prompts/vocabulary.prompts';
import {
  generateVocabularyInput,
  generateVocabularyOutput,
} from '@/ai/schemas/vocabulary.schema';

export const generateVocabulary = tool({
  description: `
   Generate a complete vocabulary learning resource for a single English word.

  You MUST call this tool whenever the learner:
  - Asks for the meaning or definition of an English word.
  - Asks how to use a word.
  - Asks for pronunciation or phonetics.
  - Provides a word and wants to learn about it.

  Do not generate vocabulary definitions yourself. Use this tool.
  `,
  inputSchema: generateVocabularyInput,
  execute: async ({ word }) => {
    const result = await generateText({
      model: openai(env.MODEL_TIER_2),
      prompt: `Generate a comprehensive vocabulary learning resource
        for the following English word: ${word}`,
      instructions: generateVocabularyPrompt,
      output: Output.object({
        name: 'generate_vocabulary',
        schema: generateVocabularyOutput,
      }),
    });

    return result.output;
  },
});
