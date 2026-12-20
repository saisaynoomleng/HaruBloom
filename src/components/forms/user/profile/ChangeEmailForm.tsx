'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { useEffect, useState } from 'react';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { SlRefresh } from 'react-icons/sl';
import { SubmitButton } from '@/components/shared/SubmitButton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Field } from '@/components/ui/field';
import {
  type ChangeEmailFormInput,
  ChangeEmailFormSchema,
  type RequestChangeEmailFormInput,
  RequestEmailChangeFormSchema,
} from '@/lib/validations.schema';
import { FormOTPField } from '../../FormOTPField';
import { FormTextField } from '../../FormTextField';

type ChangeEmailFormProps = {
  className?: string;
  oldEmail: string;
  requestEmailChangeAction: (
    data: RequestChangeEmailFormInput,
  ) => Promise<void>;
  changeEmailAction: (data: ChangeEmailFormInput) => Promise<void>;
};

export const ChangeEmailForm = ({
  className,
  oldEmail,
  requestEmailChangeAction,
  changeEmailAction,
}: ChangeEmailFormProps): React.JSX.Element => {
  const [isRequestSent, setIsRequestSent] = useState<boolean>(false);
  const [cooldown, setCooldown] = useState<number>(0);
  const hasCooldown = cooldown > 0;

  useEffect(() => {
    if (cooldown <= 0) return;

    const timeout = setTimeout(() => {
      setCooldown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [cooldown]);

  const RequestEmailChangeForm = useForm<RequestChangeEmailFormInput>({
    resolver: zodResolver(RequestEmailChangeFormSchema),
    defaultValues: {
      oldEmail,
      newEmail: '',
    },
  });

  const ChangeEmailForm = useForm<ChangeEmailFormInput>({
    resolver: zodResolver(ChangeEmailFormSchema),
    defaultValues: {
      newEmail: '',
      otp: '',
    },
  });

  const { isSubmitting: RequestSubmitting } = RequestEmailChangeForm.formState;
  const { isSubmitting: ChangeSubmitting } = ChangeEmailForm.formState;

  const submitRequestEmailChange: SubmitHandler<
    RequestChangeEmailFormInput
  > = async (data) => {
    await requestEmailChangeAction(data);
    ChangeEmailForm.setValues({ newEmail: data.newEmail });
    setIsRequestSent(true);
  };

  const submitChangeEmail: SubmitHandler<ChangeEmailFormInput> = async (
    data,
  ) => {
    await changeEmailAction(data);
    RequestEmailChangeForm.reset();
    ChangeEmailForm.reset();
    setIsRequestSent(false);
  };

  const handleResendRequest = async () => {
    if (hasCooldown) return;

    const email = RequestEmailChangeForm.getValues('newEmail');
    await submitRequestEmailChange({ newEmail: email, oldEmail });

    setCooldown(30);
  };

  return (
    <Card className={twMerge(clsx('dashboard-section', className))}>
      <CardHeader>
        <CardTitle>{isRequestSent ? 'Verify OTP' : 'Change Email'}</CardTitle>
      </CardHeader>

      <CardContent>
        {!isRequestSent ? (
          <form
            noValidate
            className="generic-form"
            onSubmit={RequestEmailChangeForm.handleSubmit(
              submitRequestEmailChange,
            )}
          >
            <FormTextField
              name="newEmail"
              control={RequestEmailChangeForm.control}
              label="New email"
              type="email"
            />

            <Field orientation={'horizontal'}>
              <SubmitButton isPending={RequestSubmitting}>
                Request Verification
              </SubmitButton>
            </Field>
          </form>
        ) : (
          <form
            noValidate
            className="generic-form"
            onSubmit={ChangeEmailForm.handleSubmit(submitChangeEmail)}
          >
            <FormOTPField name="otp" control={ChangeEmailForm.control} />

            <div className="flex flex-col gap-y-2">
              <button
                className={clsx(
                  'flex items-center gap-x-1 underline',
                  hasCooldown && 'text-muted',
                )}
                type="button"
                onClick={handleResendRequest}
                disabled={hasCooldown}
                data-testid="resend-btn"
              >
                <span>
                  <SlRefresh />
                </span>
                <span>Resend Code</span>
              </button>

              {hasCooldown && (
                <p data-testid="resend-text">
                  You can send the request again in
                  <span className="text-accent"> {cooldown} </span> seconds.
                </p>
              )}
            </div>

            <Field orientation={'horizontal'}>
              <SubmitButton isPending={ChangeSubmitting}>Verify</SubmitButton>
            </Field>
          </form>
        )}
      </CardContent>
    </Card>
  );
};
