export const queryKeys = {
  user: {
    todos: {
      all: ['todos'] as const,
      withId: (id: string) => ['todos', id] as const,
    },
  },
};
