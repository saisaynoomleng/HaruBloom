'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import type { ActionResponse } from '@/lib/types';
import {
  type CreateBloomTagFormInput,
  CreateBloomTagFormSchema,
} from '@/lib/zod-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { FaPlus } from 'react-icons/fa';
import { FormTextField } from '../../FormTextField';
import { FormColorField } from '../../FormColorField';
import { Field } from '@/components/ui/field';
import { SubmitButton } from '@/components/shared/SubmitButton';
import { useState } from 'react';

type CreateBloomTagFormProps = {
  className?: string;
  action: (data: CreateBloomTagFormInput) => Promise<ActionResponse>;
};

export const CreateBloomTagForm = ({
  className,
  action,
}: CreateBloomTagFormProps): React.JSX.Element => {
  const [open, setOpen] = useState<boolean>(false);
  const form = useForm<CreateBloomTagFormInput>({
    resolver: zodResolver(CreateBloomTagFormSchema),
    defaultValues: {
      name: '',
      colorCode: '#1a1a1a',
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit: SubmitHandler<CreateBloomTagFormInput> = async (data) => {
    await action(data);
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={'success'} className="group">
          <span className="transition-transform duration-200 ease-in-out group-hover:rotate-360">
            <FaPlus aria-hidden />
          </span>
          <span>New Bloom Tag</span>
        </Button>
      </DialogTrigger>

      <DialogContent>
        <form
          noValidate
          className={twMerge(clsx('generic-form', className))}
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <DialogHeader>
            <DialogTitle>Create New Bloomtag!</DialogTitle>
          </DialogHeader>

          <FormTextField
            name="name"
            control={form.control}
            label="Tag Name"
            type="text"
            placeholder="Grammar"
          />

          <FormColorField name="colorCode" control={form.control} />

          <Field orientation={'horizontal'}>
            <SubmitButton
              isPending={isSubmitting}
              onClick={() => setOpen(false)}
            >
              Create Tag
            </SubmitButton>
          </Field>
        </form>
      </DialogContent>
    </Dialog>
  );
};
