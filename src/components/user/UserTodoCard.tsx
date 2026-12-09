import { clsx, twMerge } from 'cn';
import type React from 'react';
import { Button } from '../ui/button';
import { FaRegTrashCan } from 'react-icons/fa6';
import { BsCalendar2Check } from 'react-icons/bs';
import { formatDateUS } from '@/lib/formatter';
import { PiNotepad } from 'react-icons/pi';
import type { ActionResponse } from '@/lib/types';
import { EditTodoForm } from '../forms/user/todos/EditTodoForm';
import type { EditTodoFormInput } from '@/lib/zod-schema';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '../ui/drawer';

type UserTodoCardProps = {
  bloomlistId: string;
  className?: string;
  name: string;
  id: string;
  dueDate?: Date | string;
  priority?: 'low' | 'medium' | 'high';
  note?: string;
  isCompleted: boolean;
  status: 'complete' | 'new';
  completeAction: (id: string) => Promise<ActionResponse>;
  uncompleteAction: (id: string) => Promise<ActionResponse>;
  editAction: (data: EditTodoFormInput) => Promise<ActionResponse>;
  deleteAction: (id: string) => Promise<ActionResponse>;
};

export const UserTodoCard = ({
  bloomlistId,
  className,
  name,
  id,
  dueDate,
  priority,
  note,
  isCompleted,
  status,
  completeAction,
  uncompleteAction,
  editAction,
  deleteAction,
}: UserTodoCardProps): React.JSX.Element => {
  const hasNote = note && note.trim().length > 0;
  const today = new Date();
  const overdue = dueDate && today > dueDate;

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
          {note && (
            <Drawer direction="right">
              <DrawerTrigger asChild>
                <Button variant={'secondary'} className="shadow-none!">
                  View Note
                </Button>
              </DrawerTrigger>

              <DrawerContent className="text-fs-500 flex flex-col items-center justify-center">
                <DrawerHeader>
                  <DrawerTitle>{name}&apos;s note</DrawerTitle>
                </DrawerHeader>

                <div className="no-scrollbar overflow-y-auto px-4">
                  <p>{note}</p>
                </div>
              </DrawerContent>
            </Drawer>
          )}

          {isCompleted ? (
            <Button
              className="bg-brand-error/50 hover:bg-brand-error/40 shadow-none!"
              onClick={() => uncompleteAction(id)}
            >
              Mark not Completed
            </Button>
          ) : (
            <Button
              className="bg-brand-success hover:bg-brand-success/80 shadow-none!"
              onClick={() => completeAction(id)}
            >
              Mark complete
            </Button>
          )}

          <EditTodoForm
            action={(data) => editAction(data)}
            todo={{
              listId: bloomlistId,
              id,
              name,
              priority,
              body: note,
              dueAt: dueDate,
              status,
            }}
          />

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
          <p
            className={clsx(
              'flex items-center gap-x-1',
              overdue ? 'text-brand-error' : '',
            )}
          >
            <BsCalendar2Check aria-hidden />
            <span>
              {overdue
                ? `${formatDateUS(dueDate)} (Overdue)`
                : formatDateUS(dueDate)}
            </span>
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
