'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { twMerge } from 'cn';
import type React from 'react';
import { useEffect, useState } from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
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
  type EditBloomlistFormInput,
  EditBloomlistFormSchema,
} from '@/lib/validations.schema';
import { FormTextField } from '../../FormTextField';

type EditBloomlistFormProps = {
  action: (data: EditBloomlistFormInput) => Promise<ActionResponse>;
  className?: string;
  name: string;
  id: string;
};

export const EditBloomlistForm = ({
  className,
  action,
  name,
  id,
}: EditBloomlistFormProps): React.JSX.Element => {
  const defaults = { name: name ?? '', id: id };
  const [open, setOpen] = useState<boolean>(false);

  const form = useForm<EditBloomlistFormInput>({
    resolver: zodResolver(EditBloomlistFormSchema),
    defaultValues: defaults,
  });

  useEffect(() => {
    form.reset(defaults);
  }, [name]);

  const { isSubmitting } = form.formState;

  const onSubmit: SubmitHandler<EditBloomlistFormInput> = async (data) => {
    await action(data);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild className={twMerge(className)}>
        <Button variant={'secondary'}>Edit</Button>
      </DialogTrigger>

      <DialogContent>
        <form
          noValidate
          onSubmit={form.handleSubmit(onSubmit)}
          className="generic-form"
        >
          <DialogHeader>
            <DialogTitle>Edit Bloomlist</DialogTitle>
          </DialogHeader>

          <FormTextField
            name="name"
            control={form.control}
            label="Name"
            type="text"
          />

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
              Submit
            </SubmitButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
