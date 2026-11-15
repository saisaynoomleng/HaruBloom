import { createEnv } from '@t3-oss/env-nextjs';
import * as z from 'zod';

export const env = createEnv({
  emptyStringAsUndefined: true,
  server: {
    OPENAI_API_KEY: z.string().min(1, { error: 'OpenAI API key is required' }),
    DATABASE_URL: z.string().startsWith('postgresql://'),
    UPSTASH_REDIS_REST_URL: z
      .url({ error: 'Redis URL must be a valid URL' })
      .min(1, { error: 'Upstash Redis Rest URL is required.' }),
    UPSTASH_REDIS_REST_TOKEN: z
      .string()
      .min(1, { error: 'Upstash Redis Rest token is required' }),
    BETTER_AUTH_SECRET: z
      .string()
      .min(1, { error: 'Better Auth secret is required' }),
    BETTER_AUTH_URL: z
      .url({ error: 'BetterAuth URL must be a valid URL' })
      .min(1, { error: 'Better Auth URL is required' }),
  },
  runtimeEnv: {
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    DATABASE_URL: process.env.DATABASE_URL,
    UPSTASH_REDIS_REST_URL: process.env.UPSTASH_REDIS_REST_URL,
    UPSTASH_REDIS_REST_TOKEN: process.env.UPSTASH_REDIS_REST_TOKEN,
    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
  },
  skipValidation: !!process.env.SKIP_VALIDATION,
});
