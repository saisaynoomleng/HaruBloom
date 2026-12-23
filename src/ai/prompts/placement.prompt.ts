export const PLACEMENT_PROMPT_VERSION = 'v1';

export const PlacementSystemPrompt = `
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
`.trim();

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
  return Array.from(
    { length: count },
    () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0],
  );
}

// const PASSAGE_WORDS: Record<CEFRLevel, string> = {
//   a1: '60-100',
//   a2: '100-160',
//   b1: '150-200',
//   b2: '220-300',
//   c1: '400-550',
//   c2: '600-800',
// };
