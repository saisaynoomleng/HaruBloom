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
    BETTER_AUTH_EXPIRES_IN: z.coerce.number().positive().default(900),
    BETTER_AUTH_SESSION_EXPIRES_IN: z.coerce
      .number()
      .positive()
      .default(604800),
    BETTER_AUTH_UPDATE_AGE: z.coerce.number().positive().default(86400),

    AWS_SECRET_ACCESS_KEY: z
      .string()
      .min(1, { error: 'AWS secret access key is required' }),
    AWS_ACCESS_KEY_ID: z
      .string()
      .min(1, { error: 'AWS  access key ID is required' }),
    AWS_REGION: z.string().min(1, { error: 'AWS region is required' }),
  },
  runtimeEnv: {
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    DATABASE_URL: process.env.DATABASE_URL,
    UPSTASH_REDIS_REST_URL: process.env.UPSTASH_REDIS_REST_URL,
    UPSTASH_REDIS_REST_TOKEN: process.env.UPSTASH_REDIS_REST_TOKEN,

    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
    BETTER_AUTH_EXPIRES_IN: process.env.BETTER_AUTH_TOKEN_EXPIRES_IN,
    BETTER_AUTH_SESSION_EXPIRES_IN: process.env.BETTER_AUTH_SESSION_EXPIRES_IN,
    BETTER_AUTH_UPDATE_AGE: process.env.BETTER_AUTH_UPDATE_AGE,

    AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY,
    AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID,
    AWS_REGION: process.env.AWS_REGION,
  },
  skipValidation: !!process.env.SKIP_VALIDATION,
});
