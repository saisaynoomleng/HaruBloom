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
import { formatDateUS } from '@/lib/formatter';
import Link from 'next/link';
import type { ActionResponse } from '@/lib/types';
import { EditBloomlistForm } from '../forms/user/bloomlist/EditBloomlistForm';
import type { EditBloomlistFormInput } from '@/lib/zod-schema';

type UserBloomlistCardProps = {
  className?: string;
  id: string;
  name: string;
  totalTodos: number;
  createdAt: Date | string;
  editAction: (data: EditBloomlistFormInput) => Promise<ActionResponse>;
  deleteAction: (id: string) => Promise<ActionResponse>;
};

export const UserBloomlistCard = ({
  className,
  id,
  name,
  totalTodos,
  createdAt,
  deleteAction,
  editAction,
}: UserBloomlistCardProps): React.JSX.Element => {
  return (
    <div
      className={twMerge(
        clsx(
          'accent-shadow grid grid-cols-4 items-center rounded-md border p-2',
          className,
        ),
      )}
    >
      <div className="flex items-center gap-x-1">
        <MdOutlineFormatListBulleted aria-hidden />
        <p>{name}</p>
      </div>

      <p>
        Total todos:{' '}
        <span className="text-accent font-semibold">{totalTodos}</span>
      </p>

      <p>Created On: {formatDateUS(createdAt)}</p>

      <div className="flex items-center gap-x-2 place-self-end">
        <Button asChild>
          <Link href={`/user/bloomlist/${id}`}>Preview</Link>
        </Button>

        <EditBloomlistForm
          name={name}
          id={id}
          action={(data) => editAction(data)}
        />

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
