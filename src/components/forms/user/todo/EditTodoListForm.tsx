'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import type { ActionResponseWithData } from '@/lib/types';
import {
  EditTodoListFormSchema,
  type EditTodoListFormInput,
} from '@/lib/zod-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { useEffect, useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { FormTextField } from '../../FormTextField';
import { Field } from '@/components/ui/field';
import { SubmitButton } from '@/components/shared/SubmitButton';

type EditTodoListFormProps = {
  className?: string;
  action: (
    data: EditTodoListFormInput,
  ) => Promise<ActionResponseWithData<EditTodoListFormInput>>;
  list: EditTodoListFormInput;
};

export const EditTodoListForm = ({
  list,
  action,
  className,
}: EditTodoListFormProps): React.JSX.Element => {
  const [open, setOpen] = useState<boolean>(false);

  const defaultValues = {
    id: list.id,
    name: list.name,
  };

  const form = useForm<EditTodoListFormInput>({
    resolver: zodResolver(EditTodoListFormSchema),
    defaultValues: {
      ...defaultValues,
    },
  });

  useEffect(() => {
    form.reset({ ...defaultValues });
  }, [list.name, form.reset]);

  const { isSubmitting } = form.formState;

  const onSubmit: SubmitHandler<EditTodoListFormInput> = async (data) => {
    await action(data);
  };

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger asChild>
        <Button type="button">Edit</Button>
      </DialogTrigger>

      <DialogContent>
        <form
          className={twMerge(clsx('generic-form', className))}
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormTextField
            name="name"
            control={form.control}
            label="Title"
            type="text"
          />

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Close</Button>
            </DialogClose>

            <Field orientation="horizontal">
              <SubmitButton
                isPending={isSubmitting}
                onClick={() => setOpen(false)}
              >
                Save changes
              </SubmitButton>
            </Field>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
