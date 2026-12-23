'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { cn } from 'cn';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { FormImageInputField } from '@/components/forms/FormImageInputField';
import { SubmitButton } from '@/components/shared/SubmitButton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { ActionResponse } from '@/lib/types';
import {
  type UserProfileImageFormInput,
  UserProfileImageFormSchema,
} from '@/lib/validations.schema';

type ProfileImageFormProps = {
  imageUrl?: string;
  className?: string;
  action: (data: UserProfileImageFormInput) => Promise<ActionResponse>;
};

export const ProfileImageForm = ({
  imageUrl,
  className,
  action,
}: ProfileImageFormProps) => {
  const router = useRouter();

  const form = useForm<UserProfileImageFormInput>({
    resolver: zodResolver(UserProfileImageFormSchema),
    defaultValues: {
      imageUrl,
    },
  });

  useEffect(() => {
    form.reset({ imageUrl });
  }, [imageUrl]);

  const onSubmit: SubmitHandler<UserProfileImageFormInput> = async (data) => {
    const result = await action(data);

    if (!result.success) {
      toast.error(result.errorMessage);

      return;
    }

    router.refresh();
    return toast.success(result.message);
  };

  return (
    <Card className={cn('dashboard-section', className)}>
      <CardHeader>
        <CardTitle>Update profile image</CardTitle>
      </CardHeader>

      <CardContent>
        <form
          className="generic-form gap-y-8 md:gap-y-10"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormImageInputField
            name="image"
            control={form.control}
            label="Upload an image"
            defaultPreview={imageUrl ?? ''}
            useAs="profile"
          />

          <SubmitButton isPending={form.formState.isSubmitting}>
            Update image
          </SubmitButton>
        </form>
      </CardContent>
    </Card>
  );
};
