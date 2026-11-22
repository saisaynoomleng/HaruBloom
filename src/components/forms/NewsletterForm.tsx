'use client';

import type { ActionResponseWithData } from '@/lib/types';
import {
  NewsletterFormSchema,
  type NewsletterFormInput,
} from '@/lib/zod-schema';
import type React from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { clsx, twMerge } from 'cn';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { FormTextField } from './FormTextField';
import { Field } from '../ui/field';
import { SubmitButton } from '../shared/SubmitButton';
import { toast } from 'sonner';

type NewsletterFormProps = {
  className?: string;
  action: (
    data: NewsletterFormInput,
  ) => Promise<ActionResponseWithData<NewsletterFormInput>>;
};

export const NewsletterForm = ({
  className,
  action,
}: NewsletterFormProps): React.JSX.Element => {
  const form = useForm<NewsletterFormInput>({
    resolver: zodResolver(NewsletterFormSchema),
    defaultValues: {
      email: '',
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit: SubmitHandler<NewsletterFormInput> = async (data) => {
    const result = await action(data);

    if (!result.success) {
      toast.error(result.errorMessage);

      return form.setError(result.field as keyof NewsletterFormInput, {
        message: result.errorMessage,
      });
    }

    toast.success(result.message);
    form.reset();
  };

  return (
    <Card className={twMerge(clsx('form-card', className))}>
      <CardHeader>
        <CardTitle className="form-title">
          A little English in your inbox
        </CardTitle>
        <CardDescription>
          Get learning tips, useful vocabulary, product updates, and new ways to
          improve your English. No spam, just things worth reading.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          noValidate
          className={clsx('generic-form')}
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormTextField
            name="email"
            control={form.control}
            type="email"
            placeholder="johndoe@example.com"
            label="Email"
            autoComplete="email"
          />

          <Field orientation="horizontal">
            <SubmitButton isPending={isSubmitting}>Subscribe!</SubmitButton>
          </Field>
        </form>
      </CardContent>
    </Card>
  );
};
