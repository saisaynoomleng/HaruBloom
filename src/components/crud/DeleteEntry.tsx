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
import { env } from '@/lib/env/client';

type DeleteEntryProps = {
  className?: string;
  action: () => Promise<ActionResponse>;
};

export const DeleteEntry = ({
  className,
  action,
}: DeleteEntryProps): React.JSX.Element => {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild className={twMerge(clsx(className))}>
        <Button variant={'destructive'}>
          <span>
            <FaRegTrashCan aria-hidden />
          </span>
          <span className="sr-only">Delete this document</span>
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            {env.NEXT_PUBLIC_DELETE_DOCUMENT_TEXT}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={action}>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
