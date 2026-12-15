'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { type SubmitHandler, useForm, useWatch } from 'react-hook-form';
import { FaInfoCircle } from 'react-icons/fa';
import { PasswordChecker } from '@/components/shared/PasswordChecker';
import { SubmitButton } from '@/components/shared/SubmitButton';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Field } from '@/components/ui/field';
import {
  type ChangePasswordFormInput,
  ChangePasswordFormSchema,
} from '@/lib/zod-schema';
import { FormTextField } from '../../FormTextField';

type ChangePasswordFormProps = {
  className?: string;
  action: (data: ChangePasswordFormInput) => Promise<void>;
};

export const ChangePasswordForm = ({
  className,
  action,
}: ChangePasswordFormProps): React.JSX.Element => {
  const form = useForm<ChangePasswordFormInput>({
    resolver: zodResolver(ChangePasswordFormSchema),
    defaultValues: {
      newPassword: '',
      currentPassword: '',
      revokeOtherSessions: true,
    },
  });

  const { isSubmitting } = form.formState;

  const password = useWatch({ control: form.control, name: 'newPassword' });

  const onSubmit: SubmitHandler<ChangePasswordFormInput> = async (data) => {
    await action(data);
    form.reset();
  };

  return (
    <Card className={twMerge(clsx('dashboard-section', className))}>
      <CardHeader>
        <CardTitle>Update Password</CardTitle>
        <CardDescription>
          <p className="flex items-center gap-x-2">
            <span className="text-accent">
              <FaInfoCircle aria-hidden />
            </span>
            <span>
              Changing your password will sign you out of all devices.
            </span>
          </p>
          <p className="flex items-center gap-x-2">
            <span className="text-accent">
              <FaInfoCircle aria-hidden />
            </span>
            If you signed in with Google or Facebook, you may not have a
            password yet. To set one, go to the sign-in page and select Forgot
            password?
          </p>
        </CardDescription>
      </CardHeader>

      <CardContent className="grid md:grid-cols-2 md:gap-x-6">
        <form
          noValidate
          className="generic-form"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormTextField
            name="currentPassword"
            type="password"
            label="Current Password"
            control={form.control}
          />

          <FormTextField
            name="newPassword"
            type="password"
            label="New Password"
            control={form.control}
          />

          <Field orientation={'horizontal'}>
            <SubmitButton isPending={isSubmitting}>Save Changes</SubmitButton>
          </Field>
        </form>

        <PasswordChecker password={password} />
      </CardContent>
    </Card>
  );
};
