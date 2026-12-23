'use server';

import type { ActionResponse } from '@/lib/types';
import {
  UserInfoFormSchema,
  UserProfileImageFormSchema,
  type UserInfoFormInput,
  type UserProfileImageFormInput,
} from '@/lib/validations.schema';
import { getUserAuth } from '../auth.action';
import { auth } from '@/lib/auth';
import { handleImageUpload } from '../image-upload.action';
import { headers } from 'next/headers';

export const updateUserInfo = async (
  data: UserInfoFormInput,
): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized!',
      };
    }

    const result = UserInfoFormSchema.safeParse(data);

    if (!result.success) {
      console.error(
        'userInfoForm formdata error',
        result.error.issues[0].message,
      );

      return {
        success: false,
        errorMessage: 'Invalid form data.',
      };
    }

    const { name, username } = result.data;

    await auth.api.updateUser({
      body: {
        username,
        name,
      },
      headers: await headers(),
    });

    return {
      success: true,
      message: 'Info updated!',
    };
  } catch (error) {
    console.error('updateUserInfo error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later',
    };
  }
};

export const updateUserImage = async (
  data: UserProfileImageFormInput,
): Promise<ActionResponse> => {
  try {
    const authData = await getUserAuth();

    if (!authData) {
      return {
        success: false,
        errorMessage: 'Unauthorized',
      };
    }

    const result = UserProfileImageFormSchema.safeParse(data);

    if (!result.success) {
      console.error(
        'updateUserImage form error',
        result.error.issues[0].message,
      );

      return {
        success: false,
        errorMessage: 'Invalid form data',
      };
    }

    const { image } = result.data;
    let imageUrl: string | null = null;

    if (image) {
      const uploadResult = await handleImageUpload(image);

      if (!uploadResult.success) {
        return {
          success: false,
          errorMessage: uploadResult.errorMessage,
        };
      }

      imageUrl = uploadResult.url;
    }

    await auth.api.updateUser({
      body: {
        image: imageUrl,
      },
      headers: await headers(),
    });

    return {
      success: true,
      message: 'Profile image updated successfully!',
    };
  } catch (error) {
    console.error('updateUserImage error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
