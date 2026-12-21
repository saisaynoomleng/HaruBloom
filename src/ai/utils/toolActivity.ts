export const TOOL_ACTIVITIES = {
  webSearch: {
    label: 'Finding resources',
    description: 'Looking for useful learning materials',
  },
  getDateTime: {
    label: 'Checking the date & time',
    description: 'Getting the current time',
  },
  getWeather: {
    label: 'Checking weather',
    description: 'Getting the current weather ',
  },
  // vocabulary
  generateVocabulary: {
    label: 'Looking up the dictionary',
    description: 'Getting the vocabulary definitions and examples.',
  },
  suggestVocabulary: {
    label: 'Opening up a dictionary',
    description: 'Searching for the suitable vocabulary for you.',
  },
} as const satisfies Record<
  string,
  {
    label: string;
    description: string;
  }
>;

export type ToolName = keyof typeof TOOL_ACTIVITIES;
export type ToolActivity = (typeof TOOL_ACTIVITIES)[ToolName];

export const getToolActivity = (
  name: string,
): ToolActivity | { label: string; description: string } => {
  if (name in TOOL_ACTIVITIES) {
    return TOOL_ACTIVITIES[name as ToolName];
  }

  return {
    label: 'Working on your request',
    description: 'Haru is processing your request',
  };
};
