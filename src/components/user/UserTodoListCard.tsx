import { toTitleCase } from '@/lib/formatter';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { IoListOutline } from 'react-icons/io5';
import { EditTodoListForm } from '../forms/user/todo/EditTodoListForm';
import type { EditTodoListFormInput } from '@/lib/zod-schema';
import type { ActionResponse, ActionResponseWithData } from '@/lib/types';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../ui/alert-dialog';
import { FaTrash } from 'react-icons/fa';
import { Button } from '../ui/button';

type UserTodoListCardProps = {
  className?: string;
  list: EditTodoListFormInput;
  editAction: (
    data: EditTodoListFormInput,
  ) => Promise<ActionResponseWithData<EditTodoListFormInput>>;
  deleteAction: (id: string) => Promise<ActionResponse>;
};

export const UserTodoListCard = ({
  className,
  list,
  editAction,
  deleteAction,
}: UserTodoListCardProps): React.JSX.Element => {
  return (
    <div
      className={twMerge(
        clsx(
          'border-input accent-shadow flex flex-col gap-y-4 rounded-lg border p-2',
          className,
        ),
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-x-2">
          <div>
            <IoListOutline />
          </div>
          <p>{toTitleCase(list.name)}</p>
        </div>

        <div className="flex justify-end gap-x-2">
          <EditTodoListForm action={editAction} list={list} />

          {/* Delete Alert Dialog */}
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" aria-label="delete list button">
                <span>
                  <FaTrash />
                </span>
                <span className="sr-only">Delete this list</span>
              </Button>
            </AlertDialogTrigger>

            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Are you sure to delete this list?
                </AlertDialogTitle>
                <AlertDialogDescription>
                  All the todos inside this list will be deleted.
                </AlertDialogDescription>
              </AlertDialogHeader>

              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>

                <AlertDialogAction onClick={() => deleteAction(list.id)}>
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </div>
  );
};
