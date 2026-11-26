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
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { FaInfoCircle } from 'react-icons/fa';

type DeleteUserFormProps = {
  className?: string;
  action: () => Promise<void>;
};

export const DeleteUserForm = ({
  className,
  action,
}: DeleteUserFormProps): React.JSX.Element => {
  return (
    <Card
      className={twMerge(
        clsx(
          'dashboard-section shadow-destructive text-destructive',
          className,
        ),
      )}
    >
      <CardHeader>
        <CardTitle>Danger Zone</CardTitle>
      </CardHeader>

      <CardContent className="flex items-center justify-between gap-x-4 md:gap-x-6">
        <div className="space-y-2">
          <p className="text-fs-500">Delete this account</p>
          <p>
            Once you delete an account, there is no going back. Please be
            certain.
          </p>
        </div>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">Delete Account</Button>
          </AlertDialogTrigger>

          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Account Deletion</AlertDialogTitle>
              <AlertDialogDescription>
                <span className="flex items-center gap-x-2">
                  <span>
                    <FaInfoCircle className="text-destructive" aria-hidden />
                  </span>
                  Deleting your account will permanently remove your personal
                  information, chat history, summaries, flashcards, and
                  testimonials.
                </span>
                <span className="flex items-center gap-x-2">
                  <span>
                    <FaInfoCircle className="text-destructive" aria-hidden />
                  </span>
                  If you have an active subscription, please cancel it before
                  deleting your account to avoid future charges.
                </span>
              </AlertDialogDescription>
            </AlertDialogHeader>

            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={async () => action()}
                variant="destructive"
              >
                Proceed to Account Deletion
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardContent>
    </Card>
  );
};
