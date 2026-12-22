import { runToolGeneration } from '@/ai/agents/agent-core';
import { suggestVocabularyPrompt } from '@/ai/prompts/vocabulary.prompts';
import {
  suggestVocabularyInput,
  suggestVocabularyOutput,
} from '@/ai/schemas/vocabulary.schema';

import { tool } from 'ai';

export const suggestVocabulary = tool({
  description: `Suggest vocabulary words that the user should learn.

  # Use this tool when:
  - The user asks for vocabulary recommendations.
  - The user wants to discover new words.
  - The user wants vocabulary suitable for their CEFR level.
  - The user wants vocabulary related to a particular topic or subject.

  # Important:
  - This tool only suggests vocabulary words.
  - It does not generate detailed definitions, explanations, or examples.
  - Use generateVocabulary when the user requests detailed vocabulary information.`,

  inputSchema: suggestVocabularyInput,

  execute: async ({ level, topic, total }) => {
    const result = await runToolGeneration({
      instructions: suggestVocabularyPrompt,
      prompt: `
      Suggest vocabulary using the following requirements:

      - CEFR Level: ${level ?? 'B2'}
      - Number of words: ${total ?? '3–5'}
      - Topic: ${topic ?? 'A variety of useful everyday topics'}

      Follow the system instructions carefully.
      `,
      output: suggestVocabularyOutput,
    });

    return result;
  },
});
