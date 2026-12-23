import { tool } from 'ai';
import { runToolGeneration } from '@/ai/agents/agent-core';
import { compareVocabularyPrompt } from '@/ai/prompts/vocabulary.prompts';
import {
  compareVocabularyInput,
  compareVocabularyOutput,
} from '@/ai/schemas/vocabulary.schema';

export const compareVocabulary = tool({
  description: `
    # Compare different vocabulary with usage, and examples.

    # Use this tool when:
    - The learner asks for vocabulary comparision
    - The learner wants to know which word to use when
    - The learner is unclear for each vocabulary usage

    **This tool only compare vocabulary. It does not generate detailed vocabulary definitions**
  `,
  inputSchema: compareVocabularyInput,
  execute: async ({ vocabulary }) => {
    const vocabs = vocabulary.join(', ');

    const result = await runToolGeneration({
      instructions: compareVocabularyPrompt,
      prompt: `Compare these vocabulary: ${vocabs} and provide examples, usage, and formality.`,
      output: compareVocabularyOutput,
    });

    return result;
  },
});
