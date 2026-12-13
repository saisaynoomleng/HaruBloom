import type { InferSelectFlashcardTable } from '@/db/schema';

export interface Media {
  src: string;
  alt: string;
}

export interface CallToAction {
  label: string;
  href: string;
}

export interface UsernameRules {
  id: string;
  label: string;
  test: (value: string) => boolean;
}

export interface PasswordRules {
  test: (value: string) => boolean;
  id: string;
  label: string;
}

export type ActionResponseWithData<T> =
  | { success: true; message?: string; data: T }
  | { success: false; errorMessage: string; field?: keyof T; data?: T };

export type ActionResponse =
  { success: true; message: string } | { success: false; errorMessage: string };

export type SocialProviders = 'google' | 'facebook' | 'linkedin';

export interface PageParamsProps {
  params: Promise<{ slug: string }>;
}

export type CreateImageUploadResult =
  | {
      success: true;
      data: {
        url: string;
        fields: Record<string, string>;
        publicUrl: string;
      };
    }
  | { success: false; errorMessage: string };

export type GetAllDataResult<T> =
  | { success: true; data: T }
  | { success: false; errorMessage: string; data: T };

export type FilterList = {
  title: string;
  searchParams: string;
};
export type FilterByFilterList = FilterList;

export type ChatMode =
  'free_conversation' | 'grammar' | 'role_play' | 'test_prep' | 'vocabulary';

export type ChatStyle = 'gentle' | 'detailed' | 'strict';

export type ChatDifficulty = InferSelectFlashcardTable['difficulty'];

export type CEFRLevel = 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2';
