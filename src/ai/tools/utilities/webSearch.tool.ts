import { openai } from '../../agents/agent-core';

export const webSearch = openai.tools.webSearch({
  externalWebAccess: true,
  searchContextSize: 'low',
  userLocation: {
    type: 'approximate',
  },
});
