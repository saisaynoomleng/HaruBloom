import type { ActionResponse } from '@/lib/types';
import type React from 'react';
import { Button } from '../ui/button';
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
import { FaRegTrashCan } from 'react-icons/fa6';
import { clsx, twMerge } from 'cn';

type DeleteDocumentButtonProps = {
  className?: string;
  action: (id: string) => Promise<ActionResponse>;
};

export const DeleteDocumentButton = ({
  className,
  action,
}: DeleteDocumentButtonProps): React.JSX.Element => {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild className={twMerge(clsx(className))}>
        <Button variant={'destructive'}>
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
            Once it&apos;s gone, it&apos;s gone. There&apos;s no way to undo
            this. Please make sure you&apos;re ready before continuing.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={() => action}>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
