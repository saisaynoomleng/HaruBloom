'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { SubmitButton } from '@/components/shared/SubmitButton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Field } from '@/components/ui/field';
import type { ActionResponseWithData } from '@/lib/types';
import {
  type TestimonialFormInput,
  TestimonialFormSchema,
} from '@/lib/zod-schema';
import { FormTextareaField } from '../FormTextareaField';
import { FormTextField } from '../FormTextField';

type TestimonialFormProps = {
  className?: string;
  action: (
    data: TestimonialFormInput,
  ) => Promise<ActionResponseWithData<TestimonialFormInput>>;
};

export const TestimonialForm = ({
  className,
  action,
}: TestimonialFormProps): React.JSX.Element => {
  const form = useForm<TestimonialFormInput>({
    resolver: zodResolver(TestimonialFormSchema),
    defaultValues: {
      title: '',
      body: '',
    },
  });

  const { isSubmitting } = form.formState;
  const onSubmit: SubmitHandler<TestimonialFormInput> = async (data) => {
    await action(data);
    form.reset();
  };

  return (
    <Card className={twMerge(clsx('dashboard-section', className))}>
      <CardHeader>
        <CardTitle className="form-title">Share your HaruBloom Story</CardTitle>
      </CardHeader>

      <CardContent>
        <form
          noValidate
          className="generic-form"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormTextField
            name="title"
            type="text"
            label="Title"
            placeholder="I finally feel confident practicing English!"
            control={form.control}
          />

          <FormTextareaField
            name="body"
            control={form.control}
            minLength={10}
            maxLength={5000}
            label="Description"
          />

          <Field orientation={'horizontal'}>
            <SubmitButton isPending={isSubmitting}>Submit</SubmitButton>
          </Field>
        </form>
      </CardContent>
    </Card>
  );
};
