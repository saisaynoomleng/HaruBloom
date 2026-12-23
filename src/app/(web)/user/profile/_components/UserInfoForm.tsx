'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { useEffect, useMemo } from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { SubmitButton } from '@/components/shared/SubmitButton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Field } from '@/components/ui/field';
import {
  type UserInfoFormInput,
  UserInfoFormSchema,
} from '@/lib/validations.schema';
import { FormTextField } from '@/components/forms/FormTextField';
import { FormImageInputField } from '@/components/forms/FormImageInputField';
import type { ActionResponse } from '@/lib/types';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

type UserInfoFormProps = {
  className?: string;
  action: (data: UserInfoFormInput) => Promise<ActionResponse>;
  userInfo: UserInfoFormInput;
};

export const UserInfoForm = ({
  action,
  className,
  userInfo,
}: UserInfoFormProps): React.JSX.Element => {
  const router = useRouter();

  const defaults = useMemo(
    () => ({
      name: userInfo.name ?? '',
      username: userInfo.username ?? '',
    }),
    [userInfo.name, userInfo.username],
  );

  const form = useForm<UserInfoFormInput>({
    resolver: zodResolver(UserInfoFormSchema),
    defaultValues: defaults,
  });

  const onSubmit: SubmitHandler<UserInfoFormInput> = async (data) => {
    const result = await action(data);

    if (!result.success) {
      return toast.error(result.errorMessage);
    }

    router.replace('/user/profile');
    return toast.success(result.message);
  };

  useEffect(() => {
    form.reset(defaults);
  }, [form, defaults]);

  const { isSubmitting } = form.formState;

  return (
    <Card className={twMerge(clsx('dashboard-section', className))}>
      <CardHeader>
        <CardTitle>Basic Info</CardTitle>
      </CardHeader>

      <CardContent>
        <form
          className="generic-form gap-y-6"
          encType="multipart/form-data"
          noValidate
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormTextField
            name="name"
            type="text"
            control={form.control}
            label="Full Name"
          />

          <FormTextField
            name="username"
            label="Username"
            type="text"
            control={form.control}
          />

          <Field orientation={'horizontal'}>
            <SubmitButton isPending={isSubmitting}>Save Changes</SubmitButton>
          </Field>
        </form>
      </CardContent>
    </Card>
  );
};
