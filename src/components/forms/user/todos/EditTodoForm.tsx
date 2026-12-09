'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import type { InferSelectTodoTable } from '@/db/schema';
import type { ActionResponse } from '@/lib/types';
import {
  EditTodoFormSchema,
  type EditTodoFormInput,
  type EditTodoFormOutput,
} from '@/lib/zod-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { twMerge } from 'cn';
import type React from 'react';
import { useEffect, useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { FormTextField } from '../../FormTextField';
import { FormSelectField } from '../../FormSelectField';
import { FormTextareaField } from '../../FormTextareaField';
import { FormDateField } from '../../FormDateField';
import { SubmitButton } from '@/components/shared/SubmitButton';

type Todo = {
  listId: string;
  id: string;
  name: string;
  priority?: InferSelectTodoTable['priority'];
  body?: string;
  dueAt?: Date | string;
  status: 'complete' | 'new';
};

type EditTodoFormProps = {
  className?: string;
  todo: Todo;
  action: (data: EditTodoFormInput) => Promise<ActionResponse>;
};

export const EditTodoForm = ({
  className,
  todo,
  action,
}: EditTodoFormProps): React.JSX.Element => {
  const [open, setOpen] = useState<boolean>(false);

  const defaults = {
    listId: todo.listId,
    id: todo.id,
    name: todo.name,
    priority: todo.priority ?? undefined,
    body: todo.body ?? undefined,
    dueAt: todo.dueAt ?? undefined,
    status: todo.status,
  };

  useEffect(() => {
    form.reset(defaults);
  }, [todo.name, todo.body, todo.dueAt, todo.priority]);

  const form = useForm<EditTodoFormInput>({
    resolver: zodResolver(EditTodoFormSchema),
    defaultValues: defaults,
  });

  const { isSubmitting } = form.formState;

  const onSubmit: SubmitHandler<EditTodoFormInput> = async (data) => {
    await action(data);
  };

  const selectLists = [
    { label: 'Low', value: 'low' },
    { label: 'Medium', value: 'medium' },
    { label: 'High', value: 'high' },
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="shadow-none!">Edit</Button>
      </DialogTrigger>

      <DialogContent className={twMerge(className)}>
        <form
          noValidate
          className="generic-form"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <DialogHeader>
            <DialogTitle className="capitalize">Edit {todo.name}</DialogTitle>
          </DialogHeader>

          <FormTextField
            name="name"
            control={form.control}
            label="Name"
            type="text"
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
