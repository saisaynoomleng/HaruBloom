'use client';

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
import type React from 'react';
import { FaPlus } from 'react-icons/fa';
import { FormTextField } from '../../FormTextField';
import { useForm, type SubmitHandler } from 'react-hook-form';
import {
  type CreateTodoListFormInput,
  CreateTodoListFormSchema,
} from '@/lib/zod-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { SubmitButton } from '@/components/shared/SubmitButton';
import { clsx, twMerge } from 'cn';
import { useState } from 'react';

type CreateTodoListFormProps = {
  className?: string;
  action: (data: CreateTodoListFormInput) => Promise<void>;
};

export const CreateTodoListForm = ({
  className,
  action,
}: CreateTodoListFormProps): React.JSX.Element => {
  const [open, setOpen] = useState<boolean>(false);

  const form = useForm<CreateTodoListFormInput>({
    resolver: zodResolver(CreateTodoListFormSchema),
    defaultValues: {
      name: '',
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit: SubmitHandler<CreateTodoListFormInput> = async (data) => {
    await action(data);
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          type="button"
          className="bg-brand-success hover:bg-brand-success/80 group"
        >
          <span className="transition-transform duration-200 ease-in-out group-hover:rotate-360">
            <FaPlus aria-hidden />
          </span>
          <span>New list</span>
        </Button>
      </DialogTrigger>

      <DialogContent>
        <form
          noValidate
          onSubmit={form.handleSubmit(onSubmit)}
          className={twMerge(clsx('generic-form', className))}
        >
          <DialogHeader>
            <DialogTitle>Create new task list</DialogTitle>
          </DialogHeader>

          <FormTextField
            name="name"
            control={form.control}
            label="Title"
            type="text"
          />

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>

            <SubmitButton
              isPending={isSubmitting}
              className="max-md:w-full"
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
