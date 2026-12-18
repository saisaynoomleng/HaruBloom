import { tool } from 'ai';
import {
  compareVocabularyInput,
  generateVocabularyExamplesInput,
  generateVocabularyInput,
  suggestVocabularyInput,
  translateVocabularyInput,
} from './schema';

export const generateVocabulary = tool({
  description: 'provide vocabulary definition, phonetics, and usage',
  inputSchema: generateVocabularyInput,
  execute: async () => {},
});

export const suggestVocabulary = tool({
  description: 'suggest vocabulary with questions, answers and examples',
  inputSchema: suggestVocabularyInput,
  execute: async () => {},
});

export const generateVocabularyExamples = tool({
  description: 'provide examples for a particular vocabulary',
  inputSchema: generateVocabularyExamplesInput,
});

export const translateVocabulary = tool({
  description: 'translate vocabulary to the prefferred language.',
  inputSchema: translateVocabularyInput,
});

export const compareVocabulary = tool({
  description: 'compare different vocabulary',
  inputSchema: compareVocabularyInput,
});
