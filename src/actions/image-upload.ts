'use server';

import { env } from '@/lib/env/server';
import type { CreateImageUploadResult } from '@/lib/types';
import { S3Client } from '@aws-sdk/client-s3';
import { createPresignedPost } from '@aws-sdk/s3-presigned-post';
import z from 'zod';
import { getUserAuthQuery } from './auth.action';
import { randomUUID } from 'crypto';

const MAX_BYTES = 1 * 1024 * 1024;

const EXT_BY_TYPE = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/svg': 'svg',
  'image/avif': 'avif',
} as const;

const s3 = new S3Client({
  region: env.AWS_REGION,
  credentials: {
    accessKeyId: env.AWS_ACCESS_KEY_ID,
    secretAccessKey: env.AWS_SECRET_ACCESS_KEY,
  },
});

const inputSchema = z.object({
  folder: z.enum(['uploads', 'avatars']),
  contentType: z.enum(Object.keys(EXT_BY_TYPE) as [keyof typeof EXT_BY_TYPE]),
  size: z.number().int().positive().max(MAX_BYTES),
});

export const createImageUpload = async (
  input: z.input<typeof inputSchema>,
): Promise<CreateImageUploadResult> => {
  try {
    const authData = await getUserAuthQuery();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const result = inputSchema.safeParse(input);

    if (!result.success) {
      return {
        success: false,
        errorMessage: 'Invalid image',
      };
    }

    const { folder, contentType } = result.data;

    const key = `${folder}/${authData.user.id}/${randomUUID()}.${EXT_BY_TYPE[contentType]}`;

    const { url, fields } = await createPresignedPost(s3, {
      Bucket: env.S3_BUCKET,
      Key: key,
      Fields: { 'Content-Type': contentType },
      Conditions: [
        ['content-length-range', 1, MAX_BYTES],
        ['eq', '$Content-Type', contentType],
      ],
      Expires: 60,
    });

    return {
      success: true,
      data: { url, fields, publicUrl: `${env.S3_PUBLIC_URL}/${key}` },
    };
  } catch (error) {
    console.error('createImageUpload action error', error);

    return {
      success: false,
      errorMessage: error instanceof Error ? error.message : 'Unknown error',
    };
  }
};
