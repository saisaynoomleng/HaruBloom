import { tool } from 'ai';
import * as z from 'zod';
import { getLocation } from '@/ai/actions/getLocation.action';

const dateTimeSchema = z.object({
  city: z
    .string()
    .nullable()
    .describe(
      `City whose current local date and time should be returned. Use null when no specific city is requested; UTC will be used.`,
    ),
});

export const getDateTime = tool({
  description: `
    Get the current local date and time for a specific city.
    Returns the date and time in US English format.
    Uses UTC when city is null or cannot be resolved.
  `,
  inputSchema: dateTimeSchema,
  execute: async ({ city }) => {
    let timeZone = 'UTC';
    const now = new Date();

    if (city?.trim()) {
      const result = await getLocation(city.trim());

      if (result.success) {
        timeZone = result.data.timezone;
      }
    }

    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'short',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZoneName: 'short',
    }).formatToParts(now);

    const getPart = (type: Intl.DateTimeFormatPartTypes) => {
      const part = parts.find((p) => p.type === type);
      return part ? part.value : '';
    };

    return {
      name: city ?? 'UTC',
      weekday: getPart('weekday'),
      day: getPart('day'),
      month: getPart('month'),
      year: getPart('year'),
      hour: getPart('hour'),
      minute: getPart('minute'),
      period: getPart('dayPeriod'),
      timezone: getPart('timeZoneName'),
    };
  },
});
