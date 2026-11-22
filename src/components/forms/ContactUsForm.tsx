'use client';

import type { ActionResponseWithData } from '@/lib/types';
import {
  ContactUsFormSchema,
  type ContactUsFormInput,
  type ContactUsFormOutput,
} from '@/lib/zod-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import type React from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { clsx, twMerge } from 'cn';
import { FormTextField } from './FormTextField';
import { FormTextareaField } from './FormTextareaField';
import { Field } from '../ui/field';
import { SubmitButton } from '../shared/SubmitButton';
import { FormSelectField } from './FormSelectField';
import { toast } from 'sonner';

type ContactUsFormProps = {
  className?: string;
  action: (
    data: ContactUsFormInput,
  ) => Promise<ActionResponseWithData<ContactUsFormOutput>>;
};

const SELECT_LISTS = [
  { label: 'General Question', value: 'general_question' },
  { label: 'Technical issue or Bug', value: 'bug' },
  { label: 'Account or Billing', value: 'billing' },
  { label: 'Feedback or Feature Request', value: 'feature_request' },
  { label: 'Partnership or business inquiry', value: 'partnership' },
  { label: 'Other', value: 'other' },
];

export const ContactUsForm = ({
  className,
  action,
}: ContactUsFormProps): React.JSX.Element => {
  const form = useForm<ContactUsFormInput>({
    resolver: zodResolver(ContactUsFormSchema),
    defaultValues: {
      name: '',
      email: '',
      topic: 'other',
      subject: '',
      message: '',
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit: SubmitHandler<ContactUsFormInput> = async (data) => {
    const result = await action(data);

    if (!result.success) {
      toast.error(result.errorMessage);

      return form.setError(result.field as keyof ContactUsFormInput, {
        message: result.errorMessage,
      });
    }

    toast.success(result.message);
    form.reset();
  };

  return (
    <Card className={twMerge(clsx('form-card', className))}>
      <CardHeader>
        <CardTitle className="form-title">Send us a message</CardTitle>
        <CardDescription>
          Fill out the form below and we&apos;ll get back to you as soon as we
          can.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          noValidate
          className="generic-form"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <div className="grid gap-y-4 md:grid-cols-2 md:gap-x-4">
            <FormTextField
              name="name"
              control={form.control}
              label="Full Name"
              type="text"
              autoComplete="name"
              placeholder="john doe"
            />

            <FormTextField
              name="email"
              control={form.control}
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="johndoe@mail.com"
            />
          </div>

          <FormSelectField
            name="topic"
            control={form.control}
            label="Topic"
            selectList={SELECT_LISTS}
          />

          <FormTextField
            name="subject"
            control={form.control}
            label="Subject"
            type="text"
            placeholder="Partnership..."
          />

          <FormTextareaField
            minLength={10}
            maxLength={3000}
            name="message"
            control={form.control}
            label="Message"
            placeholder="Type anything..."
          />

          <Field orientation={'horizontal'}>
            <SubmitButton isPending={isSubmitting} className="w-25">
              Send!
            </SubmitButton>
          </Field>
        </form>
      </CardContent>
    </Card>
  );
};
