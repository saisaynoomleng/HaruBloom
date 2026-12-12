import type { PasswordRules, UsernameRules } from './types';

export const usernameRules: UsernameRules[] = [
  {
    id: 'required',
    label: 'Username is required',
    test: (v) => v.trim().length > 0,
  },
  {
    id: 'min-length',
    label: 'Username must have at least 3 characters',
    test: (v) => v.length >= 3,
  },
  {
    id: 'no-special',
    label: 'Username cannot contain special characters',
    test: (v) => /^[a-zA-Z0-9_]+$/.test(v),
  },
  {
    id: 'no-space',
    label: 'Username cannot contain any space',
    test: (v) => !/\s/.test(v),
  },
];

export const passwordRules: PasswordRules[] = [
  {
    id: 'min-length',
    label: 'Password must have at least 8 characters',
    test: (v) => v.length >= 8,
  },
  {
    id: 'max-length',
    label: 'Password cannot exceed 128 characters',
    test: (v) => v.length <= 128,
  },
  {
    id: 'special',
    label: 'Password must contain at least 1 special character',
    test: (v) => /[^a-zA-Z0-9]/.test(v),
  },
  {
    id: 'upper',
    label: 'Password must contain at least 1 uppercase letter',
    test: (v) => /[A-Z]/.test(v),
  },
  {
    id: 'lower',
    label: 'Password must contain at least 1 lowercase letter',
    test: (v) => /[a-z]/.test(v),
  },
  {
    id: 'number',
    label: 'Password must contain at least 1 number',
    test: (v) => /[0-9]/.test(v),
  },
];

export const sleep = async (): Promise<void> => {
  return await new Promise((resolve) => setTimeout(resolve, 3000));
};

export const ALLOW_IMAGE_TYPES = [
  'image/jpg',
  'image/jpeg',
  'image/png',
  'image/svg',
  'image/webp',
  'image/avif',
];

export const isUUID = (input: string): boolean => {
  const UUID_REG =
    /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;

  return UUID_REG.test(input);
};

export const parseBoolean = (value: string | null): boolean | undefined => {
  if (value === 'true') return true;
  if (value === 'false') return false;

  return undefined;
};
