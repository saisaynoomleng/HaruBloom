import type { Rubric } from './rubric.schema';

export const writingRubric: Rubric = {
  key: 'writing_general',
  name: 'General Writing Assessment',
  description:
    'Evaluates the learner’s ability to communicate ideas clearly in written English.',

  criteria: [
    {
      key: 'task_response',
      name: 'Task Response',
      description: 'How effectively the learner addresses the writing prompt.',

      weight: 2,

      levels: [
        { score: 0, description: 'Does not address the task.' },
        { score: 1, description: 'Addresses very little of the task.' },
        {
          score: 2,
          description: 'Addresses the main task but misses important details.',
        },
        {
          score: 3,
          description: 'Addresses the task adequately with relevant details.',
        },
        {
          score: 4,
          description:
            'Fully addresses the task with relevant and developed ideas.',
        },
      ],
    },
    {
      key: 'organization',
      name: 'Organization',
      description: 'How logically ideas are organized and connected.',

      weight: 1,

      levels: [
        { score: 0, description: 'Ideas are impossible to follow.' },
        { score: 1, description: 'Ideas are poorly organized.' },
        {
          score: 2,
          description: 'Some organization, but connections are often unclear.',
        },
        {
          score: 3,
          description: 'Ideas are generally organized and connected.',
        },
        {
          score: 4,
          description: 'Ideas flow logically with clear connections.',
        },
      ],
    },
    {
      key: 'grammar_accuracy',
      name: 'Grammar Accuracy',
      description: 'Accuracy and variety of grammatical structures.',

      weight: 2,

      levels: [
        {
          score: 0,
          description:
            'Grammar errors make the response difficult to understand.',
        },
        {
          score: 1,
          description: 'Frequent errors in basic grammatical structures.',
        },
        {
          score: 2,
          description:
            'Some accurate structures, but noticeable recurring errors.',
        },
        {
          score: 3,
          description: 'Generally accurate grammar with occasional errors.',
        },
        {
          score: 4,
          description:
            'Consistently accurate use of a range of grammatical structures.',
        },
      ],
    },
    {
      key: 'vocabulary_range',
      name: 'Vocabulary Range',
      description: 'Range, appropriateness, and accuracy of vocabulary.',

      weight: 1,

      levels: [
        {
          score: 0,
          description: 'Extremely limited vocabulary prevents communication.',
        },
        {
          score: 1,
          description:
            'Very limited vocabulary with frequent inappropriate word choices.',
        },
        {
          score: 2,
          description: 'Adequate basic vocabulary but limited variety.',
        },
        {
          score: 3,
          description:
            'Good vocabulary range with generally appropriate word choices.',
        },
        {
          score: 4,
          description: 'Wide and precise vocabulary used appropriately.',
        },
      ],
    },
  ],
};
