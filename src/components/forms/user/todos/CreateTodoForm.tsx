'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { twMerge } from 'cn';
import type React from 'react';
import { useState } from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { FaPlus } from 'react-icons/fa';
import CreateEntryButton from '@/components/crud/CreateEntryButton';
import { SubmitButton } from '@/components/shared/SubmitButton';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import type { ActionResponse } from '@/lib/types';
import {
  type CreateTodoFormInput,
  CreateTodoFormSchema,
} from '@/lib/validations.schema';
import { FormDateField } from '../../FormDateField';
import { FormSelectField } from '../../FormSelectField';
import { FormTextareaField } from '../../FormTextareaField';
import { FormTextField } from '../../FormTextField';

type CreateTodoFormProps = {
  className?: string;
  action: (data: CreateTodoFormInput) => Promise<ActionResponse>;
  listId: string;
};

export const CreateTodoForm = ({
  listId,
  className,
  action,
}: CreateTodoFormProps): React.JSX.Element => {
  const [open, setOpen] = useState<boolean>(false);

  const form = useForm<CreateTodoFormInput>({
    resolver: zodResolver(CreateTodoFormSchema),
    defaultValues: {
      listId,
      name: '',
      priority: undefined,
      body: undefined,
      dueAt: undefined,
      status: 'new',
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit: SubmitHandler<CreateTodoFormInput> = async (data) => {
    await action(data);

    form.reset();
  };

  const selectLists = [
    { label: 'Low', value: 'low' },
    { label: 'Medium', value: 'medium' },
    { label: 'High', value: 'high' },
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <CreateEntryButton label="new list" />

      <DialogContent>
        <form
          className="generic-form"
          noValidate
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <DialogHeader>
            <DialogTitle>Create New Todo</DialogTitle>
          </DialogHeader>

          <FormTextField
            name="name"
            control={form.control}
            label="Name"
            type="text"
            placeholder="Finish checking vocabs list"
          />

          <FormSelectField
            selectList={selectLists}
            label="Priority"
            name="priority"
            control={form.control}
          />

          <FormTextareaField
            maxLength={20000}
            name="body"
            label="Note"
            control={form.control}
            withMaxLength={false}
          />

          <FormDateField name="dueAt" label="Due Date" control={form.control} />

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant={'outline'}>
                Close
              </Button>
            </DialogClose>

            <SubmitButton
              isPending={isSubmitting}
              onClick={() => setOpen(false)}
            >
              Create
            </SubmitButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
