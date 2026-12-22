import { tool } from 'ai';
import { runToolGeneration } from '@/ai/agents/agent-core';
import { generateVocabularyPrompt } from '@/ai/prompts/vocabulary.prompts';
import {
  generateVocabularyInput,
  GenerateVocabularyOutput,
} from '@/ai/schemas/vocabulary.schema';

export const generateVocabulary = tool({
  description: `
   Generate complete educational vocabulary entries for English learners.

  # Use this tool when:
  - The learner wants to study specific vocabulary words.
  - The learner wants detailed definitions and explanations.
  - The learner wants examples, phonetics, translations, and usage information.

  **This tool generates vocabulary learning content, not vocabulary recommendations.**
  `,
  inputSchema: generateVocabularyInput,
  execute: async ({ word }) => {
    const result = await runToolGeneration({
      prompt: `Generate a comprehensive vocabulary learning resource
        for the following English word: ${word}`,
      instructions: generateVocabularyPrompt,
      output: GenerateVocabularyOutput,
    });

    return result;
  },
});
