'use client';

import type React from 'react';
import { clsx, twMerge } from 'cn';
import { MdOutlineFormatListBulleted } from 'react-icons/md';
import { Button } from '../ui/button';
import { FaRegTrashCan } from 'react-icons/fa6';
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

type UserBloomlistCardProps = {
  className?: string;
  name: string;
  totalTodos: number;
  id: string;
  deleteAction: (id: string) => void;
};

export const UserBloomlistCard = ({
  className,
  name,
  totalTodos,
  deleteAction,
  id,
}: UserBloomlistCardProps): React.JSX.Element => {
  return (
    <div
      className={twMerge(
        clsx(
          'accent-shadow flex items-center justify-between rounded-md border p-2',
          className,
        ),
      )}
    >
      <div className="flex items-center justify-between gap-x-2">
        <div className="flex items-center gap-x-1">
          <MdOutlineFormatListBulleted aria-hidden />
          <p>{name}</p>
        </div>
      </div>

      <div className="flex items-center gap-x-2">
        <div className="rounded border px-2 py-1">
          <p className="tablular-num">{totalTodos}</p>
        </div>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant={'destructive'} className="self-end">
              <span>
                <FaRegTrashCan aria-hidden />
              </span>
              <span className="sr-only">Delete list</span>
            </Button>
          </AlertDialogTrigger>

          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                You cannot restore the list after deleted.
              </AlertDialogDescription>
            </AlertDialogHeader>

            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => deleteAction(id)}>
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
};
