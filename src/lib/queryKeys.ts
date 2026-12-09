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
      all: ['testimonials'] as const,
    },
    featureRequests: {
      all: ['feature-requests'] as const,
    },
    chats: {
      all: ['chats'] as const,
      byId: (id: string) => ['chats', id] as const,
    },
    reportIssues: {
      all: ['report-issues'] as const,
    },
  },
};
