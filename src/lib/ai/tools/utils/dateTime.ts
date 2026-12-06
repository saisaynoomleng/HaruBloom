import { getLocation } from '@/actions/utilities/getLocation.action';
import { tool } from 'ai';
import * as z from 'zod';

export const dateTime = tool({
  description:
    'Get the current date & time for a specific city or country. If no location is provided, use UTC.',
  inputSchema: z.object({
    city: z.string().nullable().describe('City name'),
    country: z.string().nullable().describe('Country name'),
  }),
  execute: async ({ city, country }) => {
    const locationName = city ?? country;
    let timeZone: string | undefined;

    if (locationName) {
      const location = await getLocation({ name: locationName });

      timeZone = location?.timeZone;
    }

    const now = new Date();

    const result = new Intl.DateTimeFormat('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone,
      timeZoneName: 'short',
    });

    return {
      location: locationName ?? 'UTC',
      timezone: timeZone ?? 'UTC',
      dateTime: result,
      timestamp: now.toISOString(),
    };
  },
});
