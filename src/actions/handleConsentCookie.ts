'use server';

import { cookies } from 'next/headers';

export const handleAllConsentCookie = async () => {
  const cookieStore = await cookies();

  cookieStore.set('cookieConsent', 'all', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 180,
  });
};

export const handleOnlyEssentialsConsentCookie = async () => {
  const cookieStore = await cookies();

  cookieStore.set('cookieConsent', 'essential-only', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 180,
  });
};

export const handleAdjustCookieConsent = async () => {
  const cookieStore = await cookies();

  cookieStore.delete('cookieConsent');
};
