'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  CreateBloomlistFormSchema,
  type CreateBloomlistFormInput,
} from '@/lib/zod-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { FaPlus } from 'react-icons/fa';
import { FormTextField } from '../../FormTextField';
import { SubmitButton } from '@/components/shared/SubmitButton';
import { useState } from 'react';
import type { ActionResponse } from '@/lib/types';

type CreateBloomlistFormProps = {
  className?: string;
  action: (data: CreateBloomlistFormInput) => Promise<ActionResponse>;
};

export const CreateBloomlistForm = ({
  className,
  action,
}: CreateBloomlistFormProps): React.JSX.Element => {
  const [open, setOpen] = useState<boolean>(false);

  const form = useForm<CreateBloomlistFormInput>({
    resolver: zodResolver(CreateBloomlistFormSchema),
    defaultValues: {
      name: '',
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit: SubmitHandler<CreateBloomlistFormInput> = async (data) => {
    await action(data);

    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild className={twMerge(clsx('', className))}>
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
          className="generic-form"
        >
          <DialogHeader>
            <DialogTitle>Create new Bloomlist!</DialogTitle>
            <DialogDescription>
              Keep your days organized and your goals within reach.
            </DialogDescription>
          </DialogHeader>

          <FormTextField
            name="name"
            control={form.control}
            label="List Name"
            type="text"
            placeholder="Learn English"
          />

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" className="" variant={'outline'}>
                Cancel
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
