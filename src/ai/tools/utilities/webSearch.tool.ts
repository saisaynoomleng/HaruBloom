import { haru } from '../../agents/agent-core';

export const webSearch = haru.tools.webSearch({
  externalWebAccess: true,
  searchContextSize: 'low',
  userLocation: {
    type: 'approximate',
  },
});
