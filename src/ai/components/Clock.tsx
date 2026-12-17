import { toTitleCase } from '@/lib/formatter';
import { cn } from 'cn';
import type React from 'react';

export type ClockProps = {
  name: string;
  weekday: string;
  day: string;
  month: string;
  year: string;
  hour: string;
  minute: string;
  period: string;
  timezone: string;
};

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const Clock = ({
  dateTimeData,
}: {
  dateTimeData: ClockProps;
}): React.JSX.Element => {
  const { name, weekday, day, month, year, hour, minute, period, timezone } =
    dateTimeData;

  return (
    <div className="dashboard-section mx-4 flex max-w-md flex-col gap-y-2 p-8">
      <div className="flex items-center justify-between">
        {WEEKDAYS.map((wd) => (
          <p
            key={wd}
            className={cn(
              wd.toLowerCase() === weekday.toLowerCase() && 'text-accent',
            )}
          >
            {wd}
          </p>
        ))}
      </div>

      <p className="tabular-nums">
        <span className="text-fs-800 md:text-fs-900">
          {hour}:{minute}{' '}
        </span>
        <span className="text-fs-500 md:text-fs-600">{period}</span>
      </p>

      <div className="flex items-center justify-between">
        <p>
          {toTitleCase(name)} ({toTitleCase(timezone)})
        </p>
        <p>
          {month} {day}, {year}
        </p>
      </div>
    </div>
  );
};
