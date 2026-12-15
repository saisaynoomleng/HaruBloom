'use server';

import { env } from '@/lib/env/server';
import type { ActionResponseWithData } from '@/lib/types';
import * as z from 'zod';

const LocationSchema = z.object({
  name: z.string(),
  latitude: z.coerce.number(),
  longitude: z.coerce.number(),
  country: z.string(),
  timezone: z.string(),
});

export type LocationOutput = z.output<typeof LocationSchema>;

export const getLocation = async (
  location: string,
): Promise<ActionResponseWithData<LocationOutput>> => {
  try {
    const count = 1;
    const language = 'en';
    const format = 'json';

    const url = new URL(env.OPEN_METEO_GEOCODING_URL);

    url.searchParams.set('name', location);
    url.searchParams.set('language', language);
    url.searchParams.set('format', format);
    url.searchParams.set('count', String(count));

    const response = await fetch(url);

    if (!response.ok) {
      console.error('Geocoding fetch error', {
        text: await response.text(),
        body: response.body,
      });

      return {
        success: false,
        errorMessage: 'Cannot get location data',
      };
    }

    const data = await response.json();
    const result = data?.results?.[0];

    const validated = LocationSchema.safeParse(result);

    if (!validated.success) {
      console.error(
        'getLocation response body error',
        validated.error.issues[0].message,
      );

      return {
        success: false,
        errorMessage: 'Invalid response body.',
      };
    }

    return {
      success: true,
      data: validated.data,
    };
  } catch (error) {
    console.error('getLocation error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
