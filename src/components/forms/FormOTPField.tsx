'use client';

import { clsx, twMerge } from 'cn';
import { REGEXP_ONLY_DIGITS } from 'input-otp';
import type React from 'react';
import { useId } from 'react';
import type { Control, FieldValues, Path } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import { Field, FieldDescription, FieldError, FieldLabel } from '../ui/field';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from '../ui/input-otp';

type FormOTPFieldProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;

  className?: string;
  label?: string;
  description?: string;
};

export const FormOTPField = <T extends FieldValues>({
  name,
  control,
  label = 'Verification Code',
  description,
  className,
}: FormOTPFieldProps<T>): React.JSX.Element => {
  const id = useId();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field
          data-invalid={fieldState.invalid}
          className={twMerge(clsx('w-fit', className))}
        >
          <FieldLabel htmlFor={id}>{label}</FieldLabel>
          {description && <FieldDescription>{description}</FieldDescription>}

          <InputOTP
            name={field.name}
            value={field.value}
            onChange={field.onChange}
            id={id}
            maxLength={6}
            pattern={REGEXP_ONLY_DIGITS}
          >
            <InputOTPGroup>
              <InputOTPSlot aria-invalid={fieldState.invalid} index={0} />
              <InputOTPSlot aria-invalid={fieldState.invalid} index={1} />
              <InputOTPSlot aria-invalid={fieldState.invalid} index={2} />
            </InputOTPGroup>

            <InputOTPSeparator />

            <InputOTPGroup>
              <InputOTPSlot aria-invalid={fieldState.invalid} index={3} />
              <InputOTPSlot aria-invalid={fieldState.invalid} index={4} />
              <InputOTPSlot aria-invalid={fieldState.invalid} index={5} />
            </InputOTPGroup>
          </InputOTP>

          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
};
