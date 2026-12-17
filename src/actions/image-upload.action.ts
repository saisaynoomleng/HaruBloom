'use server';

import { isImageTooLarge } from '@/lib/formatter';
import { ALLOW_IMAGE_TYPES } from '@/lib/helper';
import type { ImageUploadResult } from '@/lib/types';
import { put } from '@vercel/blob';

export const handleImageUpload = async (
  file: File,
): Promise<ImageUploadResult> => {
  try {
    if (!ALLOW_IMAGE_TYPES.includes(file.type)) {
      return {
        success: false,
        errorMessage: 'Unsupported image format',
      };
    }

    if (isImageTooLarge(file.size, 1)) {
      return {
        success: false,
        errorMessage: 'Image file size cannot exceed 1MB.',
      };
    }

    const blob = await put(file.name, file, {
      access: 'public',
      addRandomSuffix: true,
      maximumSizeInBytes: 1024 * 1024,
    });

    return {
      success: true,
      url: blob.url,
    };
  } catch (error) {
    console.error('handleImageUpload error', error);

    return {
      success: false,
      errorMessage: 'Failed to upload an image, try again later.',
    };
  }
};
