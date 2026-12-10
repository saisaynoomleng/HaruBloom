import { createEnv } from '@t3-oss/env-nextjs';
import * as z from 'zod';

export const env = createEnv({
  emptyStringAsUndefined: true,
  server: {
    OPENAI_API_KEY: z.string().min(1, { error: 'OpenAI API key is required' }),
    MODEL_TIER_1: z.string().min(1, { error: 'Model Tier 1 is required' }),
    MODEL_TIER_2: z.string().min(1, { error: 'Model Tier 2 is required' }),
    MODEL_TIER_3: z.string().min(1, { error: 'Model Tier 3 is required' }),
    MODEL_TIER_4: z.string().min(1, { error: 'Model Tier 4 is required' }),

    OPEN_METEO_GEOCODING_URL: z.url({ error: 'Must be a valid URL' }),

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

    GOOGLE_CLIENT_ID: z
      .string()
      .min(1, { error: 'Goolge Client ID is required' }),
    GOOGLE_CLIENT_SECRET: z
      .string()
      .min(1, { error: 'Google Client secret is requried' }),

    AWS_SECRET_ACCESS_KEY: z
      .string()
      .min(1, { error: 'AWS secret access key is required' }),
    AWS_ACCESS_KEY_ID: z
      .string()
      .min(1, { error: 'AWS  access key ID is required' }),
    AWS_REGION: z.string().min(1, { error: 'AWS region is required' }),

    S3_BUCKET: z.string().min(1, { error: 'S3 Bucket name is required' }),
    S3_PUBLIC_URL: z.url({ error: 'S3 Public URL must be a public URL' }),

    CONTACT_EMAIL: z.email({ error: 'Must be a valid email address' }),
    SUPPORT_EMAIL: z.email({ error: 'Must be a valid email address' }),
    REPLY_TO_EMAIL: z.email({ error: 'Must be a valid email address' }),
    NOREPLY_EMAIL: z.email({ error: 'Must be a valid email address' }),
  },
  runtimeEnv: {
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    MODEL_TIER_1: process.env.MODEL_TIER_1,
    MODEL_TIER_2: process.env.MODEL_TIER_2,
    MODEL_TIER_3: process.env.MODEL_TIER_3,
    MODEL_TIER_4: process.env.MODEL_TIER_4,

    OPEN_METEO_GEOCODING_URL: process.env.OPEN_METEO_GEOCODING_URL,

    DATABASE_URL: process.env.DATABASE_URL,
    UPSTASH_REDIS_REST_URL: process.env.UPSTASH_REDIS_REST_URL,
    UPSTASH_REDIS_REST_TOKEN: process.env.UPSTASH_REDIS_REST_TOKEN,

    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
    BETTER_AUTH_EXPIRES_IN: process.env.BETTER_AUTH_TOKEN_EXPIRES_IN,
    BETTER_AUTH_SESSION_EXPIRES_IN: process.env.BETTER_AUTH_SESSION_EXPIRES_IN,
    BETTER_AUTH_UPDATE_AGE: process.env.BETTER_AUTH_UPDATE_AGE,

    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,

    AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY,
    AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID,
    AWS_REGION: process.env.AWS_REGION,

    S3_BUCKET: process.env.S3_BUCKET,
    S3_PUBLIC_URL: process.env.S3_PUBLIC_URL,

    CONTACT_EMAIL: process.env.CONTACT_EMAIL,
    SUPPORT_EMAIL: process.env.SUPPORT_EMAIL,
    REPLY_TO_EMAIL: process.env.REPLY_TO_EMAIL,
    NOREPLY_EMAIL: process.env.NOREPLY_EMAIL,
  },
  skipValidation: !!process.env.SKIP_VALIDATION,
});
