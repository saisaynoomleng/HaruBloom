import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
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

      <p>
        <span className="text-fs-700 md:text-fs-800">
          {hour}:{minute}{' '}
        </span>
        <span>{period}</span>
      </p>

      <div className="flex items-center justify-between">
        <p>
          {name} ({timezone})
        </p>
        <p>
          {month} {day}, {year}
        </p>
      </div>
    </div>
  );
};
