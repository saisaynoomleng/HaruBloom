import { formatDateUS, toTitleCase } from '@/lib/formatter';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { Button } from '../ui/button';
import { FaRegCalendarAlt, FaRegTrashAlt } from 'react-icons/fa';
import { PiNotepad } from 'react-icons/pi';
import { type CreateTodoFormInput } from '@/lib/zod-schema';
import type { ActionResponseWithData } from '@/lib/types';
import { Dialog, DialogContent, DialogTrigger } from '../ui/dialog';
import { CreateTodoForm } from '../forms/user/todo/CreateTodoForm';

type UserTodoCardProps = {
  className?: string;
  name: string;
  completeAction: (id: string) => Promise<void>;
  editAction: (
    data: CreateTodoFormInput,
  ) => Promise<ActionResponseWithData<CreateTodoFormInput>>;
  deleteAction: (id: string) => Promise<void>;
  dueDate?: Date | string;
  priority?: 'low' | 'medium' | 'height';
  note?: string;
  isCompleted: boolean;
  listId: string;
};

export const UserTodoCard = ({
  className,
  name,
  completeAction,
  editAction,
  deleteAction,
  dueDate,
  priority,
  note,
  isCompleted,
  listId,
}: UserTodoCardProps): React.JSX.Element => {
  return (
    <div
      className={twMerge(
        clsx(
          'flex flex-col gap-y-2 rounded-lg border p-2',
          isCompleted ? 'success-shadow' : 'accent-shadow',
          className,
        ),
      )}
    >
      <div className="flex items-center justify-between gap-x-4 md:gap-x-6">
        <p className={clsx(isCompleted && 'line-through')}>
          {toTitleCase(name)}
        </p>

        <div className="flex items-center gap-x-2">
          <Button
            onClick={async () =>
              completeAction('asdfasdf-asdf-asdf-asdfadsfasdf')
            }
            className="bg-brand-success hover:bg-brand-success/60"
          >
            Mark Complete
          </Button>

          <Dialog>
            <DialogTrigger asChild>
              <Button>Edit</Button>
            </DialogTrigger>

            <DialogContent>
              <CreateTodoForm
                action={editAction}
                listId={listId}
                todo={{
                  listId,
                  name,
                  priority: priority as 'low' | 'medium' | 'high',
                  body: note ?? '',
                  dueAt: dueDate ?? '',
                }}
              />
            </DialogContent>
          </Dialog>

          <Button
            className="border-input error-shadow border-2"
            variant={'destructive'}
            data-testid="delete"
            onClick={async () =>
              deleteAction('asdfasdf-asdf-asdf-asdfasdfasdf')
            }
          >
            <span>
              <FaRegTrashAlt aria-hidden />
            </span>
            <span className="sr-only">Delete</span>
          </Button>
        </div>
      </div>

      <div className="flex gap-x-2">
        {dueDate && (
          <p className="flex items-center gap-x-1">
            <span>
              <FaRegCalendarAlt aria-hidden />
            </span>
            <span>{formatDateUS(dueDate)}</span>
          </p>
        )}

        {priority && <p>Priority - {toTitleCase(priority)}</p>}

        {note && (
          <p className="flex items-center gap-x-1">
            <span>
              <PiNotepad aria-hidden />
            </span>
            <span>Note</span>
          </p>
        )}
      </div>
    </div>
  );
};
