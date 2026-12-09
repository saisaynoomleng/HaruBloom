import { clsx, twMerge } from 'cn';
import type React from 'react';
import { Button } from '../ui/button';
import { FaRegTrashCan } from 'react-icons/fa6';
import { BsCalendar2Check } from 'react-icons/bs';
import { formatDateUS } from '@/lib/formatter';
import { PiNotepad } from 'react-icons/pi';
import type { ActionResponse } from '@/lib/types';

type UserTodoCardProps = {
  className?: string;
  name: string;
  id: string;
  dueDate?: Date | string;
  priority?: 'low' | 'medium' | 'high';
  note?: string;
  isCompleted: boolean;
  completeAction: (id: string) => Promise<ActionResponse>;
  uncompleteAction: (id: string) => Promise<ActionResponse>;
  editAction: (id: string) => Promise<ActionResponse>;
  deleteAction: (id: string) => Promise<ActionResponse>;
};

export const UserTodoCard = ({
  className,
  name,
  id,
  dueDate,
  priority,
  note,
  isCompleted,
  completeAction,
  uncompleteAction,
  editAction,
  deleteAction,
}: UserTodoCardProps): React.JSX.Element => {
  const hasNote = note && note.trim().length > 0;

  return (
    <div
      className={twMerge(
        clsx(
          'flex flex-col gap-y-2 rounded-md border p-2',
          isCompleted ? 'success-shadow' : 'accent-shadow',
          className,
        ),
      )}
      data-testid="todo-card"
    >
      <div className="flex items-center justify-between">
        <p className={clsx('capitalize', isCompleted && 'line-through')}>
          {name}
        </p>

        <div className="flex items-center gap-x-1">
          {isCompleted ? (
            <Button
              className="bg-brand-error/50 hover:bg-brand-error/40 shadow-none!"
              onClick={() => uncompleteAction(id)}
            >
              Mark Uncomplete
            </Button>
          ) : (
            <Button
              className="bg-brand-success hover:bg-brand-success/80 shadow-none!"
              onClick={() => completeAction(id)}
            >
              Mark complete
            </Button>
          )}

          <Button className="shadow-none!">Edit</Button>

          <Button
            variant={'destructive'}
            className="self-end"
            data-testid="delete"
            onClick={() => deleteAction(id)}
          >
            <span>
              <FaRegTrashCan aria-hidden />
            </span>
            <span className="sr-only">Delete list</span>
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-x-4">
        {priority && <p>Priority — {priority}</p>}

        {dueDate && (
          <p className="flex items-center gap-x-1">
            <BsCalendar2Check aria-hidden />
            <span>{formatDateUS(dueDate)}</span>
          </p>
        )}

        {hasNote && (
          <p className="flex items-center gap-x-1">
            <PiNotepad aria-hidden />
            <span>Note Inside</span>
          </p>
        )}
      </div>
    </div>
  );
};
