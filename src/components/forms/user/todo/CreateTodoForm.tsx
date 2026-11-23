'use client';

import type { ActionResponseWithData } from '@/lib/types';
import {
  CreateTodoFormSchema,
  type CreateTodoFormInput,
} from '@/lib/zod-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { toast } from 'sonner';
import { Field } from '@/components/ui/field';
import { SubmitButton } from '@/components/shared/SubmitButton';
import { FormTextField } from '../../FormTextField';
import { FormSelectField } from '../../FormSelectField';
import { FormTextareaField } from '../../FormTextareaField';
import { FormDateField } from '../../FormDateField';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { FaPlus } from 'react-icons/fa';

type TodoFormProps = {
  className?: string;
  action: (
    data: CreateTodoFormInput,
  ) => Promise<ActionResponseWithData<CreateTodoFormInput>>;
  todo?: CreateTodoFormInput;
  listId: string;
};

const PRIORIRIES = [
  { label: 'Low', value: 'low' },
  { label: 'Medium', value: 'medium' },
  { label: 'High', value: 'high' },
];

export const CreateTodoForm = ({
  className,
  action,
  todo,
  listId,
}: TodoFormProps): React.JSX.Element => {
  const FORM_VALUES = {
    name: todo?.name ?? '',
    listId: todo?.listId ?? listId,
    priority: todo?.priority ?? 'low',
    body: todo?.body ?? '',
    dueAt: todo?.dueAt ? new Date(todo.dueAt) : null,
    status: todo?.status ?? 'new',
  };

  const form = useForm<CreateTodoFormInput>({
    resolver: zodResolver(CreateTodoFormSchema),

    defaultValues: {
      ...FORM_VALUES,
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit: SubmitHandler<CreateTodoFormInput> = async (data) => {
    const result = await action(data);

    if (!result.success) {
      toast.error(result.errorMessage);

      if (result.field) {
        form.setError(result.field as keyof CreateTodoFormInput, {
          message: result.errorMessage,
        });
      }

      return;
    }

    toast.success(result.message);
  };

  useEffect(() => {
    form.reset({ ...FORM_VALUES });
  }, [todo, form.reset]);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-brand-success hover:bg-brand-success/80">
          <span>
            <FaPlus aria-hidden />
          </span>
          <span>Add New Tasks</span>
        </Button>
      </DialogTrigger>

      <DialogContent>
        <form
          noValidate
          className={twMerge(clsx('generic-form', className))}
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormTextField
            name="name"
            control={form.control}
            type="text"
            placeholder="review flashcard..."
            label="title"
          />

          <FormSelectField
            name="priority"
            control={form.control}
            label="Priority"
            selectList={PRIORIRIES}
            placeholder="Select priority"
          />

          <FormTextareaField
            name="body"
            control={form.control}
            label="Note"
            minLength={0}
            maxLength={20000}
          />

          <FormDateField
            name="dueAt"
            control={form.control}
            label="Add Due date"
            description="If this is not so important, just don't add a due date."
          />

          <DialogFooter>
            <DialogClose>Close</DialogClose>
            <SubmitButton isPending={isSubmitting}>Submit</SubmitButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
