export interface Media {
  src: string;
  alt: string;
}

export interface CallToAction {
  label: string;
  href: string;
}

export interface PasswordProps {}

export type ActionResponse<T> =
  | { success: true; message: string; data?: T }
  | { success: false; errorMessage: string; field?: keyof T };

export type SocialProviders = 'google' | 'facebook' | 'linkedin';
