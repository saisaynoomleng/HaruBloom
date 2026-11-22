'use client';

import { SubmitButton } from '@/components/shared/SubmitButton';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import type { ActionResponse } from '@/lib/types';
import {
  DeleteTodoListFormSchema,
  type DeleteTodoListFormInput,
} from '@/lib/zod-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { FaTrash } from 'react-icons/fa';

type DeleteTodoListForm = {
  action: (
    data: DeleteTodoListFormInput,
  ) => Promise<ActionResponse<DeleteTodoListFormInput>>;
  list: DeleteTodoListFormInput;
};

export const DeleteTodoListForm = ({ action, list }: DeleteTodoListForm) => {
  const form = useForm<DeleteTodoListFormInput>({
    resolver: zodResolver(DeleteTodoListFormSchema),
    defaultValues: {
      id: list.id,
      name: list.name,
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit: SubmitHandler<DeleteTodoListFormInput> = async (data) => {
    await action(data);
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">
          <span>
            <FaTrash />
          </span>
          <span className="sr-only">Delete this list</span>
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
          className="generic-form"
        >
          <AlertDialogHeader>
            <AlertDialogTitle>
              Are you sure to delete this list?
            </AlertDialogTitle>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>

            <SubmitButton isPending={isSubmitting}>Delete</SubmitButton>
          </AlertDialogFooter>
        </form>
      </AlertDialogContent>
    </AlertDialog>
  );
};
