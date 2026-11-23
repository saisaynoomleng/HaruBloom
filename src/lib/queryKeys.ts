export const queryKeys = {
  user: {
    todos_lists: {
      all: ['todos-lists'] as const,
      withId: (id: string) => ['todos', id] as const,
    },
    todos: {
      all: (id: string) => ['todos', id] as const,
    },
  },
};
