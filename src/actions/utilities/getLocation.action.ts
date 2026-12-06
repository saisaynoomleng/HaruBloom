'use server';

import { env } from '@/lib/env/server';

type LocationResult = {
  name: string;
  latitude: number;
  longitude: number;
  timeZone: string;
};

export const getLocation = async ({
  name,
}: {
  name: string;
}): Promise<LocationResult | null> => {
  const url = new URL(env.OPEN_METEO_GEOCODING_URL);

  url.searchParams.set('name', name);
  url.searchParams.set('language', 'en');
  url.searchParams.set('count', '1');
  url.searchParams.set('format', 'json');

  try {
    const res = await fetch(url);

    if (!res.ok) {
      console.error('Open Meteo API error', await res.text());
      return null;
    }

    const data = await res.json();
    const location = data?.results?.[0];

    if (!location.timezone) {
      return null;
    }

    return {
      name: location.name,
      latitude: location.latitude,
      longitude: location.longitude,
      timeZone: location.timezone,
    };
  } catch (error) {
    console.error(`getLocation error`, error);

    return null;
  }
};
