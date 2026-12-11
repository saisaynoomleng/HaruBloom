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
      list: ({
        filterBy,
        orderBy,
        tag,
      }: {
        filterBy: string;
        orderBy: string;
        tag: string;
      }) =>
        [
          'user',
          'flashcards',
          'filterBy',
          filterBy,
          'orderBy',
          orderBy,
          'tag',
          tag,
        ] as const,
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
  },
};
