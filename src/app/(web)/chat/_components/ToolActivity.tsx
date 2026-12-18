import { cn } from 'cn';
import { CiCircleCheck } from 'react-icons/ci';
import { GiEmptyHourglass } from 'react-icons/gi';
import { MdOutlineErrorOutline } from 'react-icons/md';
import { getToolActivity } from '@/ai/utils/toolActivity';
import type { ChatUIMessage } from '@/ai/types';
import { Spinner } from '@/components/ui/spinner';
import {
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from '@/components/ui/trace';

type ToolActivityProps = {
  parts: ChatUIMessage['parts'];
};

export const ToolActivity = ({ parts }: ToolActivityProps) => {
  const activities = parts.flatMap((part, i) => {
    if (!part.type.startsWith('tool-')) return [];

    const toolName = part.type.slice(5);
    const state = 'state' in part ? part.state : undefined;

    return [
      {
        id: `${part.type}-${i}`,
        ...getToolActivity(toolName),
        status:
          state === 'output-available'
            ? 'done'
            : state === 'output-error'
              ? 'error'
              : 'running',
      },
    ];
  });

  if (!activities.length) return null;

  const isRunning = activities.some(
    (activity) => activity.status === 'running',
  );

  return (
    <TraceCollapsible defaultOpen={isRunning}>
      <TraceCollapsibleTrigger>
        <TraceLine status={isRunning ? 'running' : undefined}>
          <TraceIcon>
            <GiEmptyHourglass
              aria-hidden
              className={cn(isRunning ? 'animate-wiggle' : '')}
            />
          </TraceIcon>
          <TraceTitle>{isRunning ? 'Haru is working' : 'Finished!'}</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>

      <TraceCollapsibleContent>
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-center gap-x-2">
            {activity.status === 'done' ? (
              <CiCircleCheck
                aria-hidden
                className="text-brand-success size-5"
              />
            ) : activity.status === 'error' ? (
              <MdOutlineErrorOutline aria-hidden className="text-destructive" />
            ) : (
              <Spinner className="mt-0.5 size-3.5 animate-spin" />
            )}

            <div className="min-w-0">
              <p className="text-fs-400">{activity.label}</p>
              <p className="text-muted-foreground text-fs-300">
                {activity.description}
              </p>
            </div>
          </div>
        ))}
      </TraceCollapsibleContent>
    </TraceCollapsible>
  );
};
