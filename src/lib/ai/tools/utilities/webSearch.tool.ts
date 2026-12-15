import { haru } from '../../agent-core';

export const webSearch = haru.tools.webSearch({
  externalWebAccess: true,
  searchContextSize: 'low',
  userLocation: {
    type: 'approximate',
  },
});
