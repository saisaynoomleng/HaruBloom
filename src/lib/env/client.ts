import { createEnv } from '@t3-oss/env-nextjs';
import * as z from 'zod';

export const env = createEnv({
  emptyStringAsUndefined: true,
  client: {
    NEXT_PUBLIC_APP_URL: z.url({ error: 'Must be a valid URL' }),

    NEXT_PUBLIC_SANITY_DATASET: z
      .enum(['production', 'development'])
      .default('production'),
    NEXT_PUBLIC_SANITY_PROJECT_ID: z
      .string()
      .min(1, { error: 'Sanity Project ID is required' }),

    NEXT_PUBLIC_LOGO_URL: z.url({ error: 'Must be a valid URL' }),
    NEXT_PUBLIC_LOGO_DARK_URL: z.url({ error: 'Must be a valid URL' }),
    NEXT_PUBLIC_LINKEDIN_LOGO_URL: z.url({ error: 'Must be a valid URL' }),
    NEXT_PUBLIC_FACEBOOK_LOGO_URL: z.url({ error: 'Must be a valid URL' }),

    NEXT_PUBLIC_DELETE_DOCUMENT_TEXT: z
      .string()
      .min(1, { error: 'Delete document text is required for alert dialogs.' }),
  },
  runtimeEnv: {
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,

    NEXT_PUBLIC_SANITY_DATASET: process.env.NEXT_PUBLIC_SANITY_DATASET,
    NEXT_PUBLIC_SANITY_PROJECT_ID: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,

    NEXT_PUBLIC_LOGO_URL: process.env.NEXT_PUBLIC_LOGO_URL,
    NEXT_PUBLIC_LOGO_DARK_URL: process.env.NEXT_PUBLIC_LOGO_DARK_URL,
    NEXT_PUBLIC_LINKEDIN_LOGO_URL: process.env.NEXT_PUBLIC_LINKEDIN_LOGO_URL,
    NEXT_PUBLIC_FACEBOOK_LOGO_URL: process.env.NEXT_PUBLIC_FACEBOOK_LOGO_URL,

    NEXT_PUBLIC_DELETE_DOCUMENT_TEXT:
      process.env.NEXT_PUBLIC_DELETE_DOCUMENT_TEXT,
  },
});
