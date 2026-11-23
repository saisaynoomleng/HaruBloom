'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  UpdateUserInfoFormSchema,
  type UpdateUserInfoFormInput,
} from '@/lib/zod-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { FormTextField } from '../../FormTextField';
import { useEffect, useMemo } from 'react';
import { Field } from '@/components/ui/field';
import { SubmitButton } from '@/components/shared/SubmitButton';
import { FormImageInputField } from '../../FormImageInputField';

type UpdateUserInfoFormProps = {
  className?: string;
  action: (data: UpdateUserInfoFormInput) => Promise<void>;
  userInfo: UpdateUserInfoFormInput;
};

export const UpdateUserInfoForm = ({
  action,
  className,
  userInfo,
}: UpdateUserInfoFormProps): React.JSX.Element => {
  const defaults = useMemo(
    () => ({
      name: userInfo.name ?? '',
      username: userInfo.username ?? '',
    }),
    [userInfo.name, userInfo.username],
  );

  const form = useForm<UpdateUserInfoFormInput>({
    resolver: zodResolver(UpdateUserInfoFormSchema),
    defaultValues: defaults,
  });

  const onSubmit: SubmitHandler<UpdateUserInfoFormInput> = async (data) => {
    await action(data);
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
          className="generic-form"
          encType="multipart/form-data"
          noValidate
          onSubmit={form.handleSubmit(onSubmit)}
        >
          {/* <FormImageInputField
            name="imageUrl"
            control={form.control}
            label="Update Profile"
            defaultPreview={userInfo.imageUrl ?? ''}
            useAs="profile"
          /> */}

          <div className="flex flex-col gap-y-4 md:gap-y-6">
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
          </div>

          <Field orientation={'horizontal'}>
            <SubmitButton isPending={isSubmitting}>Save Changes</SubmitButton>
          </Field>
        </form>
      </CardContent>
    </Card>
  );
};
