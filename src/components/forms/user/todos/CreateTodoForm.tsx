'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
  DialogTitle,
  DialogClose,
  DialogFooter,
} from '@/components/ui/dialog';
import type { ActionResponse } from '@/lib/types';
import {
  CreateTodoFormSchema,
  type CreateTodoFormInput,
  type CreateTodoFormOutput,
} from '@/lib/zod-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import type React from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { FaPlus } from 'react-icons/fa';
import { FormTextField } from '../../FormTextField';
import { FormSelectField } from '../../FormSelectField';
import { FormTextareaField } from '../../FormTextareaField';
import { FormDateField } from '../../FormDateField';
import { SubmitButton } from '@/components/shared/SubmitButton';
import { twMerge } from 'cn';
import { useState } from 'react';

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
      <DialogTrigger asChild className={twMerge(className)}>
        <Button variant={'success'} className="group">
          <span className="transition-transform duration-200 ease-in-out group-hover:rotate-360">
            <FaPlus aria-hidden />
          </span>
          <span>New list</span>
        </Button>
      </DialogTrigger>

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
