import type { GetAllVocabularyQueryProps } from '@/db/query/vocabulary.query';
import type { InferSelectFlashcardTable } from '@/db/schema';

export const queryKeys = {
  user: {
    bloomlists: {
      all: ['user', 'bloomlists'] as const,
      byId: (id: string) => ['user', 'bloomlists', id] as const,
      list: (orderBy: 'desc' | 'asc') => [
        'user',
        'bloomlists',
        'list',
        orderBy,
      ],
    },
    todos: {
      all: ['user', 'todos'] as const,
      list: ({
        id,
        orderBy,
        filterBy,
      }: {
        id: string;
        orderBy: string;
        filterBy: string;
      }) =>
        [
          'user',
          'todos',
          'id',
          id,
          'list',
          orderBy,
          'filterBy',
          filterBy,
        ] as const,
    },
    testimonials: {
      all: ['user', 'testimonials'] as const,
    },
    featureRequests: {
      all: ['user', 'feature-requests'] as const,
    },
    reportIssues: {
      all: ['user', 'report-issues'] as const,
    },
    chats: {
      all: ['user', 'chats'],
      list: ({ filterBy, orderBy }: { filterBy: string; orderBy: string }) => [
        'user',
        'chats',
        'filterBy',
        filterBy,
        'orderBy',
        orderBy,
      ],
    },
    flashcards: {
      all: ['user', 'flashcards'] as const,
      byId: (id: string) => ['user', 'flashcards', id] as const,
      list: (filters: {
        orderBy?: 'desc' | 'asc';
        tag?: string;
        limit?: number;
        difficulty?: InferSelectFlashcardTable['difficulty'];
        isFeatured?: boolean;
      }) => ['user', 'flashcards', 'list', filters] as const,
    },
    tags: {
      all: ['user', 'tags'] as const,
      list: ({
        orderBy,
        sortBy,
        limit,
      }: {
        orderBy: 'asc' | 'desc';
        sortBy: 'asc' | 'desc';
        limit: number;
      }) =>
        [
          'user',
          'tags',
          'orderBy',
          orderBy,
          'sortBy',
          sortBy,
          'limit',
          limit,
        ] as const,
    },
    summaries: {
      all: ['user', 'summaries'] as const,
      byId: (id: string) => ['user', 'summaries', id] as const,
      list: ({
        sortByDate,
        limit,
        isFeatured,
      }: {
        sortByDate?: 'asc' | 'desc';
        limit?: number;
        isFeatured?: boolean;
      }) =>
        [
          'user',
          'summaries',
          'limit',
          limit,
          'sortByDate',
          sortByDate,
          'isFeatured',
          isFeatured,
        ] as const,
    },
    vocabulary: {
      all: ['user', 'vocabulary'] as const,
      list: (filters?: Omit<GetAllVocabularyQueryProps, 'userId'>) =>
        [...queryKeys.user.vocabulary.all, filters] as const,
      byId: (id: string) => [...queryKeys.user.vocabulary.all, id] as const,
    },
  },
};
