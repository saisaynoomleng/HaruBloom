import { getToolActivity } from '@/lib/ai/toolActivity';
import type { ChatUIMessage } from '@/lib/ai/types';
import { Check, ChevronDown, Circle, Loader2 } from 'lucide-react';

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
    <details open={isRunning} className="group my-3">
      <summary className="text-muted-foreground flex cursor-pointer list-none items-center gap-2 text-sm">
        {isRunning ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <Check className="size-4" />
        )}

        <span>{isRunning ? 'Haru is working' : 'Finished working'}</span>

        <ChevronDown className="ml-auto size-4 transition-transform group-open:rotate-180" />
      </summary>

      <div className="mt-3 ml-2 space-y-3 border-l pl-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-2">
            {activity.status === 'done' ? (
              <Check className="text-muted-foreground mt-0.5 size-3.5" />
            ) : activity.status === 'error' ? (
              <Circle className="text-destructive mt-0.5 size-3.5" />
            ) : (
              <Loader2 className="mt-0.5 size-3.5 animate-spin" />
            )}

            <div className="min-w-0">
              <p className="text-sm">{activity.label}</p>
              <p className="text-muted-foreground text-xs">
                {activity.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </details>
  );
};
