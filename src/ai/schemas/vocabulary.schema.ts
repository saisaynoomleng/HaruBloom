import * as z from 'zod';
import {
  cefrValues,
  countabilityValues,
  difficultyValues,
  frequencyValues,
  partOfSpeechValues,
} from '@/db/schema';

export const GenerateVocabularyOutput = z.object({
  name: z
    .string()
    .trim()
    .min(1)
    .describe(`The base vocabulary word in its canonical form.`),
  contexts: z
    .array(
      z.string().describe(
        `Contextual explanations of the vocabulary in Burmese.
     `,
      ),
    )
    .describe(
      `Array of min length of 1 and max length of 5 of contextual explanations in Burmese
      For eg:
        Vocabulary: implication
        Contexts: 
          - နောက်ဆက်တွဲ အကျိုးသက်ရောက်မှု 
          - သွယ်၀ိုက်ဆိုလိုချက် 
          - ပါ၀င်ပတ်သက်ကြောင်းညွှန်ပြခြင်း`,
    )
    .min(1)
    .max(5),
  partOfSpeech: z
    .enum(partOfSpeechValues)
    .describe(
      'a group of words that share the same grammatical function and properties in a sentence. For eg. noun, verbs, adjective, etc.',
    ),
  phoneticInEnglish: z
    .string()
    .describe(
      'The standard IPA (International Phonetic Alphabet) transcription of the vocabulary pronunciation. Example: /ˈæp.əl/ for "apple", /ˈbjuː.tɪ.fəl/ for "beautiful".',
    ),
  phoneticInBurmese: z
    .string()
    .describe(
      `A simplified pronunciation guide written using the learner’s native language script (Burmese for Burmese learners). It should approximate how the English word sounds, making it easy for non-English speakers to pronounce. Example: "apple" → "အဲပ်-ပလ်", "beautiful" → "ဗျူး-တီ-ဖုလ်".`,
    ),
  definitions: z
    .array(
      z.object({
        context: z.string().describe(
          `A short label describing the particular meaning or situation.
            For eg:
              Vocabulary: implication
              context: Possible future effect`,
        ),
        english: z
          .string()
          .describe(`A clear English definition of this particular meaning.
            For eg:
              Vocabulary: implication
              english: a possible future effect or result of an action, event, decision etc`),
        burmese: z
          .string()
          .describe(`An accurate Burmese translation or explanation of this meaning.
          For eg:
            Vocabulary: implication
            burmese: လုပ်ရပ်တစ်ခု သို့မဟုတ် ဆုံးဖြတ်ချက်တစ်ခုကြောင့် ဖြစ်လာနိုင်သော အကျိုးဆက်။`),
        countability: z
          .enum(countabilityValues)
          .describe(
            `countablilty of the nouns, 
          For eg:
            Vocabulary: implication
            countabilty: 'countable'`,
          )
          .nullable(),
      }),
    )
    .describe(
      'array of min length of 1 and max length of 5 of the different vocabulary definitions or meanings',
    )
    .min(1)
    .max(5),
  usages: z
    .array(z.string().describe('usage of the vocabulary'))
    .min(1)
    .max(5)
    .describe(
      `array of min length of 1 and max length of 5 of usages for the particular vocabulary.
        For eg:
          Vocabulary: implication
          usages:
            - implications of something
            - implications for somebody/something
            - consider/discuss/examine the implications`,
    ),
  examples: z
    .array(
      z.object({
        english: z.string().describe(`Example of the vocabulary in English.
          For eg:
            Vocabulary: implication
            english: This election has profound implications for the future of U.S. democracy.`),
        burmese: z.string().describe(`Example of the vocabulary in Burmese. 
          For eg:
            Vocabulary: implication
            burmese: ဒီ‌ရွေးကောက်ပွဲဟာ အမေရိကန် ဒီမိုက‌ရေစီရဲ့ အနာဂတ်အတွက် နက်ရှိုင်းတဲ့ အကျိုးသက်ရောက်မှုတွေရှိတယ်`),
      }),
    )
    .min(1)
    .max(5)
    .describe(
      'array of min length of 1 and max length of 5 of vocabluary examples pair in both English and Burmese',
    ),
  wordFamilies: z
    .array(
      z.object({
        name: z.string().describe(
          `The actual word family
              For eg:
                Vocabulary: implication
                name: imply`,
        ),
        partOfSpeech: z
          .enum(partOfSpeechValues)
          .describe(
            'a group of words that share the same grammatical function and properties in a sentence. For eg. noun, verbs, adjective, etc.',
          ),
      }),
    )
    .max(5)
    .describe('array of max length of 5 of vocabulary families'),
  collocations: z
    .array(
      z.string().describe(`Collocation of the vocabulary.
      For eg:
        Vocabulary: implication
        collocation: constitutional implications`),
    )
    .describe(
      `array of min length of 1 and max length of 6 of collocations of the vocabulary.
        For eg:
          Vocabulary: implication
          collocations: 
            - profound implications
            - far-reaching implications
            - constitutional implications
            - possible implications`,
    )
    .min(1)
    .max(6),
  synonyms: z
    .array(z.string().describe('synonym of the vocabulary'))
    .max(5)
    .describe(
      `array of max length of 5 of synonyms of the vocabulary.
        For eg:
          Vocabulary: impliation
          synonyms: 
            - consequence 
            - remification 
            - suggestion 
            - insinuation`,
    ),
  antonyms: z
    .array(z.string().describe('antonym of the vocabulary'))
    .max(5)
    .describe(
      `array of max length of 5 of antonyms of the vocabulary.
        For eg:
          Vocabulary: impliation
          synonyms: explicit`,
    ),
  level: z
    .enum(cefrValues)
    .describe(
      'The CEFR proficiency level (A1–C2) most appropriate for learning and using this vocabulary.',
    ),
  difficulty: z
    .enum(difficultyValues)
    .describe(
      'The relative learning difficulty of this vocabulary for an English learner.',
    ),
  frequency: z
    .enum(frequencyValues)
    .describe(
      'How frequently this vocabulary is used in everyday English and real-world communication.',
    ),
});
export type GenerateVocabularyResult = z.infer<typeof GenerateVocabularyOutput>;

export const generateVocabularyInput = z.object({
  word: z
    .string()
    .describe(
      'The word the learner want to generate the definition, phonetic, examples for',
    ),
});

export const suggestVocabularyInput = z.object({
  level: z
    .enum(cefrValues)
    .nullable()
    .default(null)
    .describe(
      'The learner’s current CEFR proficiency level. If null, use B2 as the default.',
    ),

  total: z
    .number()
    .int()
    .positive()
    .max(50)
    .nullable()
    .default(null)
    .describe(
      'The number of vocabulary words to suggest. If null, suggest 3–5 words.',
    ),

  topic: z
    .string()
    .nullable()
    .default(null)
    .describe(
      `The subject, theme, or domain the suggested vocabulary should relate to.

      Examples:
      - taxes: taxable income, deductible, tax return
      - business: negotiation, revenue, stakeholder
      - healthcare: diagnosis, prescription, symptoms
      - technology: infrastructure, deployment, scalability

      If null, suggest vocabulary from a variety of useful everyday topics.`,
    ),
});

export const suggestVocabularyOutput = z.object({
  vocabulary: z
    .array(
      z.object({
        name: z.string().min(1).describe('The base vocabulary word'),
        partOfSpeech: z
          .enum(partOfSpeechValues)
          .describe(
            'a group of words that share the same grammatical function and properties in a sentence. For eg. noun, verbs, adjective, etc.',
          ),
        definitionInEnglish: z
          .string()
          .min(1)
          .describe('A clear English definition for the vocabulary'),
        definitionInBurmese: z
          .string()
          .min(1)
          .describe('A clear Burmese definition for the vocabulary'),
        examples: z
          .array(z.string().describe('Example usage for the vocabulary'))
          .min(1)
          .max(3),
      }),
    )
    .min(3)
    .describe('Array of suggested vocabulary'),
});
export type SuggestVocabularyOutputResult = z.infer<
  typeof suggestVocabularyOutput
>;

export const compareVocabularyInput = z.object({
  vocabulary: z
    .array(z.string())
    .describe('The vocabulary learner provide to compare'),
});

export const compareVocabularyOutput = z.object({
  vocabulary: z.array(
    z.object({
      name: z.string().describe('The vocabulary word being compared.'),
      usage: z
        .string()
        .describe(
          'Explain when and how this word is used in real-world situations. Include natural conversational contexts.',
        ),
      definitionInEnglish: z
        .string()
        .describe('A clear and learner-friendly English definition.'),
      definitionInBurmese: z
        .string()
        .describe(
          'An accurate Burmese translation and explanation of the word, preserving its intended meaning.',
        ),
      example: z
        .string()
        .describe(
          'A natural, grammatically correct example sentence demonstrating this particular usage.',
        ),
      formality: z
        .enum(['formal', 'informal', 'neutral', 'mixed'])
        .describe(
          'Describe the overall formality of the vocabulary being compared. Use mixed when the words have different levels of formality.',
        ),
    }),
  ),
  comparison: z.array(
    z
      .string()
      .describe(
        'Explain the similarities and differences between the vocabulary words. Focus on meaning, context, nuance, and when one word is more appropriate than another. Give practical recommendations for choosing the right word.',
      ),
  ),
});
export type CompareVocabularyOutputResult = z.infer<
  typeof compareVocabularyOutput
>;
