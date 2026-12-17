'use server';

import { put } from '@vercel/blob';

export const handleImageUpload = async (file: File): Promise<string> => {
  const blob = await put(file.name, file, {
    access: 'public',
    addRandomSuffix: true,
    maximumSizeInBytes: 1024 * 1024,
  });

  return blob.url;
};
