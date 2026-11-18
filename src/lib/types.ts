export interface Media {
  src: string;
  alt: string;
}

export interface CallToAction {
  label: string;
  href: string;
}

export interface PasswordRules {
  test: (value: string) => void;
  id: string;
  label: string;
}

export type ActionResponse<T> =
  | { success: true; message: string; data?: T }
  | { success: false; errorMessage: string; field?: keyof T };

export type SocialProviders = 'google' | 'facebook' | 'linkedin';
