'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { clsx, twMerge } from 'cn';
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
  DialogTrigger,
} from '@/components/ui/dialog';
import type { ActionResponse } from '@/lib/types';
import {
  type EditBloomTagFormInput,
  EditBloomTagFormSchema,
} from '@/lib/validations.schema';
import { FormColorField } from '../../FormColorField';
import { FormTextField } from '../../FormTextField';

type EditBloomTagFormProps = {
  className?: string;
  action: (data: EditBloomTagFormInput) => Promise<ActionResponse>;
  tag: EditBloomTagFormInput;
};

export const EditBloomTagForm = ({
  className,
  action,
  tag,
}: EditBloomTagFormProps): React.JSX.Element => {
  const [open, setOpen] = useState<boolean>(false);
  const defaults = {
    id: tag.id,
    name: tag.name,
    colorCode: tag.colorCode,
  };

  const form = useForm<EditBloomTagFormInput>({
    resolver: zodResolver(EditBloomTagFormSchema),
    defaultValues: defaults,
  });

  useEffect(() => {
    form.reset(defaults);
  }, [tag.name, tag.colorCode]);

  const { isSubmitting } = form.formState;

  const onSubmit: SubmitHandler<EditBloomTagFormInput> = async (data) => {
    return await action(data);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="shadow-none!">Edit</Button>
      </DialogTrigger>

      <DialogContent>
        <form
          noValidate
          onSubmit={form.handleSubmit(onSubmit)}
          className={twMerge(clsx('generic-form', className))}
        >
          <DialogHeader>
            Edit <span className="text-accent">{tag.name}</span>
          </DialogHeader>

          <FormTextField
            name="name"
            control={form.control}
            label="Tag name"
            type="text"
          />

          <FormColorField name="colorCode" control={form.control} />

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant={'outline'}>
                Cancel
              </Button>
            </DialogClose>

            <SubmitButton
              isPending={isSubmitting}
              onClick={() => setOpen(false)}
            >
              Edit
            </SubmitButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
