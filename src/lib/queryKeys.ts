import type { GetAllVocabularyQueryProps } from '@/db/query/vocabulary.query';
import type { cefrLevel, InferSelectFlashcardTable } from '@/db/schema';

export const queryKeys = {
  user: {
    tags: {
      all: ['user', 'tags'] as const,
      list: (filters: {
        orderBy: 'asc' | 'desc';
        sortBy: 'asc' | 'desc';
        limit: number;
      }) => [...queryKeys.user.tags.all, filters] as const,
      byId: (id: string) => [...queryKeys.user.tags.all, id] as const,
    },
    bloomlists: {
      all: ['user', 'bloomlists'] as const,
      list: (orderBy: 'desc' | 'asc') => [
        'user',
        'bloomlists',
        'list',
        orderBy,
      ],
      byId: (id: string) => [...queryKeys.user.bloomlists.all, id] as const,
    },
    todos: {
      all: ['user', 'todos'] as const,
      list: (filters: { id: string; orderBy: string; filterBy: string }) =>
        [...queryKeys.user.todos.all, filters] as const,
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
      list: (filters: { filterBy: string; orderBy: string }) => [
        ...queryKeys.user.chats.all,
        filters,
      ],
    },
    flashcards: {
      all: ['user', 'flashcards'] as const,
      list: (filters: {
        orderBy?: 'desc' | 'asc';
        tag?: string;
        limit?: number;
        difficulty?: InferSelectFlashcardTable['difficulty'];
        isFeatured?: boolean;
      }) => [...queryKeys.user.flashcards.all, filters] as const,
      byId: (id: string) => [...queryKeys.user.flashcards.all, id] as const,
    },
    summaries: {
      all: ['user', 'summaries'] as const,
      list: (filters: {
        sortByDate?: 'asc' | 'desc';
        limit?: number;
        isFeatured?: boolean;
      }) => [...queryKeys.user.summaries.all, filters] as const,
      byId: (id: string) => [...queryKeys.user.summaries.all, id] as const,
    },
    vocabulary: {
      all: ['user', 'vocabulary'] as const,
      list: (filters?: Omit<GetAllVocabularyQueryProps, 'userId'>) =>
        [...queryKeys.user.vocabulary.all, filters] as const,
      byId: (id: string) => [...queryKeys.user.vocabulary.all, id] as const,
    },
    cefrLevel: {
      all: ['user', 'cefrLevel'] as const,
    },
  },
};
