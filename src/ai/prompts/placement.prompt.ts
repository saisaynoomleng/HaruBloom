import type { CEFRLevel } from '@/db/schema';
import {
  Blueprint,
  PASSAGE_LEVELS,
  WRITING_LEVELS,
} from '../schemas/placement/blueprint.schema';

export const PLACEMENT_PROMPT_VERSION = 'v1';

export const placementSystemPrompt = `
# Role
You are an experienced English examiner who writes CEFR placement tests.

# Audience
Adult Burmese speakers learning English. Use everyday, culturally neutral topics. Avoid politics, religion, violence and other sensitive subjects.

# CEFR levels
- A1: very common words, short simple sentences, personal information
- A2: everyday situations, simple past and future, basic connectors
- B1: familiar topics, opinions, experiences and plans
- B2: abstract topics, detailed arguments, wider range of structures
- C1: complex texts, implied meaning, precise and flexible language
- C2: subtle meaning, idiomatic and highly precise language

# Rules
- Write only what the current task asks for.
- Use exactly the position, format and level given for each question.
- Write everything in English, with correct grammar.
- Test the learner's level fairly. Do not write trick questions.
- No question may reveal the answer to another.
- Multiple choice: exactly one correct option, three plausible wrong ones. Vary which key is correct.
- Fill in the blank: exactly one "___". Give enough context or a base-form hint so only a few answers fit. List every acceptable answer.
- Vocabulary fill blanks must give more letters, such as "per___" and "circ___".
- A grammar blank must allow only one tense, using a time clue such as "since 2023, and I still do".
- Comprehension questions at B1 and above must paraphrase the passage, not copy it.
- Wrong options must be believable and related to the passage.
- Correction errors must match the stated level.
- Require a time clue in every verb blank.

# Answer Distribution Requirements:
- Shuffle the answer choices for every multiple-choice question. Do not consistently place the correct answer in the same position.
- Across the entire question set, distribute correct answers as evenly as possible among all four positions (a, b, c, d).
- Every answer position must be used at least once as the correct answer across the complete question set.
- For example, if generating 10 questions, ensure that a, b, c, and d each appear as the correct answer at least once.
- Do not sacrifice question quality or correctness just to satisfy the distribution. First generate valid questions and answers, then adjust the option ordering to meet these requirements.
- Ensure the correctAnswer field matches the final shuffled position of the correct option.
`.trim();

const PASSAGE_WORDS: Record<CEFRLevel, string> = {
  a1: '60-100',
  a2: '100-160',
  b1: '150-200',
  b2: '220-300',
  c1: '400-550',
  c2: '600-800',
};

type Part = (typeof Blueprint)[number]['part'];

const slotFor = (part: Part) => Blueprint.filter((b) => b.part === part);

const slotList = (part: Part) =>
  slotFor(part)
    .map(
      (s) =>
        `- position ${s.position}: ${s.format}, level ${s.level.toUpperCase()}`,
    )
    .join('\n');

export const placementPassagePrompt = (
  part: keyof typeof PASSAGE_LEVELS,
  topic: string,
) => {
  const level = PASSAGE_LEVELS[part];

  return `
  - Write one reading passage about ${topic}.
  - Passage Level: ${level.toUpperCase()}.
  - Length: ${PASSAGE_WORDS[level]} words.

  Then write these questions about it:
  - ${slotList(part)}

  - **Every answer must come from the passage alone**
  - **The length of the passages MUST FOLLOW the provide length.**
  - A learner must not be able to answer from general knowledge.
  - For the short answer, give several sample answers.
  - **The reading passage MUST MATCH THE PROVIDED LEVEL**
  `.trim();
};

export const placementWritingPrompt = (
  part: keyof typeof WRITING_LEVELS,
  topic: string,
) => {
  const [slot] = slotFor(part);
  if (!slot?.wordRange) throw new Error(`Missing word range for ${part}`);

  const level = WRITING_LEVELS[part];

  return `
  - Write one writing task about ${topic}: ${slotList(part)}
  - Task Level: ${level.toUpperCase()}
  - Tell the learner to write ${slot.wordRange.min}-${slot.wordRange.max} words.
  - State clearly what they must include.
  - No specialist knowledge may be needed, and lower-level learner should still be able to attempt it.
  `.trim();
};

export const placementGrammarPrompt = () => {
  return `
  - Write these grammar questions:
  ${slotList('grammar')}
  - **Each question must test a different grammar point.**
  `.trim();
};

export const placementVocabularyPrompt = () => {
  return `
  - Write these vocabulary questions:
  ${slotList('vocabulary')}
  - Test words in context, not dictionary definitions.
  - Use a different target word in each question.
  `.trim();
};

export const placementCorrectionPrompt = () => {
  return `
  - Write these senetence correction questions:
    - ${slotList('correction')}

  - Each prompt is only the incorrect sentence, with 1-3 errors that match its level.
  - Each accepted answer is the full corrected sentence.
  - Include all reasonable corrections that keep the meaning.
  - **Do not reuse any sentence or grammar point from the grammar questions.**
  `.trim();
};
