export const queryKeys = {
  user: {
    bloomlists: {
      all: ['bloomlists'] as const,
      withId: (id: string) => ['todos', id] as const,
    },
    todos: {
      all: (id: string) => ['todos', id] as const,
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
