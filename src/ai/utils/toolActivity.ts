export const TOOL_ACTIVITIES = {
  webSearch: {
    description: 'Looking for useful learning materials',
  },
  getDateTime: {
    description: 'Getting the current time',
  },
  getWeather: {
    description: 'Getting the current weather ',
  },

  // vocabulary
  generateVocabulary: {
    description: 'Getting the vocabulary definitions and examples.',
  },
  suggestVocabulary: {
    description: 'Searching for the suitable vocabulary for you.',
  },
  compareVocabulary: {
    description: 'Looking into each word carefully.',
  },
} as const satisfies Record<
  string,
  {
    description: string;
  }
>;

export type ToolName = keyof typeof TOOL_ACTIVITIES;
export type ToolActivity = (typeof TOOL_ACTIVITIES)[ToolName];

export const getToolActivity = (
  name: string,
): ToolActivity | { description: string } => {
  if (name in TOOL_ACTIVITIES) {
    return TOOL_ACTIVITIES[name as ToolName];
  }

  return {
    description: 'Haru is processing your request',
  };
};
